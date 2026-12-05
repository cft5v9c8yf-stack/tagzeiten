import { createContext, forwardRef, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useToast } from '../../app/Toast';
import { useProfile, useStore } from '../../data/hooks';
import { shelf, type Thought } from '../../domain/books';
import { ConfirmRow, ConfirmTrigger } from '../../ui/ConfirmRow';
import { FlowIcon } from '../../ui/FlowIcon';
import { ICON_SIZE } from '../../ui/iconBase';

/** What the quill opens on: a new thought (perhaps to a book), or one already kept. */
export type QuillTarget = { bookId?: string; thoughtId?: string };

const QuillContext = createContext<(target?: QuillTarget) => void>(() => {});

/** Opens the quill from anywhere: the head of every page, a book, a thought. */
export const useQuill = () => useContext(QuillContext);

/** Holds the sheet of the quill above all pages; only one is open at a time. */
export function QuillProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<QuillTarget | null>(null);
  const open = useCallback((t: QuillTarget = {}) => setTarget(t), []);
  return (
    <QuillContext.Provider value={open}>
      {children}
      {target && <QuillSheet key={target.thoughtId ?? target.bookId ?? 'new'} target={target} onClose={() => setTarget(null)} />}
    </QuillContext.Provider>
  );
}

/** The quill in the head of the page, beside the search. */
export function QuillButton() {
  const open = useQuill();
  return (
    <button type="button" className="search-link quill-link" aria-label="Gedanken festhalten" title="Gedanken festhalten" onClick={() => open()}>
      <QuillIcon size={ICON_SIZE.l} />
    </button>
  );
}

/** A quill, drawn in the line of the Henoch icons. */
export function QuillIcon({ size }: { size: number }) {
  return (
    <svg
      className="flow-icon is-plain"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 4C12.5 4.5 8 9.5 7.5 16.5l2 .5C16 16 19.5 11 20 4Z" />
      <path d="M20 4 9.5 14.5M5 20l2.5-3.5" />
    </svg>
  );
}

/** A text field that grows with what is written. */
const Grow = forwardRef<
  HTMLTextAreaElement,
  Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'> & { value: string; onValue: (v: string) => void }
>(function Grow({ value, onValue, ...rest }, outer) {
  const inner = useRef<HTMLTextAreaElement | null>(null);
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);
  return (
    <textarea
      {...rest}
      ref={(el) => {
        inner.current = el;
        if (typeof outer === 'function') outer(el);
        else if (outer) outer.current = el;
      }}
      value={value}
      onChange={(e) => onValue(e.target.value)}
    />
  );
});

/**
 * Keeps the sheet in the part of the screen that is seen. On the iPhone the
 * keyboard lies over the page without making it shorter; a sheet at the
 * bottom edge would vanish behind it. So the backdrop follows the visible
 * viewport, and the sheet stands right above the keyboard.
 */
function useVisibleViewport(ref: React.RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const vv = window.visualViewport;
    const el = ref.current;
    if (!vv || !el) return;
    const fit = () => {
      el.style.top = `${vv.offsetTop}px`;
      el.style.height = `${vv.height}px`;
      el.style.bottom = 'auto';
      el.classList.toggle('is-short', vv.height < window.innerHeight - 80);
    };
    fit();
    vv.addEventListener('resize', fit);
    vv.addEventListener('scroll', fit);
    return () => {
      vv.removeEventListener('resize', fit);
      vv.removeEventListener('scroll', fit);
    };
  }, [ref]);
}

/**
 * "Festhalten": one field for the thought, and, only if wanted, the book it
 * belongs to, a sentence from it with the page, and a Bible reference. Kept
 * with the gold check; nothing is kept while the field is empty.
 */
function QuillSheet({ target, onClose }: { target: QuillTarget; onClose: () => void }) {
  const store = useStore();
  const profile = useProfile();
  const toast = useToast();
  const id = useId();
  const kept = target.thoughtId ? profile.thoughts.find((t) => t.id === target.thoughtId) : undefined;
  const [text, setText] = useState(kept?.text ?? '');
  const [bookId, setBookId] = useState<string | undefined>(kept ? kept.bookId : target.bookId);
  const [quote, setQuote] = useState(kept?.quote ?? '');
  const [page, setPage] = useState(kept?.page ?? '');
  const [verse, setVerse] = useState(kept?.verse ?? '');
  const [showQuote, setShowQuote] = useState(!!(kept?.quote || kept?.page));
  const [showVerse, setShowVerse] = useState(!!kept?.verse);
  const [asking, setAsking] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  useVisibleViewport(backdrop);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Books being read to choose from; the book of this thought stays among them, even when read.
  const { reading } = shelf(profile.books);
  const current = bookId ? profile.books.find((b) => b.id === bookId) : undefined;
  const choices = current && !reading.includes(current) ? [current, ...reading] : reading;
  const empty = !text.trim() && !quote.trim();

  // A dialog: the field takes the focus, Escape closes, the page behind does not scroll.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    field.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
      previous?.focus();
    };
  }, []);

  const save = () => {
    if (empty) return;
    const fields: Pick<Thought, 'text' | 'bookId' | 'quote' | 'page' | 'verse'> = {
      text,
      bookId,
      quote: quote.trim() ? quote : undefined,
      page: bookId && page.trim() ? page.trim() : undefined,
      verse: verse.trim() ? verse.trim() : undefined,
    };
    if (kept) {
      store.updateThought(
        kept.id,
        (t) => {
          const next: Thought = { ...t, ...fields };
          for (const k of ['bookId', 'quote', 'page', 'verse'] as const) if (next[k] === undefined) delete next[k];
          return next;
        },
        { immediate: true },
      );
    } else {
      store.addThought(fields);
    }
    toast(current ? `Festgehalten bei „${current.title}“` : 'Festgehalten unter Wort → Bücher');
    onClose();
  };

  return (
    <div ref={backdrop} className="chooser-backdrop quill-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="chooser quill" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`}>
        <div className="chooser-head">
          <button type="button" className="chooser-year quill-close" aria-label="Schließen, ohne festzuhalten" onClick={onClose}>
            <FlowIcon name="close" size={ICON_SIZE.m} plain />
          </button>
          <div className="chooser-title">
            <h2 id={`${id}-title`}>{kept ? 'Gedanke' : 'Festhalten'}</h2>
          </div>
          <button type="button" className="chooser-year quill-save" aria-label="Gedanken festhalten" disabled={empty} onClick={save}>
            <FlowIcon name="check" size={ICON_SIZE.m} />
          </button>
        </div>
        <div className="chooser-list quill-body">
          <label htmlFor={`${id}-text`} className="visually-hidden">
            Dein Gedanke
          </label>
          <Grow id={`${id}-text`} ref={field} className="quill-text" placeholder="Was dir durch den Kopf geht …" value={text} onValue={setText} />
          {showQuote && (
            <div className="quill-quote">
              <div className="field">
                <label htmlFor={`${id}-quote`}>Aus dem Buch, wörtlich</label>
                <Grow id={`${id}-quote`} value={quote} onValue={setQuote} />
              </div>
              {bookId && (
                <div className="field quill-page">
                  <label htmlFor={`${id}-page`}>Seite</label>
                  <input id={`${id}-page`} type="text" inputMode="numeric" value={page} onChange={(e) => setPage(e.target.value)} />
                </div>
              )}
            </div>
          )}
          {showVerse && (
            <div className="field">
              <label htmlFor={`${id}-verse`}>Bibelstelle</label>
              <input id={`${id}-verse`} type="text" placeholder="z. B. Römer 8,28" value={verse} onChange={(e) => setVerse(e.target.value)} />
            </div>
          )}
          {choices.length > 0 && (
            <div className="quill-books" role="group" aria-label="Zu einem Buch">
              {choices.map((b) => (
                <button key={b.id} type="button" className="quill-chip" aria-pressed={b.id === bookId} onClick={() => setBookId(b.id === bookId ? undefined : b.id)}>
                  {b.title}
                </button>
              ))}
            </div>
          )}
          {(!showQuote || !showVerse) && (
            <div className="quill-more">
              {!showQuote && (
                <button type="button" className="quill-add" onClick={() => setShowQuote(true)}>
                  + Zitat
                </button>
              )}
              {!showVerse && (
                <button type="button" className="quill-add" onClick={() => setShowVerse(true)}>
                  + Bibelstelle
                </button>
              )}
            </div>
          )}
          {kept && (
            <div className="quill-delete">
              {asking ? (
                <ConfirmRow
                  label="Gedanken löschen?"
                  confirmLabel="Ja, löschen"
                  onConfirm={() => {
                    store.deleteThought(kept.id);
                    onClose();
                  }}
                  onCancel={() => setAsking(false)}
                />
              ) : (
                <ConfirmTrigger onClick={() => setAsking(true)}>Gedanken löschen …</ConfirmTrigger>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
