import { useId, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useProfile, useStore } from '../../data/hooks';
import { shelf, thoughtMeta, thoughtsOf, type Book, type BookStatus, type Thought } from '../../domain/books';
import { BackLink } from '../../ui/BackLink';
import { EntryMenu } from '../../ui/EntryMenu';
import { WordSwitch } from '../../ui/WordSwitch';
import { useQuill } from './Quill';

/** A thought as a quiet card: the sentence from the book set off, then one's own words, then when and where. */
function ThoughtCard({ thought: t }: { thought: Thought }) {
  const open = useQuill();
  return (
    <li>
      <button type="button" className="thought-card" onClick={() => open({ thoughtId: t.id })}>
        {t.quote?.trim() && <span className="thought-quote">{t.quote.trim()}</span>}
        {t.text.trim() && <span className="thought-text">{t.text.trim()}</span>}
        <span className="thought-meta">{thoughtMeta(t)}</span>
      </button>
    </li>
  );
}

function BookCard({ book: b }: { book: Book }) {
  return (
    <li>
      <Link className="arena-card book-card" to={`/buecher/${b.id}`}>
        <span className="arena-card-title">{b.title}</span>
        {b.author && <span className="arena-card-date">{b.author}</span>}
      </Link>
    </li>
  );
}

/** Title and author of a book; "Buch anlegen" or "Änderung sichern". */
function BookForm({ book, onDone }: { book?: Book; onDone: (id?: string) => void }) {
  const store = useStore();
  const id = useId();
  const [title, setTitle] = useState(book?.title ?? '');
  const [author, setAuthor] = useState(book?.author ?? '');
  const submit = () => {
    if (!title.trim()) return;
    if (book) {
      store.updateBook(
        book.id,
        (b) => {
          const next: Book = { ...b, title: title.trim(), author: author.trim() };
          if (!next.author) delete next.author;
          return next;
        },
        { immediate: true },
      );
      onDone(book.id);
    } else onDone(store.addBook(title, author));
  };
  return (
    <form
      className="book-form"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="field">
        <label htmlFor={`${id}-title`}>Titel</label>
        <input id={`${id}-title`} type="text" autoFocus value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor={`${id}-author`}>Autor</label>
        <input id={`${id}-author`} type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
      </div>
      <div className="book-form-actions">
        <button type="submit" className="btn primary" disabled={!title.trim()}>
          {book ? 'Änderung sichern' : 'Buch anlegen'}
        </button>
        <button type="button" className="btn quiet" onClick={() => onDone()}>
          Abbrechen
        </button>
      </div>
    </form>
  );
}

/** Wort → Bücher: the thoughts caught on the way above, then the books being read, then those read. */
function Shelf() {
  const profile = useProfile();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const loose = thoughtsOf(profile.thoughts, undefined);
  const { reading, read } = shelf(profile.books);
  const empty = profile.books.length === 0 && loose.length === 0;
  return (
    <>
      {empty && !adding && <p className="books-note">Halte fest, was dir beim Lesen wichtig wird. Die Feder oben nimmt einen Gedanken auch unterwegs auf.</p>}
      {loose.length > 0 && (
        <section className="books-group" aria-labelledby="books-loose">
          <h3 id="books-loose">Gedanken</h3>
          <ul className="thought-list">
            {loose.map((t) => (
              <ThoughtCard key={t.id} thought={t} />
            ))}
          </ul>
        </section>
      )}
      <section className="books-group" aria-labelledby="books-reading">
        <h3 id="books-reading">Ich lese gerade</h3>
        {reading.length > 0 && (
          <ul className="arena-list">
            {reading.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </ul>
        )}
        {adding ? (
          <BookForm
            onDone={(id) => {
              setAdding(false);
              if (id) navigate(`/buecher/${id}`);
            }}
          />
        ) : (
          <button type="button" className="btn books-add" onClick={() => setAdding(true)}>
            Neues Buch
          </button>
        )}
      </section>
      {read.length > 0 && (
        <section className="books-group" aria-labelledby="books-read">
          <h3 id="books-read">Gelesen</h3>
          <ul className="arena-list">
            {read.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

const STATUS: { key: BookStatus; label: string }[] = [
  { key: 'reading', label: 'Ich lese gerade' },
  { key: 'read', label: 'Gelesen' },
];

/** One book: its thoughts, newest first, and the way to write one more. */
function OneBook({ book }: { book: Book }) {
  const store = useStore();
  const profile = useProfile();
  const navigate = useNavigate();
  const open = useQuill();
  const [editing, setEditing] = useState(false);
  const thoughts = thoughtsOf(profile.thoughts, book.id);
  return (
    <article className="book">
      <BackLink to="/buecher">Bücher</BackLink>
      {editing ? (
        <BookForm book={book} onDone={() => setEditing(false)} />
      ) : (
        <div className="list-head book-head">
          <div>
            <h2 className="book-title">{book.title}</h2>
            {book.author && <p className="book-author">{book.author}</p>}
          </div>
          <EntryMenu
            label="Buch"
            items={[
              { label: 'Titel und Autor ändern', onSelect: () => setEditing(true) },
              {
                label: 'Buch löschen',
                confirm: thoughts.length ? 'Ja, Buch und Gedanken löschen' : 'Ja, Buch löschen',
                onSelect: () => {
                  store.deleteBook(book.id);
                  navigate('/buecher', { replace: true });
                },
              },
            ]}
          />
        </div>
      )}
      <div className="seg book-status" role="group" aria-label="Stand">
        {STATUS.map((s) => (
          <button key={s.key} type="button" aria-pressed={book.status === s.key} onClick={() => store.setBookStatus(book.id, s.key)}>
            {s.label}
          </button>
        ))}
      </div>
      <button type="button" className="btn primary books-add" onClick={() => open({ bookId: book.id })}>
        Gedanke zu diesem Buch
      </button>
      {thoughts.length > 0 && (
        <section className="books-group" aria-labelledby="book-thoughts">
          <h3 id="book-thoughts">Gedanken</h3>
          <ul className="thought-list">
            {thoughts.map((t) => (
              <ThoughtCard key={t.id} thought={t} />
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

/** Under the tab "Wort", beside Bibel and Lehre: the books one reads and what stays from them. */
export function BooksPage() {
  const { buch } = useParams();
  const profile = useProfile();
  const book = buch ? profile.books.find((b) => b.id === buch) : undefined;
  return (
    <div className="books-page">
      {!buch && <WordSwitch current="books" />}
      {buch && !book ? (
        <>
          <BackLink to="/buecher">Bücher</BackLink>
          <p className="books-note">Dieses Buch gibt es nicht mehr.</p>
        </>
      ) : book ? (
        <OneBook book={book} />
      ) : (
        <Shelf />
      )}
    </div>
  );
}
