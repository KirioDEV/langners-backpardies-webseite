import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { WeatherService } from '../../../../services/weather.service';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class WeatherComponent {
  private weatherService = inject(WeatherService);
  protected weather = toSignal(this.weatherService.getWeather());
}

