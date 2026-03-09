import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CurrentWeather, ForecastDay, WeatherResponse, SearchLocation } from '../models/weather.model';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiKey = 'b6fd43b522c84806962e86c1fec16597'; // Free tier - consider moving to environment
  private baseUrl = 'https://api.openweathermap.org';

  constructor(private http: HttpClient) {}

  getWeatherByCoordinates(lat: number, lon: number): Observable<WeatherResponse> {
    const currentUrl = `${this.baseUrl}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`;
    const forecastUrl = `${this.baseUrl}/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`;

    return this.http.get<any>(currentUrl).pipe(
      map((currentData) => ({
        current: this.transformCurrentWeather(currentData),
        forecast: this.extractForecast(currentData),
      }))
    );
  }

  searchLocations(query: string): Observable<SearchLocation[]> {
    const url = `${this.baseUrl}/geo/1.0/direct?q=${query}&limit=5&appid=${this.apiKey}`;
    return this.http.get<SearchLocation[]>(url);
  }

  private transformCurrentWeather(data: any): CurrentWeather {
    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      description: data.weather[0].main,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      pressure: data.main.pressure,
      visibility: Math.round(data.visibility / 1000), // Convert to km
    };
  }

  private extractForecast(data: any): ForecastDay[] {
    // For simplicity, using current data. In production, use separate 5-day forecast API
    const today = new Date().toLocaleDateString();
    return [
      {
        date: today,
        maxTemp: Math.round(data.main.temp_max),
        minTemp: Math.round(data.main.temp_min),
        description: data.weather[0].main,
        icon: data.weather[0].icon,
        chanceOfRain: 0,
      },
    ];
  }
}
