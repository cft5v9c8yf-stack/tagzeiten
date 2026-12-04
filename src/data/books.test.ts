import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it } from 'vitest';
import { booksToMarkdown, normalizeThoughts, shelf, thoughtMeta } from '../domain/books';
import { TagzeitenDB } from './db';
import { memoryJournal } from './journal';
import { Store } from './store';

let n = 0;
const dbs: TagzeitenDB[] = [];
let clock = 1_800_000_000_000;

function freshStore() {
  const db = new TagzeitenDB(`books-${++n}`);
  dbs.push(db);
  const store = new Store({ db, debounceMs: 5, now: () => new Date(clock++) });
  return { db, store };
}

afterEach(async () => {
  for (const db of dbs.splice(0)) {
    db.close();
    await db.delete();
  }
});

describe('Bücher und Gedanken', () => {
  it('keeps books and thoughts in tables of their own, not in the profile row', async () => {
    const { db, store } = freshStore();
    await store.load();
    const book = store.addBook('  Nachfolge ', 'Dietrich Bonhoeffer');
    const id = store.addThought({ text: 'Teure Gnade', bookId: book, page: '24', quote: 'Billige Gnade ist der Todfeind' });
    await store.flush();
    expect(await db.books.get(book)).toMatchObject({ title: 'Nachfolge', author: 'Dietrich Bonhoeffer', status: 'reading' });
    expect(await db.thoughts.get(id!)).toMatchObject({ text: 'Teure Gnade', bookId: book, page: '24' });
    const row = (await db.profile.get('me'))!;
    expect('books' in row).toBe(false);
    expect('thoughts' in row).toBe(false);
  });

  it('keeps nothing when nothing was written', async () => {
    const { db, store } = freshStore();
    await store.load();
    expect(store.addThought({ text: '   ', verse: 'Römer 8,28' })).toBeNull();
    await store.flush();
    expect(await db.thoughts.count()).toBe(0);
  });

  it('gives a thought from the quill to a book later', async () => {
    const { db, store } = freshStore();
    await store.load();
    const loose = store.addThought({ text: 'Unterwegs gedacht' })!;
    expect(store.getProfile().thoughts[0]!.bookId).toBeUndefined();
    const book = store.addBook('Der kleine Katechismus');
    store.updateThought(loose, (t) => ({ ...t, bookId: book }), { immediate: true });
    await store.flush();
    expect((await db.thoughts.get(loose))!.bookId).toBe(book);
  });

  it('deletes a thought emptied while editing, and a book with its thoughts', async () => {
    const { db, store } = freshStore();
    await store.load();
    const book = store.addBook('Nachfolge');
    const a = store.addThought({ text: 'Eins', bookId: book })!;
    const b = store.addThought({ text: 'Zwei', bookId: book })!;
    const c = store.addThought({ text: 'Ohne Buch' })!;
    store.updateThought(a, (t) => ({ ...t, text: '' }), { immediate: true });
    await store.flush();
    expect(await db.thoughts.get(a)).toBeUndefined();
    store.deleteBook(book);
    await store.flush();
    expect(await db.books.count()).toBe(0);
    expect(await db.thoughts.get(b)).toBeUndefined();
    expect(await db.thoughts.get(c)).toBeDefined();
  });

  it('orders the shelf: being read newest first, read by the day it was finished', async () => {
    const { store } = freshStore();
    await store.load();
    const a = store.addBook('A');
    const b = store.addBook('B');
    const c = store.addBook('C');
    store.setBookStatus(a, 'read');
    store.setBookStatus(c, 'read');
    const { reading, read } = shelf(store.getProfile().books);
    expect(reading.map((x) => x.id)).toEqual([b]);
    expect(read.map((x) => x.id)).toEqual([c, a]);
    store.setBookStatus(a, 'reading');
    expect(store.getProfile().books.find((x) => x.id === a)!.readAt).toBeUndefined();
  });

  it('loads them again, and recovers an unsaved thought from the journal', async () => {
    const { db, store } = freshStore();
    await store.load();
    const book = store.addBook('Nachfolge');
    await store.flush();
    const journal = memoryJournal();
    journal.save([['thought:x', { id: 'x', createdAt: 5, updatedAt: 5, text: 'Noch nicht gespeichert', bookId: book }]]);
    const again = new Store({ db, journal });
    await again.load();
    expect(again.getProfile().books.map((b) => b.title)).toEqual(['Nachfolge']);
    expect(again.getProfile().thoughts.map((t) => t.id)).toEqual(['x']);
    expect((await db.thoughts.get('x'))!.text).toBe('Noch nicht gespeichert');
  });

  it('keeps them through export, import and deleting everything (rule 11)', async () => {
    const { store } = freshStore();
    await store.load();
    const book = store.addBook('Nachfolge', 'Bonhoeffer');
    store.addThought({ text: 'Teure Gnade', bookId: book, quote: 'Billige Gnade', page: '24' });
    store.addThought({ text: 'Lose' });
    const backup = await store.exportBackup();
    const md = await store.exportMarkdown();
    expect(md).toContain('# Bücher');
    expect(md).toContain('## Nachfolge – Bonhoeffer');
    expect(md).toContain('> Billige Gnade');
    expect(md).toContain('## Gedanken');

    const { db: otherDb, store: other } = freshStore();
    await other.load();
    await other.importBackup(JSON.stringify(backup));
    expect(await otherDb.books.count()).toBe(1);
    expect(await otherDb.thoughts.count()).toBe(2);
    expect(other.getProfile().thoughts.find((t) => t.bookId === book)!.text).toBe('Teure Gnade');

    await other.deleteAll();
    expect(await otherDb.books.count()).toBe(0);
    expect(await otherDb.thoughts.count()).toBe(0);
    expect(other.getProfile().books).toEqual([]);
  });

  it('puts a thought whose book is gone under "Gedanken"', () => {
    const [t] = normalizeThoughts([{ id: 'a', createdAt: 1, text: 'x', bookId: 'fehlt' }], []);
    expect(t!.bookId).toBeUndefined();
  });

  it('says when and where, without a count', () => {
    const t = { id: 'a', createdAt: new Date(2026, 11, 3).getTime(), updatedAt: 0, text: 'x', page: 'S. 24', verse: 'Römer 8,28' };
    expect(thoughtMeta(t, new Date(2026, 11, 4))).toBe('3. Dezember · S. 24 · Römer 8,28');
    expect(thoughtMeta(t, new Date(2027, 0, 4))).toBe('3. Dezember 2026 · S. 24 · Römer 8,28');
    expect(booksToMarkdown([], [])).toEqual([]);
  });
});
