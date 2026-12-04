/**
 * Data model for profile and days.
 *
 * Every free-text field is declared in one of the runtime lists below and the
 * TypeScript types are derived from them. This lets tests inspect the complete
 * schema at runtime (rule 9: there is no field for confessing sins, anywhere).
 */
import type { AnsweredPrayer, House, HouseNeed } from './house';
import type { Well } from './well';
import type { InkStroke } from './ink';
import type { DateKey, Weekday } from './dates';
import type { DogmatikSettings } from './dogmatik';
import type { WinterArcData, WinterArcSettings } from './winterArc';
import type { Book, Thought } from './books';

/* ---------------------------------------------------------------- fields */

/** Free-text fields of the morning order. */
export const MORNING_TEXT_FIELDS = [
  'mainPoint', // Hauptaussage
  'verseRef', // Stelle des Verses
  'verse', // Vers, den ich mitnehme
  'aboutGod', // Was lerne ich über Gott?
  'aboutMan', // Was lerne ich über den Menschen?
  'questionAnswer', // Antwort auf die Frage des Tages
  'salvationHistory', // Heilsgeschichte
  'unclear', // ? Unklar
  'challenge', // ! Fordert mich heraus
  'application', // → Umsetzung
  'onMyHeart', // Was mich bewegt (eigenes Gebet)
  'forMyself', // Bitte für mich
  'peopleToday', // Menschen, denen ich heute begegne
] as const;

/**
 * Written parts of the fourfold wreath. Confession is deliberately absent:
 * it is prayed, not recorded (rule 9).
 */
export const WREATH_FIELDS = ['instruction', 'thanks', 'petition'] as const;

/** The three things of the day: Wort, Haus, Werk. */
export const THREE_KEYS = ['word', 'house', 'work'] as const;

/** Free-text fields of the evening (vespers and compline). */
export const EVENING_TEXT_FIELDS = [
  'reading', // Vesper: Lesung
  'devotion', // Vesper: which devotion was read (book, author, title)
  'devotionNotes', // Vesper: what became important in it
  'intercession', // Vesper: Fürbitte
  'people', // Nachtgebet: Menschen des Tages
  'passedOnTo', // Nachtgebet: Weitergegeben an
  // Nachtgebet on Sunday, the weekly review: thanks for the people and tasks of the week …
  'weekWife',
  'weekChildren',
  'weekChurch',
  'weekWork',
  'weekNeighbours',
  'weekCountry',
  // … and at most one resolve for the new week.
  'weekResolve',
  // Wüstenzeit: the journal of the day, written freely (never a confession of sin, rule 9).
  'journal',
] as const;

/** Number of thanksgiving lines in compline. */
export const THANKS_COUNT = 3;

export type MorningTextField = (typeof MORNING_TEXT_FIELDS)[number];
export type WreathField = (typeof WREATH_FIELDS)[number];
export type ThreeKey = (typeof THREE_KEYS)[number];
export type EveningTextField = (typeof EVENING_TEXT_FIELDS)[number];

/** Evening review of each of the three things: + ~ – */
export type Mark = 'plus' | 'tilde' | 'minus';
/** What happens with a thing that did not (fully) happen. */
export type Carry = 'again' | 'drop';

/** Every order has a short form, and it counts in full (rule 8). */
export type OrderForm = 'full' | 'short';

/* ---------------------------------------------------------------- day */

export interface DayReading {
  planId: string;
  /** Portion index per track of the plan, e.g. { at: 12, nt: 40 }. */
  portions: Record<string, number>;
  done: boolean;
}

export type MorningEntry = {
  form: OrderForm;
  /** Completed steps, by step id of the chosen form. */
  steps: Record<string, boolean>;
  done: boolean;
  atBed: boolean;
  /** Index into the seven questions, if one was chosen. */
  questionNo?: number;
  /** Where the thoughts of the reading were written this day: on paper (true) or in the app (false); unset = the last choice (1.41). */
  paper?: boolean;
  wreath: Partial<Record<WreathField, string>>;
  three: Partial<Record<ThreeKey, string>>;
} & Partial<Record<MorningTextField, string>>;

export type EveningEntry = {
  vespersDone: boolean;
  vespersForm: OrderForm;
  complineDone: boolean;
  complineForm: OrderForm;
  thanks: string[];
  marks: Partial<Record<ThreeKey, Mark>>;
  carry: Partial<Record<ThreeKey, Carry>>;
  /** Wüstenzeit: the journal of the day in handwriting, as in the Gebetskammer. */
  journalInk?: InkStroke[];
} & Partial<Record<EveningTextField, string>>;

export interface Day {
  date: DateKey;
  reading?: DayReading;
  morning: MorningEntry;
  evening: EveningEntry;
  /** Manually recorded habits of this day, by habit id. */
  habits: Record<string, boolean>;
  updatedAt: number;
}

export function emptyDay(date: DateKey): Day {
  return {
    date,
    morning: { form: 'full', steps: {}, done: false, atBed: false, wreath: {}, three: {} },
    evening: {
      vespersDone: false,
      vespersForm: 'full',
      complineDone: false,
      complineForm: 'full',
      thanks: [],
      marks: {},
      carry: {},
    },
    habits: {},
    updatedAt: 0,
  };
}

/* ---------------------------------------------------------------- profile */

export type Rhythm = 'daily' | 'weekly' | 'monthly';
/** Habits derived from the orders; they cannot be toggled by hand. */
export type AutoSource = 'morning' | 'vespers' | 'compline';

export interface Habit {
  id: string;
  name: string;
  rhythm: Rhythm;
  auto: AutoSource | null;
  active: boolean;
  preset: boolean;
  /** Marked with a star by the user as a current focus. A bookmark, not an award. */
  focus: boolean;
  /**
   * Weekly habits only: how many days a week it is meant for (2–6), recorded day by
   * day. Absent means once a week. A plan, not a quota: a week with fewer is not a failure (rule 3).
   */
  timesPerWeek?: number;
  /** A short description, shown on request (the "i"): the user's own, for habits of their own. */
  note?: string;
  /** Daily habits only: the weekdays it is meant for ("nur freitags", "Long Run am Samstag"); absent means every day. */
  days?: Weekday[];
  /** Only in Advent, from the first Sunday of Advent to 24 December. */
  advent?: true;
  /** About wife, children or family: listed once "Mein Haus" holds them (presets: HABIT_NEEDS). */
  needs?: HouseNeed;
  /** Taken in for the Wüstenzeit: a package's id, "more" for the further ones, "own" for the user's own. */
  desert?: string;
}

export type Theme = 'system' | 'light' | 'dark';

export interface Schedule {
  /** "HH:MM" */
  rise: string;
  stillTime: string;
  vespers: string;
  compline: string;
  lightsOut: string;
}

/** The prayer list: concerns, and the days each is set on. */
export interface Prayer {
  concerns: string[];
  /** Prayed for every day. */
  daily: string[];
  /** Prayed for on a weekday (0 = Sunday … 6 = Saturday). */
  weekly: Partial<Record<Weekday, string[]>>;
}

/** A point on the list for the meeting with the brothers. */
export interface ArenaPoint {
  text: string;
  done: boolean;
}

/**
 * An entry in the Arena: what burdens you, where you fight. Not a confession
 * (rule 9): sin is prayed in the confession, not written down here.
 */
export interface ArenaEntry {
  id: string;
  /** Epoch ms. */
  createdAt: number;
  updatedAt: number;
  /** A title chosen by the user; the list shows it instead of the first line of the text. */
  title?: string;
  /** Bible references (or short words), one per line in the form. */
  verses: string[];
  /** Prayer concerns for this struggle. */
  concerns: string[];
  text: string;
  /** Gebetskammer: handwriting, as drawn with the pencil. */
  ink?: InkStroke[];
  /** Gebetskammer, Reflexion: handwriting per question (the id of the question), as drawn with the pencil. */
  inks?: Record<string, InkStroke[]>;
  /** Eisenschmiede: what to bring to the meeting, one point each, ticked off when spoken of. */
  points?: ArenaPoint[];
  /**
   * "forge": for the meeting with the brothers (Eisenschmiede); "desert": the journal of the
   * Wüstenwanderung (written like the Gebetskammer's, kept apart from it); absent: the Gebetskammer.
   */
  kind?: 'forge' | 'desert';
  /** Eisenschmiede: the day of the meeting this entry is for. */
  meetingDate?: DateKey;
  /** Epoch ms when put into the Rückblick; absent while it stands in the Arena. */
  archivedAt?: number;
  /** Epoch ms when pinned to the top of its place (at most three per place); absent otherwise. */
  pinnedAt?: number;
}

/** Times for some weekdays (0 = Sunday … 6 = Saturday). */
export interface ScheduleGroup {
  days: Weekday[];
  times: Schedule;
}

export interface Profile {
  plan: {
    planId: string;
    /** Portion index per track, of the current plan and of earlier ones, kept for a return. */
    positions: Record<string, number>;
    /** The last plan of one's own (e.g. "eigen-k3"), remembered while the fixed plan is chosen. */
    own?: string;
    /** The last amounts of the fixed plan (e.g. "atnt-3-1"), remembered while a plan of one's own is chosen. */
    fixed?: string;
    /** The plan resting while the Wüstenzeit's "Bewährung und Nachfolge" is read, to return to (1.16). */
    beforeDesert?: string;
    /** The Wüstenzeit the place in "Bewährung und Nachfolge" belongs to; a new one begins at its first section. */
    desertRun?: string;
  };
  habits: Habit[];
  prayer: Prayer;
  catechism: { memorized: Record<string, boolean>; weekOffset: number };
  /** The reading plan through Pieper's Dogmatik: settings, the days read, the notes to the questions. */
  dogmatik: DogmatikSettings;
  /** The same times every day. */
  schedule: Schedule;
  /** Times per weekday, when `on`; the groups stay while switched off, for a return. */
  scheduleDays?: { on: boolean; groups: ScheduleGroup[] };
  /** Journal of the Arena, newest first; kept on the device like everything else. */
  arena: ArenaEntry[];
  /** "Mein Haus": wife and children, prayed for by name morning and night. */
  house: House;
  /** Concerns of the house marked as answered, for the Rückblick. */
  answered: AnsweredPrayer[];
  /** The spiritual armour in morning and night prayer. */
  armor: boolean;
  /** "Treffen am Abendbrunnen": the weekly check-in with the wife; invisible while off. */
  well: Well;
  /** The overview of the habits in the Rückblick; off unless switched on. */
  showHabitHistory: boolean;
  /**
   * Sunday rest: on Sundays the habits are hidden and not counted in the
   * Rückblick; "Heute" shows the Sunday instead. Ticks already made are kept.
   */
  sundayRest: boolean;
  /**
   * The weekly review on Sunday evening: in the full Nachtgebet it takes the
   * place of the day's thanks and review. What was written stays when it is
   * switched off.
   */
  weekReview: boolean;
  /** The prayer at the bed in the morning ("Am Bett") is part of the morning. */
  showAtBed: boolean;
  /** The last choice in the reading: thoughts on paper (true) or in the app; a new day starts with it (1.41). */
  readingOnPaper: boolean;
  /**
   * "Bitte und Fürbitte": the Stille Zeit and the Vesper as Word, the concerns of the
   * day, blessing – instead of the fixed order. No minutes, no short form.
   */
  petition: { morning: boolean; evening: boolean };
  /**
   * The Nachtgebet at the bed is part of the evening. When off, the Vesper takes
   * its review, examination, confession and absolution (rules 1 and 3).
   */
  showCompline: boolean;
  /**
   * The rounds of the Winter Arc with their ticks and reviews; stored in tables
   * of their own, like the Arena, not in the profile row.
   */
  winterArc: WinterArcData;
  /** The books one reads, under Wort → Bücher; stored in a table of their own, like the Arena. */
  books: Book[];
  /** Thoughts on books, and those caught with the quill; stored in a table of their own, newest first. */
  thoughts: Thought[];
  /** Weekdays per point of the Winter Arc and "Meine Zeiten"; kept with the profile. */
  winterArcSettings: WinterArcSettings;
  /** The invitations in the church year answered with "Diesmal nicht", e.g. "advent-2026" (1.1). */
  seasonsDeclined?: string[];
  theme: Theme;
  createdAt: DateKey;
  updatedAt: number;
}

export const DEFAULT_SCHEDULE: Schedule = {
  rise: '04:00',
  stillTime: '04:15',
  vespers: '18:30',
  compline: '20:45',
  lightsOut: '21:00',
};
