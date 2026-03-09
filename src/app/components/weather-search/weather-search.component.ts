import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';
import { SearchLocation } from '../../models/weather.model';

@Component({
  selector: 'app-weather-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather-search.component.html',
  styleUrls: ['./weather-search.component.css'],
})
export class WeatherSearchComponent {
  @Output() locationSelected = new EventEmitter<SearchLocation>();

  searchQuery = '';
  suggestions: SearchLocation[] = [];
  showSuggestions = false;

  constructor(private weatherService: WeatherService) {}

  onSearchInput(query: string): void {
    this.searchQuery = query;

    if (query.trim().length < 2) {
      this.suggestions = [];
      this.showSuggestions = false;
      return;
    }

    this.weatherService.searchLocations(query).subscribe({
      next: (locations) => {
        this.suggestions = locations;
        this.showSuggestions = true;
      },
      error: () => {
        this.suggestions = [];
      },
    });
  }

  selectLocation(location: SearchLocation): void {
    this.locationSelected.emit(location);
    this.searchQuery = '';
    this.suggestions = [];
    this.showSuggestions = false;
  }

  closeSuggestions(): void {
    this.showSuggestions = false;
  }
}
