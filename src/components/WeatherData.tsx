import React from "react";
import type WeatherRecord from "../types/weathertype";
import { fetchAllWeather } from "../util/fetchWeather";
import { dailyAverages, weeklyAverages, monthlyAverages } from "../util/weatheravgs";

type fetchWeatherProps = {
    setWeather: React.Dispatch<React.SetStateAction<WeatherRecord[] | null>>;
    setIsOffline: React.Dispatch<React.SetStateAction<boolean>>;
    setSecondsLeft: React.Dispatch<React.SetStateAction<number>>;
    setDailyAvg: React.Dispatch<React.SetStateAction<Record<string, number | null> | null>>;
    setWeeklyAvg: React.Dispatch<React.SetStateAction<Record<string, number | null> | null>>;
    setMonthlyAvg: React.Dispatch<React.SetStateAction<Record<string, number | null> | null>>;
    isMounted: () => boolean;
}


export async function fetchWeather(fetchWeatherProps: fetchWeatherProps) {
    const { setWeather, setIsOffline, setSecondsLeft, setDailyAvg, setWeeklyAvg, setMonthlyAvg, isMounted } = fetchWeatherProps;
    try {
        const records = await fetchAllWeather();
        if (!isMounted()) return null;

        setWeather(records);
        setIsOffline(false);
        setSecondsLeft(900);
        setDailyAvg(dailyAverages(records));
        setWeeklyAvg(weeklyAverages(records));
        setMonthlyAvg(monthlyAverages(records));
    } catch (error) {
        console.error("Error fetching or parsing weather data:", error);
        if (isMounted()) setIsOffline(true);
    }
}

export function startWeatherPolling(
  refresh: () => void,
  intervalMs = 900_000,
) {
  const intervalId = setInterval(refresh, intervalMs);
  return () => clearInterval(intervalId);
}