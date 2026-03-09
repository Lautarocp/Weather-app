export interface CurrentWeather {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
}

export interface ForecastDay {
  date: string;
  maxTemp: number;
  minTemp: number;
  description: string;
  icon: string;
  chanceOfRain: number;
}

export interface WeatherResponse {
  current: CurrentWeather;
  forecast: ForecastDay[];
}

export interface SearchLocation {
  name: string;
  country: string;
  lat: number;
  lon: number;
}
