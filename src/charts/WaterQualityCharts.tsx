import { useEffect, useState } from "react";
import type WaterQualityRecord from "../types/WaterQualityRecord";
import { fetchWaterQualityData } from "../util/FetchWaterQuality";

export default function WaterQualityCharts() {
  const [data, setData] = useState<WaterQualityRecord[] | null>(null);

  useEffect(() => {
    // Fetch data from the CORIOLIX API endpoint
    const fetchData = async () => {
      try {
        const waterQualityData = await fetchWaterQualityData();
        setData(waterQualityData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1>Yaquina Water Quality Data</h1>
      {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Loading...</p>}
    </div>
  );
}