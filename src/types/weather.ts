export interface WeatherData {
  description: string;
  tempMin: number;
  tempMax: number;
  humidity: number;
  city: string;
}

export interface WeatherState {
  data: WeatherData | null; 
  loading: boolean;
  error: string | null;
}