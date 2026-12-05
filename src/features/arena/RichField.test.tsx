// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RichField } from './RichField';

describe('the writing field with tools', () => {
  afterEach(cleanup);

  it('shows the tools by name and opens with the text it was given', () => {
    render(<RichField html="<p>Herr, <b>hilf</b></p>" label="Dein Eintrag" placeholder="Was dich bewegt" onChange={() => {}} />);
    for (const name of ['Fett', 'Kursiv', 'Unterstrichen', 'Textmarker', 'Überschrift', 'Aufzählung', 'Nummern', 'Einrücken', 'Ausrücken', 'Bibelstelle']) {
      expect(screen.getByRole('button', { name })).toBeTruthy();
    }
    const field = screen.getByRole('textbox', { name: 'Dein Eintrag' });
    expect(field.innerHTML).toBe('<p>Herr, <b>hilf</b></p>');
    // Indenting makes sense only inside a list.
    expect((screen.getByRole('button', { name: 'Einrücken' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('reports what is written as cleaned HTML and as plain text', () => {
    const onChange = vi.fn();
    render(<RichField html="" label="Dein Eintrag" placeholder="Was dich bewegt" onChange={onChange} />);
    const field = screen.getByRole('textbox', { name: 'Dein Eintrag' });
    field.innerHTML = '<div>Dank <b>sei</b> Gott</div>';
    fireEvent.input(field);
    expect(onChange).toHaveBeenLastCalledWith({ html: '<p>Dank <b>sei</b> Gott</p>', text: 'Dank sei Gott' });
  });

  it('marks a selected word with the gold marker', () => {
    const onChange = vi.fn();
    render(<RichField html="<p>Dank sei Gott</p>" label="Dein Eintrag" placeholder="" onChange={onChange} />);
    const field = screen.getByRole('textbox', { name: 'Dein Eintrag' });
    const text = field.querySelector('p')!.firstChild!;
    const range = document.createRange();
    range.setStart(text, 5);
    range.setEnd(text, 8);
    const sel = window.getSelection()!;
    sel.removeAllRanges();
    sel.addRange(range);
    fireEvent.click(screen.getByRole('button', { name: 'Textmarker' }));
    expect(onChange).toHaveBeenLastCalledWith({ html: '<p>Dank <mark>sei</mark> Gott</p>', text: 'Dank sei Gott' });
  });
});
