// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { entryHtml, plainTextOf, sanitizeHtml, textToHtml } from './richtext';

describe('formatted text of an entry', () => {
  it('keeps the few elements of the field and drops everything else', () => {
    const dirty =
      '<p onclick="x()">Gott <b>ist</b> <strong>gut</strong> <script>alert(1)</script><a href="http://x">Link</a> <span style="color:red">rot</span> <span class="bib">Ps 23,1</span> <mark>Wort</mark></p>';
    expect(sanitizeHtml(dirty)).toBe(
      '<p>Gott <b>ist</b> <b>gut</b> alert(1)Link rot <span class="bib">Ps 23,1</span> <mark>Wort</mark></p>',
    );
  });

  it('turns a div into a paragraph and opens a paragraph that holds a list', () => {
    expect(sanitizeHtml('<div>Eins</div>')).toBe('<p>Eins</p>');
    expect(sanitizeHtml('<div>Vor<ul><li>a</li></ul>Nach</div>')).toBe('<p>Vor</p><ul><li>a</li></ul><p>Nach</p>');
  });

  it('makes the plain text one line per block and per list item', () => {
    const html = '<h3>Dank</h3><p>Für <b>alles</b></p><ul><li>Haus<ul><li>Kinder</li></ul></li><li>Brot</li></ul>';
    expect(plainTextOf(html)).toBe('Dank\nFür alles\nHaus\nKinder\nBrot');
  });

  it('turns plain text into paragraphs, escaped, and back', () => {
    const text = 'Herr, <hilf>\n\nAmen';
    const html = textToHtml(text);
    expect(html).toBe('<p>Herr, &lt;hilf&gt;</p><p><br></p><p>Amen</p>');
    expect(plainTextOf(html)).toBe('Herr, <hilf>\nAmen');
  });

  it('uses the formatting only while it still says what the text says', () => {
    expect(entryHtml({ text: 'Dank', html: '<p><b>Dank</b></p>' })).toBe('<p><b>Dank</b></p>');
    expect(entryHtml({ text: 'Anders', html: '<p><b>Dank</b></p>' })).toBe('<p>Anders</p>');
    expect(entryHtml({ text: '' })).toBe('');
  });
});
