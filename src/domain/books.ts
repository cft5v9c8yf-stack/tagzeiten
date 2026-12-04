/**
 * Books and thoughts: what one reads, and what stays with one from it. A
 * thought may also be caught on the way with the quill, without a book, and
 * be given to a book later. Kept on the device only (rule 10).
 */
/** "reading": Ich lese gerade; "read": Gelesen. */
export type BookStatus = 'reading' | 'read';

export interface Book {
  id: string;
  /** Epoch ms. */
  createdAt: number;
  updatedAt: number;
  title: string;
  author?: string;
  status: BookStatus;
  /** Epoch ms when marked as read; the list of books read is ordered by it. */
  readAt?: number;
}

export interface Thought {
  id: string;
  /** Epoch ms. */
  createdAt: number;
  updatedAt: number;
  /** One's own thought, in one's own words. */
  text: string;
  /** The book it belongs to; absent while it stands under "Gedanken". */
  bookId?: string;
  /** A sentence from the book, word for word. */
  quote?: string;
  /** The page, as written ("24", "S. 24 f."). */
  page?: string;
  /** A Bible reference, typed freely; the Bible is not in the app (rule 13). */
  verse?: string;
}

const str = (v: unknown) => (typeof v === 'string' ? v : '');
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : NaN);

export const newId = (now: number) => `${now.toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Nothing written: such a thought is not kept. */
export const isEmptyThought = (t: Thought) => !t.text.trim() && !t.quote?.trim();

/** Keeps well-formed books, in the order they were begun (newest first). */
export function normalizeBooks(raw: unknown): Book[] {
  if (!Array.isArray(raw)) return [];
  const out: Book[] = [];
  const seen = new Set<string>();
  for (const r of raw) {
    if (!r || typeof r !== 'object') continue;
    const x = r as Partial<Book>;
    const id = str(x.id);
    const createdAt = num(x.createdAt);
    const title = str(x.title).trim();
    if (!id || seen.has(id) || !Number.isFinite(createdAt) || !title) continue;
    const b: Book = {
      id,
      createdAt,
      updatedAt: Number.isFinite(num(x.updatedAt)) ? num(x.updatedAt) : createdAt,
      title,
      status: x.status === 'read' ? 'read' : 'reading',
    };
    if (str(x.author).trim()) b.author = str(x.author).trim();
    if (b.status === 'read') b.readAt = Number.isFinite(num(x.readAt)) ? num(x.readAt) : b.updatedAt;
    seen.add(id);
    out.push(b);
  }
  return out.sort((a, b) => b.createdAt - a.createdAt);
}

/** Keeps well-formed thoughts, newest first; one whose book is gone stands under "Gedanken". */
export function normalizeThoughts(raw: unknown, books: readonly Book[]): Thought[] {
  if (!Array.isArray(raw)) return [];
  const ids = new Set(books.map((b) => b.id));
  const out: Thought[] = [];
  const seen = new Set<string>();
  for (const r of raw) {
    if (!r || typeof r !== 'object') continue;
    const x = r as Partial<Thought>;
    const id = str(x.id);
    const createdAt = num(x.createdAt);
    if (!id || seen.has(id) || !Number.isFinite(createdAt)) continue;
    const t: Thought = {
      id,
      createdAt,
      updatedAt: Number.isFinite(num(x.updatedAt)) ? num(x.updatedAt) : createdAt,
      text: str(x.text),
    };
    if (ids.has(str(x.bookId))) t.bookId = str(x.bookId);
    for (const k of ['quote', 'page', 'verse'] as const) if (str(x[k]).trim()) t[k] = str(x[k]);
    if (isEmptyThought(t)) continue;
    seen.add(id);
    out.push(t);
  }
  return out.sort((a, b) => b.createdAt - a.createdAt);
}

/** Books being read (newest first), then books read (last finished first). */
export function shelf(books: readonly Book[]): { reading: Book[]; read: Book[] } {
  return {
    reading: books.filter((b) => b.status === 'reading').sort((a, b) => b.createdAt - a.createdAt),
    read: books.filter((b) => b.status === 'read').sort((a, b) => (b.readAt ?? 0) - (a.readAt ?? 0)),
  };
}

/** The thoughts of one book, or those without a book (`undefined`), newest first. */
export const thoughtsOf = (thoughts: readonly Thought[], bookId: string | undefined) =>
  thoughts.filter((t) => t.bookId === bookId);

/** The first line of a thought, for lists and search. */
export function thoughtTitle(t: Thought): string {
  const line = (t.text.split('\n').find((l) => l.trim()) ?? t.quote ?? '').trim();
  return line.length > 80 ? `${line.slice(0, 79)}…` : line;
}

/** "3. Dezember · S. 24 · Römer 8,28": when (with the year, if not this one), and where in the book and the Bible. */
export function thoughtMeta(t: Thought, now = new Date()): string {
  const d = new Date(t.createdAt);
  const date = d.toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    ...(d.getFullYear() !== now.getFullYear() ? { year: 'numeric' } : {}),
  });
  return [date, t.page?.trim() && `S. ${t.page.trim().replace(/^S\.\s*/i, '')}`, t.verse?.trim()].filter(Boolean).join(' · ');
}

/** "Titel – Autor" for export and search. */
export const bookLabel = (b: Book) => (b.author ? `${b.title} – ${b.author}` : b.title);

function thoughtToMarkdown(t: Thought): string[] {
  const out = [`### ${new Date(t.createdAt).toLocaleDateString('de-DE')}`, ''];
  const where = [t.page?.trim() && `S. ${t.page.trim().replace(/^S\.\s*/i, '')}`, t.verse?.trim()].filter(Boolean).join(' · ');
  if (where) out.push(`*${where}*`, '');
  if (t.quote?.trim()) out.push(...t.quote.trim().split('\n').map((l) => `> ${l}`), '');
  if (t.text.trim()) out.push(t.text.trim(), '');
  return out;
}

/** The books and thoughts for the Markdown export (rule 11). */
export function booksToMarkdown(books: readonly Book[], thoughts: readonly Thought[]): string[] {
  const loose = thoughtsOf(thoughts, undefined);
  if (books.length === 0 && loose.length === 0) return [];
  const out = ['', '# Bücher', ''];
  const oldestFirst = (list: Thought[]) => [...list].sort((a, b) => a.createdAt - b.createdAt);
  if (loose.length) {
    out.push('## Gedanken', '');
    for (const t of oldestFirst(loose)) out.push(...thoughtToMarkdown(t));
  }
  const { reading, read } = shelf(books);
  for (const b of [...reading, ...read]) {
    out.push(`## ${bookLabel(b)}`, '', b.status === 'read' ? '*Gelesen*' : '*Ich lese gerade*', '');
    for (const t of oldestFirst(thoughtsOf(thoughts, b.id))) out.push(...thoughtToMarkdown(t));
  }
  return out;
}
