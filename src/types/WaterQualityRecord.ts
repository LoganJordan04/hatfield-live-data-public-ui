export default interface WaterQualityRecord {
  TIMESTAMP: string;
  ID: number;
  SENSOR_ID: string;
  DEPTH: number; // in meters, parameter pf04
  SALINITY: number; // pf10
}