import { computed, Injectable, signal } from '@angular/core';
import { SCHEDULE } from '../data/opening-hours.data';
import { DaySchedule, OpeningStatus } from '../models/opening-hours.model';

@Injectable({ providedIn: 'root' })
export class OpeningHoursService {
  readonly schedule: DaySchedule[] = SCHEDULE;

  /** Wird jede Minute aktualisiert, damit die Offen/Geschlossen-Anzeige live bleibt. */
  private readonly _now = signal(new Date());

  constructor() {
    setInterval(() => this._now.set(new Date()), 60_000);
  }

  readonly status = computed((): OpeningStatus => {
    const now = this._now();
    // JS: 0 = Sonntag → unser Array: 0 = Montag, 6 = Sonntag
    const jsDay = now.getDay();
    const idx = jsDay === 0 ? 6 : jsDay - 1;
    const today = SCHEDULE[idx];

    let isOpen = false;
    if (!today.closed && today.open && today.close) {
      const [oh, om] = today.open.split(':').map(Number);
      const [ch, cm] = today.close.split(':').map(Number);
      const openMins  = oh * 60 + om;
      const closeMins = ch * 60 + cm;
      const nowMins   = now.getHours() * 60 + now.getMinutes();
      isOpen = nowMins >= openMins && nowMins < closeMins;
    }

    return { isOpen, todaySchedule: today };
  });
}

