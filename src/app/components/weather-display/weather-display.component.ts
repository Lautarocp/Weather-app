import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrentWeather } from '../../models/weather.model';

@Component({
  selector: 'app-weather-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-display.component.html',
  styleUrls: ['./weather-display.component.css'],
})
export class WeatherDisplayComponent {
  @Input() weather: CurrentWeather | null = null;

  getWeatherIcon(iconCode: string): string {
    const baseUrl = 'https://openweathermap.org/img/wn';
    return `${baseUrl}/${iconCode}@4x.png`;
  }
}
