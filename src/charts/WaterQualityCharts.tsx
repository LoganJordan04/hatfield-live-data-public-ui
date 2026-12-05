import { useEffect, useState } from "react";
import type WaterQualityRecord from "../types/WaterQualityRecord";
import { fetchWaterQualityData } from "../util/FetchWaterQuality";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";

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

  function formatTimestamps(records: WaterQualityRecord[]): WaterQualityRecord[] {
    return records.map(record => ({
      ...record,
      TIMESTAMP: new Date(record.TIMESTAMP).toLocaleString([], { timeZone: 'UTC' , hour: 'numeric', minute: '2-digit' })
    }));
  }

  return (
    <div>
      <div className="mb-4 mt-2 ml-1 mr-1">
        <p>Estuaries like the Yaquina Bay are zones where freshwater meets saltwater. This chart displays the change in water depth and salinity (saltiness) over a day. Can you tell when it is high tide and when it is low tide? How might that affect the water quality, and the animals that live there?</p>
      </div>
      <ResponsiveContainer width="100%" height={600}>
        <LineChart data={data ? formatTimestamps(data) : []}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="TIMESTAMP" />
          <YAxis yAxisId="left" domain={[1, 5]} hide />
          <YAxis yAxisId="right" orientation="right" domain={[32, 34]} hide/>
          <Line 
            yAxisId="left" 
            type="monotone" 
            dataKey="DEPTH" 
            stroke="#8884d8" 
            name="Depth (m)" />
          <Line 
            yAxisId="right" 
            type="monotone" 
            dataKey="SALINITY" 
            stroke="#82ca9d" 
            name="Salinity (ppt)" />
          <Legend />
          <Tooltip 
            isAnimationActive={false} 
            wrapperStyle={{ pointerEvents: "none", zIndex: 1000 }} />
        </LineChart>
      </ResponsiveContainer>
      <p>Note: Due to in-progress software update to the CORIOLIX API, live data is currently unavailable and previously collected data is displayed.</p>
    </div>
  );
}