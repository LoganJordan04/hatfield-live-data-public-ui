import { WeatherChart } from "../charts/weatherCharts";
import type { Range } from "../charts/weatherCharts";
import { useState } from "react";
import type WeatherValues from "../types/weathertype";

type Measurement = "AvgAT" | "AvgRH" | "AWS" | "TotRN_5";

export default function WeatherChartContent({ weather }: { weather: WeatherValues[] }) {
  const [selectedMeasurement, setSelectedMeasurement] = useState<Measurement>("AvgAT");
  const [selectedRange, setSelectedRange] = useState<Range>("day");

  return (
    <div>
      <label>
        Select Measurement
        <select
          value={selectedMeasurement}
          onChange={(e) => setSelectedMeasurement(e.target.value as Measurement)}
        >
          <option value="AvgAT">Air Temperature</option>
          <option value="AvgRH">Relative Humidity</option>
          <option value="AWS">Wind Speed</option>
          <option value="TotRN_5">Rain</option>
        </select>
      </label>
      <label>
        Select Time Range
        <select value={selectedRange} onChange={(e) => setSelectedRange(e.target.value as Range)}>
          <option value="day">Day</option>
          <option value="week">Week</option>
          <option value="month">Month</option>
        </select>
      </label>
      <WeatherChart
        records={weather}
        dataKey={selectedMeasurement}
        label={
          selectedMeasurement === "AvgAT"
            ? "Air Temperature"
            : selectedMeasurement === "AvgRH"
              ? "Relative Humidity"
              : selectedMeasurement === "AWS"
                ? "Wind Speed"
                : "Rain"
        }
        unit={
          selectedMeasurement === "AvgAT"
            ? "°F"
            : selectedMeasurement === "AvgRH"
              ? "%"
              : selectedMeasurement === "AWS"
                ? "mph"
                : "in"
        }
        range={selectedRange}
      />
    </div>
  );
}