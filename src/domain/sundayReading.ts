import { SUNDAY_INFO } from '../content/churchYearGuide';
import { churchDay } from './churchYear';
import { weekdayOf, type DateKey } from './dates';
import type { DayReading } from './model';

/**
 * On Sunday the reading plan rests: Gospel and Epistle of the Sunday are read
 * in its place. The plan runs by progress (rule 6), so on Monday it goes on
 * with the next portion; nothing is skipped and nothing is owed.
 */
export const planRestsOn = (date: DateKey): boolean => weekdayOf(date) === 0;

/** The reading of a Sunday: no portion of the plan, only whether Gospel and Epistle were read. */
export const sundayReading = (planId: string, done = false): DayReading => ({ planId, portions: {}, done });

/** Whether a reading is the Sunday's (Gospel and Epistle), not a portion of the plan. */
export const isSundayReading = (date: DateKey, reading: Pick<DayReading, 'portions'>): boolean =>
  planRestsOn(date) && Object.keys(reading.portions).length === 0;

export interface SundayLection {
  track: 'Evangelium' | 'Epistel';
  reference: string;
}

/** Gospel and Epistle of a Sunday, as references to read in the printed Bible (rule 13). */
export function sundayLections(date: DateKey): SundayLection[] {
  const info = SUNDAY_INFO[churchDay(date).weekKey];
  if (!info) return [];
  return [
    { track: 'Evangelium', reference: info.gospel },
    { track: 'Epistel', reference: info.epistle },
  ];
}
