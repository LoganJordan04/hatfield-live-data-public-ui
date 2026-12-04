import type WeatherRecord from "../types/weathertype";

export type WeatherValues = WeatherRecord | Record<string, number | null>;

const WEATHER_LABELS: Record<string, string> = {
  AWS: "Average Wind Speed",
  AWD: "Average Wind Direction",
  Gust: "Wind Gust",
  AvgAT: "Average Air Temperature",
  MaxAT: "Max Air Temperature",
  MinAT: "Min Air Temperature",
  AvgRH: "Average Relative Humidity",
  AvgBP: "Barometric Pressure",
  TotRN_5: "Total Rainfall (10 min)",
  DailyRN: "Daily Rainfall",
};

const WEATHER_UNITS: Record<string, string> = {
  AWS: "MPH",
  AWD: "°",
  Gust: "MPH",
  AvgAT: "°F",
  MaxAT: "°F",
  MinAT: "°F",
  AvgRH: "%RH",
  AvgBP: "inHg",
  TotRN_5: "in",
  DailyRN: "in",
};

const WEATHER_FIELD_ORDER = [
  "AWS",
  "AWD",
  "Gust",
  "AvgAT",
  "MaxAT",
  "MinAT",
  "AvgRH",
  "AvgBP",
  "TotRN_5",
  "DailyRN",
];

const HIDDEN_WEATHER_FIELDS = new Set([
  "date",
  "RECORD",
  "TIMESTAMP",
  "SIG",
  "Batt",
]);

function formatValue(value: unknown, isAverage: boolean): string {
  if (value === null || value === undefined) return "N/A";
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return "N/A";
    return isAverage ? value.toFixed(2) : String(value);
  }
  if (typeof value === "string" && value.toUpperCase() === "NAN") return "N/A";
  return String(value);
}

export default function ReadableWeather({
  weather,
}: {
  weather: WeatherValues | null;
}) {
  if (!weather) return null;

  const isAverage = typeof weather.TIMESTAMP !== "string";
  const fields = Object.entries(weather)
    .filter(([key]) => !HIDDEN_WEATHER_FIELDS.has(key))
    .sort(([first], [second]) => {
      const firstOrder = WEATHER_FIELD_ORDER.indexOf(first);
      const secondOrder = WEATHER_FIELD_ORDER.indexOf(second);
      return (
        (firstOrder === -1 ? Number.MAX_SAFE_INTEGER : firstOrder) -
        (secondOrder === -1 ? Number.MAX_SAFE_INTEGER : secondOrder)
      );
    });

  return (
    <div>
      {fields.map(([key, value]) => {
        const unit = WEATHER_UNITS[key];
        return (
          <p key={key}>
            <strong>{WEATHER_LABELS[key] ?? key}:</strong>{" "}
            {formatValue(value, isAverage)}
            {unit && ` ${unit}`}
          </p>
        );
      })}
    </div>
  );
}
