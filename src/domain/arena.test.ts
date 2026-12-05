import { describe, expect, it } from 'vitest';
import { entryTitle, isEmptyEntry, normalizeArena, searchArena } from './arena';

const base = { createdAt: 1, updatedAt: 1, verses: [], concerns: [] };

describe('Eisenschmiede points', () => {
  it('turns the free text of an older entry into one point per line', () => {
    const [e] = normalizeArena([{ ...base, id: 'a', kind: 'forge', text: 'Beruf\n\n  Ehe  \n' }]);
    expect(e!.points).toEqual([
      { text: 'Beruf', done: false },
      { text: 'Ehe', done: false },
    ]);
    expect(e!.text).toBe('');
  });

  it('keeps points and their ticks, finds them, and names the entry by the first', () => {
    const [e] = normalizeArena([
      { ...base, id: 'b', kind: 'forge', text: '', points: [{ text: 'Gemeinde', done: true }, { text: 'Ehe' }, 7] },
    ]);
    expect(e!.points).toEqual([
      { text: 'Gemeinde', done: true },
      { text: 'Ehe', done: false },
    ]);
    expect(entryTitle(e!)).toBe('Gemeinde');
    expect(searchArena([e!], 'ehe')).toHaveLength(1);
  });

  it('drops an entry with nothing but empty points, and leaves the journal alone', () => {
    expect(normalizeArena([{ ...base, id: 'c', kind: 'forge', text: '', points: [{ text: ' ', done: false }] }])).toEqual([]);
    const [j] = normalizeArena([{ ...base, id: 'd', text: 'Was mich bewegt' }]);
    expect(j!.points).toBeUndefined();
    expect(j!.text).toBe('Was mich bewegt');
  });
});

describe('Handwriting', () => {
  const ink = [{ tool: 'pen', color: 'sky', points: [10, 20, 50, 30, 40, 60] }];

  it('keeps well-formed strokes and counts a page with handwriting as written', () => {
    const [e] = normalizeArena([
      { id: 'a', createdAt: 1, verses: [], concerns: [], text: '', ink: [...ink, { tool: 'brush', color: 'red', points: [1, 2, 3] }] },
    ]);
    expect(e!.ink).toEqual(ink);
    expect(entryTitle(e!)).toBe('Handschrift');
  });

  it('drops strokes with a broken point list, and the entry when nothing else is left', () => {
    expect(normalizeArena([{ id: 'a', createdAt: 1, verses: [], concerns: [], text: '', ink: [{ tool: 'pen', color: 'ink', points: [1, 'x', 3] }] }])).toEqual([]);
  });
});

describe('Reflexion handwriting', () => {
  const stroke = { tool: 'pen', color: 'ink', points: [1, 2, 0.5] } as const;
  it('keeps handwriting under a question, drops what is empty or broken, and counts as written', () => {
    const [e] = normalizeArena([
      { id: 'a', createdAt: 1, updatedAt: 1, verses: [''], concerns: [''], text: '', inks: { weekend: [stroke], ground: [], bad: [{ tool: 'x' }] } },
    ]);
    expect(e!.inks).toEqual({ weekend: [stroke] });
    expect(isEmptyEntry(e!)).toBe(false);
    expect(isEmptyEntry({ ...e!, inks: undefined })).toBe(true);
  });
});

describe('formatted text of an entry', () => {
  const e = { id: 'a', createdAt: 1, updatedAt: 1, verses: [''], concerns: [''] };
  it('keeps the formatting beside the plain text', () => {
    const [kept] = normalizeArena([{ ...e, text: 'Dank', html: '<p><b>Dank</b></p>' }]);
    expect(kept!.html).toBe('<p><b>Dank</b></p>');
  });
  it('drops formatting that has no text, belongs to a meeting list, or is not a string', () => {
    expect(normalizeArena([{ ...e, text: 'x', html: 5 }])[0]!.html).toBeUndefined();
    expect(normalizeArena([{ ...e, text: '', title: 'T', html: '<p><br></p>' }])[0]!.html).toBeUndefined();
    expect(normalizeArena([{ ...e, kind: 'forge', text: 'Eins', html: '<p>Eins</p>' }])[0]!.html).toBeUndefined();
  });
});
