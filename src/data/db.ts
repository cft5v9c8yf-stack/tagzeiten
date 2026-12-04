/**
 * IndexedDB schema (Dexie). Only this module and the store talk to the
 * database, so a later opt-in sync can be added here without touching the UI.
 */
import Dexie, { type Table } from 'dexie';
import { normalizeArena } from '../domain/arena';
import type { ArenaEntry, Day, Profile } from '../domain/model';
import type { Book, Thought } from '../domain/books';
import type { WinterArcDay, WinterArcMonth, WinterArcRun, WinterArcWeek } from '../domain/winterArc';

export const PROFILE_KEY = 'me';

/** The profile as stored: the Arena entries (v2), the Winter Arc (v3), books and thoughts (v4) live in their own tables. */
export interface StoredProfile extends Omit<Profile, 'arena' | 'winterArc' | 'books' | 'thoughts'> {
  id: typeof PROFILE_KEY;
  /** Only in databases from before v2; moved into the arena table on upgrade. */
  arena?: unknown;
}

export class TagzeitenDB extends Dexie {
  profile!: Table<StoredProfile, string>;
  days!: Table<Day, string>;
  arena!: Table<ArenaEntry, string>;
  winterArcRuns!: Table<WinterArcRun, string>;
  winterArcDays!: Table<WinterArcDay, [string, string]>;
  winterArcWeeks!: Table<WinterArcWeek, [string, number]>;
  winterArcMonths!: Table<WinterArcMonth, [string, string]>;
  books!: Table<Book, string>;
  thoughts!: Table<Thought, string>;

  // Never renamed (CLAUDE.md); the preview under /vorschau/ keeps its entries apart in a database of its own.
  constructor(name = __PREVIEW__ ? 'tagzeiten-vorschau' : 'tagzeiten') {
    super(name);
    // v1: one profile row, one row per day. updatedAt is indexed for a later sync.
    this.version(1).stores({
      profile: 'id',
      days: 'date, updatedAt',
    });
    // v2: the Arena (Gebetskammer, Eisenschmiede) gets a row per entry, so the
    // profile stays small however much is written by hand. The entries move out
    // of the profile in the same transaction as the new table is made: either
    // both happen or neither.
    this.version(2)
      .stores({
        profile: 'id',
        days: 'date, updatedAt',
        arena: 'id, updatedAt',
      })
      .upgrade(async (tx) => {
        const profile = tx.table<StoredProfile, string>('profile');
        const p = await profile.get(PROFILE_KEY);
        if (!p || !('arena' in p)) return;
        await tx.table<ArenaEntry, string>('arena').bulkPut(normalizeArena(p.arena));
        const { arena: _, ...rest } = p;
        await profile.put(rest);
      });
    // v3: the Winter Arc, one table each for its rounds, days, weeks and months.
    // Only new tables: nothing stored before is touched.
    this.version(3).stores({
      profile: 'id',
      days: 'date, updatedAt',
      arena: 'id, updatedAt',
      winterArcRuns: 'id, updatedAt',
      winterArcDays: '[runId+date], runId, updatedAt',
      winterArcWeeks: '[runId+week], runId, updatedAt',
      winterArcMonths: '[runId+month], runId, updatedAt',
    });
    // v4: books and the thoughts on them (Wort → Bücher, the quill). Only new tables.
    this.version(4).stores({
      profile: 'id',
      days: 'date, updatedAt',
      arena: 'id, updatedAt',
      winterArcRuns: 'id, updatedAt',
      winterArcDays: '[runId+date], runId, updatedAt',
      winterArcWeeks: '[runId+week], runId, updatedAt',
      winterArcMonths: '[runId+month], runId, updatedAt',
      books: 'id, updatedAt',
      thoughts: 'id, bookId, updatedAt',
    });
  }
}
