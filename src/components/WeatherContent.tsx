import { useEffect, useState } from "react";
import type WeatherRecord from "../types/weathertype";
import { fetchWeather, startWeatherPolling } from "./WeatherData";
import ReadableWeather from "./ReadableWeather";
import WeatherChartContent from "./WeatherChartContent";

export default function WeatherContent() {
  const [weather, setWeather] = useState<WeatherRecord[] | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [dailyAvg, setDailyAvg] = useState<Record<string, number | null> | null>(null);
  const [weeklyAvg, setWeeklyAvg] = useState<Record<string, number | null> | null>(null);
  const [monthlyAvg, setMonthlyAvg] = useState<Record<string, number | null> | null>(null);
  const [showChart, setShowChart] = useState(false);
  const [showReadableWeather, setShowReadableWeather] = useState(true);
  const [timestamp, setTimestamp] = useState<"current" | "daily" | "weekly" | "monthly">("current");

useEffect(() => {
  let isMounted = true;

  const loadWeather = () =>
    fetchWeather({
      setWeather,
      setIsOffline,
      setSecondsLeft,
      setDailyAvg,
      setWeeklyAvg,
      setMonthlyAvg,
      isMounted: () => isMounted,
    });

  void loadWeather();

const stopWeatherPolling = startWeatherPolling(() => {
  void loadWeather();
});

const countdownInterval = setInterval(() => {
  setSecondsLeft((seconds) => Math.max(seconds - 1, 0));
}, 1000);

return () => {
  isMounted = false;
  stopWeatherPolling();
  clearInterval(countdownInterval);
};
}, []);

  const latestWeather = weather?.[weather.length - 1] ?? null;
  const minutesRemaining = Math.ceil(secondsLeft / 60);

  return (
    <main>
      <p>Updates in: {minutesRemaining} minutes</p>
      <p>Last updated: {latestWeather ? new Date(latestWeather.TIMESTAMP).toLocaleString() : "N/A"}</p>

      {isOffline && (
        <p role="status">
          Weather data is temporarily unavailable.
          {latestWeather && " Showing the most recent readings we have."}
        </p>
      )}
      <button className="mr-2 cursor-pointer rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600" onClick={() => {setTimestamp("current"); setShowReadableWeather(true); setShowChart(false)}}>
        Current
      </button>
      <button className="mr-2 cursor-pointer rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600" onClick={() => {setTimestamp("daily"); setShowReadableWeather(true); setShowChart(false)}}>
        Daily
      </button>
      <button className="mr-2 cursor-pointer rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600" onClick={() => {setTimestamp("weekly"); setShowReadableWeather(true); setShowChart(false)}}>
        Weekly
      </button>
      <button className="mr-2 cursor-pointer rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600" onClick={() => {setTimestamp("monthly"); setShowReadableWeather(true); setShowChart(false)}}>
        Monthly
      </button>
      <button className="mt-4 cursor-pointer rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600" onClick={() => {setShowChart(!showChart); setShowReadableWeather(!showReadableWeather)}}>
        {showChart ? "Hide" : "Show"} Weather Chart
      </button>

      {weather === null ? (
        isOffline ? (
          <p>Weather data could not be loaded.</p>
        ) : (
          <p>Loading weather data...</p>
        )
      ) : showReadableWeather ? (
        <div>
          {timestamp === "current" && (
            <div>
              <h2>Current Weather</h2>
              <ReadableWeather weather={latestWeather} />
              </div>
          )}
          {timestamp === "daily" && (
            <div>
              <h2>Daily Weather</h2>
              <ReadableWeather weather={dailyAvg} />
            </div>
          )}
          {timestamp === "weekly" && (
            <div>
              <h2>Weekly Weather</h2>
              <ReadableWeather weather={weeklyAvg} />
            </div>
          )}
          {timestamp === "monthly" && (
            <div>
              <h2>Monthly Weather</h2>
              <ReadableWeather weather={monthlyAvg} />
            </div>
          )}
        </div>
      ) : (
        <WeatherChartContent weather={weather} />
      )}
    </main>
  );
}
