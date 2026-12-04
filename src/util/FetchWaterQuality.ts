import type WaterQualityRecord from "../types/WaterQualityRecord";

export function parseWaterQualityResponse(data: JSON): WaterQualityRecord[] {
  if (!Array.isArray(data)) {
    throw new Error("Invalid data format: expected an array");
  }

  return data.map((item) => {
    return {
      TIMESTAMP: item.time,
      ID: item.id,
      SENSOR_ID: item.sensor_id,
      DEPTH: item.pf04,
      SALINITY: item.pf10
    };
  });
}

export async function fetchWaterQualityData (): Promise<WaterQualityRecord[]> {
  const response = await fetch(
          "https://hmsc-cms.dri.oregonstate.edu/api/decimateData/?model=SensorMixLg3&date_0=2026-10-25%2000:00:00.000%2B00&date_1=2026-10-26%2000:00:00.00%2B00&decfactr=1&format=json",
        );
  const jsonData = await response.json();
  return parseWaterQualityResponse(jsonData);
}
