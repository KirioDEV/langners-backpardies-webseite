export interface DaySchedule {
  day: string;
  shortDay: string;
  open: string | null;
  close: string | null;
  closed: boolean;
}

export interface OpeningStatus {
  isOpen: boolean;
  todaySchedule: DaySchedule;
}

