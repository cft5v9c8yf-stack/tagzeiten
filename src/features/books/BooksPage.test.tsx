// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ToastProvider } from '../../app/Toast';
import { TagzeitenDB } from '../../data/db';
import { memoryJournal } from '../../data/journal';
import { Store } from '../../data/store';
import { StoreProvider } from '../../data/StoreContext';
import { BooksPage } from './BooksPage';
import { QuillButton, QuillProvider } from './Quill';

beforeEach(() => localStorage.clear());
afterEach(cleanup);

let n = 0;

async function renderBooks(prepare?: (s: Store) => void, at = '/buecher') {
  const store = new Store({ db: new TagzeitenDB(`books-ui-${++n}`), journal: memoryJournal(), now: () => new Date(2026, 11, 4, 7) });
  await store.load();
  prepare?.(store);
  const router = createMemoryRouter(
    [
      { path: '/buecher', element: <BooksPage /> },
      { path: '/buecher/:buch', element: <BooksPage /> },
      { path: '/bibel', element: <p>Bibel</p> },
    ],
    { initialEntries: [at] },
  );
  render(
    <ToastProvider>
      <StoreProvider store={store}>
        <QuillProvider>
          <QuillButton />
          <RouterProvider router={router} />
        </QuillProvider>
      </StoreProvider>
    </ToastProvider>,
  );
  await screen.findAllByRole('heading');
  return store;
}

describe('Bücher und Feder', () => {
  it('stands under Wort beside Bibel and Lehre', async () => {
    await renderBooks();
    const nav = screen.getByRole('navigation', { name: 'Bibel, Lehre oder Bücher' });
    expect(within(nav).getByRole('link', { name: 'Bücher' }).getAttribute('aria-current')).toBe('page');
    expect(screen.getByRole('heading', { name: 'Ich lese gerade' })).toBeTruthy();
  });

  it('lays down a new book with title and author, and opens it', async () => {
    const store = await renderBooks();
    fireEvent.click(screen.getByRole('button', { name: 'Neues Buch' }));
    fireEvent.change(screen.getByLabelText('Titel'), { target: { value: 'Nachfolge' } });
    fireEvent.change(screen.getByLabelText('Autor'), { target: { value: 'Dietrich Bonhoeffer' } });
    fireEvent.click(screen.getByRole('button', { name: 'Buch anlegen' }));
    expect(store.getProfile().books[0]).toMatchObject({ title: 'Nachfolge', author: 'Dietrich Bonhoeffer', status: 'reading' });
    expect(await screen.findByRole('heading', { name: 'Nachfolge', level: 2 })).toBeTruthy();
  });

  it('catches a thought with the quill; without a book it stands above the books, with no count', async () => {
    const store = await renderBooks((s) => s.addBook('Nachfolge'));
    fireEvent.click(screen.getByRole('button', { name: 'Gedanken festhalten' }));
    const sheet = screen.getByRole('dialog', { name: 'Festhalten' });
    const save = within(sheet).getByRole('button', { name: 'Gedanken festhalten' });
    expect((save as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(within(sheet).getByLabelText('Dein Gedanke'), { target: { value: 'Gnade kostet' } });
    fireEvent.click(save);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(store.getProfile().thoughts[0]).toMatchObject({ text: 'Gnade kostet' });
    expect(store.getProfile().thoughts[0]!.bookId).toBeUndefined();
    const loose = screen.getByRole('heading', { name: 'Gedanken' }).closest('section')!;
    expect(within(loose).getByText('Gnade kostet')).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/\d+ (Gedanken|Bücher|Notizen)/);
  });

  it('gives a loose thought to a book later', async () => {
    let book = '';
    const store = await renderBooks((s) => {
      book = s.addBook('Nachfolge');
      s.addThought({ text: 'Unterwegs' });
    });
    fireEvent.click(screen.getByRole('button', { name: /Unterwegs/ }));
    const sheet = screen.getByRole('dialog', { name: 'Gedanke' });
    fireEvent.click(within(sheet).getByRole('button', { name: 'Nachfolge' }));
    fireEvent.click(within(sheet).getByRole('button', { name: 'Gedanken festhalten' }));
    expect(store.getProfile().thoughts[0]!.bookId).toBe(book);
    expect(screen.queryByRole('heading', { name: 'Gedanken' })).toBeNull();
  });

  it('writes a thought to the book, with a sentence from it, its page and a Bible reference', async () => {
    const store = await renderBooks((s) => s.addBook('Nachfolge'));
    fireEvent.click(screen.getByRole('link', { name: 'Nachfolge' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Gedanke zu diesem Buch' }));
    const sheet = screen.getByRole('dialog', { name: 'Festhalten' });
    expect(within(sheet).getByRole('button', { name: 'Nachfolge' }).getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(within(sheet).getByRole('button', { name: '+ Zitat' }));
    fireEvent.click(within(sheet).getByRole('button', { name: '+ Bibelstelle' }));
    fireEvent.change(within(sheet).getByLabelText('Aus dem Buch, wörtlich'), { target: { value: 'Billige Gnade' } });
    fireEvent.change(within(sheet).getByLabelText('Seite'), { target: { value: '24' } });
    fireEvent.change(within(sheet).getByLabelText('Bibelstelle'), { target: { value: 'Römer 8,28' } });
    fireEvent.click(within(sheet).getByRole('button', { name: 'Gedanken festhalten' }));
    expect(screen.getByText('Billige Gnade')).toBeTruthy();
    expect(screen.getByText(/S\. 24 · Römer 8,28/)).toBeTruthy();
    expect(store.getProfile().thoughts[0]).toMatchObject({ quote: 'Billige Gnade', page: '24', verse: 'Römer 8,28' });
  });

  it('marks a book as read, and it moves to "Gelesen"', async () => {
    let book = '';
    const store = await renderBooks((s) => {
      book = s.addBook('Nachfolge');
    });
    fireEvent.click(screen.getByRole('link', { name: 'Nachfolge' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Gelesen' }));
    expect(store.getProfile().books.find((b) => b.id === book)!.status).toBe('read');
  });
});
