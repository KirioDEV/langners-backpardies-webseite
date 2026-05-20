import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';
import { WeatherData, WeatherDisplay } from '../models/weather.model';

/** WMO-Wettercodes → deutschsprachige Beschreibung + Emoji */
const WMO: Record<number, { description: string; icon: string }> = {
  0:  { description: 'Klarer Himmel',         icon: '☀️'  },
  1:  { description: 'Überwiegend klar',       icon: '🌤️' },
  2:  { description: 'Teilweise bewölkt',      icon: '⛅'  },
  3:  { description: 'Bedeckt',                icon: '☁️'  },
  45: { description: 'Nebel',                  icon: '🌫️' },
  48: { description: 'Raureif-Nebel',          icon: '🌫️' },
  51: { description: 'Leichter Nieselregen',   icon: '🌦️' },
  53: { description: 'Mäßiger Nieselregen',    icon: '🌦️' },
  55: { description: 'Starker Nieselregen',    icon: '🌧️' },
  61: { description: 'Leichter Regen',         icon: '🌧️' },
  63: { description: 'Mäßiger Regen',          icon: '🌧️' },
  65: { description: 'Starker Regen',          icon: '🌧️' },
  71: { description: 'Leichter Schneefall',    icon: '🌨️' },
  73: { description: 'Mäßiger Schneefall',     icon: '🌨️' },
  75: { description: 'Starker Schneefall',     icon: '❄️'  },
  80: { description: 'Leichte Regenschauer',   icon: '🌦️' },
  81: { description: 'Mäßige Regenschauer',    icon: '🌧️' },
  82: { description: 'Starke Regenschauer',    icon: '⛈️'  },
  95: { description: 'Gewitter',               icon: '⛈️'  },
  96: { description: 'Gewitter mit Hagel',     icon: '⛈️'  },
  99: { description: 'Schweres Gewitter',      icon: '🌩️' },
};

const API_URL =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=52.25&longitude=10.82' +
  '&current=temperature_2m,weather_code,wind_speed_10m';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private http = inject(HttpClient);

  getWeather(): Observable<WeatherDisplay> {
    return this.http.get<WeatherData>(API_URL).pipe(
      map((res) => {
        const c    = res.current;
        const info = WMO[c.weather_code] ?? { description: 'Unbekannt', icon: '❓' };
        return {
          temperature: Math.round(c.temperature_2m),
          description: info.description,
          icon:        info.icon,
          windSpeed:   Math.round(c.wind_speed_10m),
        };
      }),
      catchError(() =>
        of({ temperature: 0, description: 'Keine Verbindung', icon: '❓', windSpeed: 0 })
      )
    );
  }
}

