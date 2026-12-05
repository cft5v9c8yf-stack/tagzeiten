import { fireEvent } from '@testing-library/react';

/** Writes into a formatted-text field the way typing does: the text as paragraphs, then an input event. */
export function typeRich(field: HTMLElement, text: string): void {
  field.innerHTML = text
    .split('\n')
    .map((l) => `<p>${l || '<br>'}</p>`)
    .join('');
  fireEvent.input(field);
}
