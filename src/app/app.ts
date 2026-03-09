import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { WeatherSearchComponent } from './components/weather-search/weather-search.component';
import { WeatherDisplayComponent } from './components/weather-display/weather-display.component';
import { WeatherService } from './services/weather.service';
import { CurrentWeather, SearchLocation } from './models/weather.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, WeatherSearchComponent, WeatherDisplayComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [WeatherService],
})
export class App {
  currentWeather = signal<CurrentWeather | null>(null);
  isLoading = signal(false);
  error = signal<string | null>(null);

  constructor(private weatherService: WeatherService) {
    this.loadDefaultWeather();
  }

  loadDefaultWeather(): void {
    // Load weather for a default location (London)
    this.loadWeather(51.5074, -0.1278, 'London');
  }

  onLocationSelected(location: SearchLocation): void {
    this.loadWeather(location.lat, location.lon, location.name);
  }

  private loadWeather(lat: number, lon: number, cityName: string): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.weatherService.getWeatherByCoordinates(lat, lon).subscribe({
      next: (response) => {
        this.currentWeather.set(response.current);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading weather:', err);
        this.error.set('Failed to load weather data. Please try again.');
        this.isLoading.set(false);
      },
    });
  }
}
