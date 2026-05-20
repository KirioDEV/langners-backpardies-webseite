import { DaySchedule } from '../models/opening-hours.model';

// ---------------------------------------------------------------
// Öffnungszeiten statisch pflegen – bitte bei Änderungen anpassen
// ---------------------------------------------------------------
export const SCHEDULE: DaySchedule[] = [
  { day: 'Montag',     shortDay: 'Mo', open: '05:30', close: '18:00', closed: false },
  { day: 'Dienstag',   shortDay: 'Di', open: '05:30', close: '18:00', closed: false },
  { day: 'Mittwoch',   shortDay: 'Mi', open: '05:30', close: '18:00', closed: false },
  { day: 'Donnerstag', shortDay: 'Do', open: '05:30', close: '18:00', closed: false },
  { day: 'Freitag',    shortDay: 'Fr', open: '05:30', close: '18:00', closed: false },
  { day: 'Samstag',    shortDay: 'Sa', open: '05:30', close: '18:00', closed: false },
  { day: 'Sonntag',    shortDay: 'So', open: '08:00', close: '18:00', closed: false },
];

