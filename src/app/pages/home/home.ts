import { Component } from '@angular/core';
import { HeroComponent } from './sections/hero/hero';
import { AboutComponent } from './sections/about/about';
import { OpeningHoursComponent } from './sections/opening-hours/opening-hours';
import { MapsComponent } from './sections/maps/maps';
import { WeatherComponent } from './sections/weather/weather';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, AboutComponent, OpeningHoursComponent, MapsComponent, WeatherComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {}

