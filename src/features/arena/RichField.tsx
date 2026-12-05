import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { FlowIcon } from '../../ui/FlowIcon';
import { plainTextOf, sanitizeHtml } from '../../domain/richtext';
import {
  bodyIsEmpty,
  EMPTY_BODY,
  exec,
  formatsAt,
  NO_FORMATS,
  normalizeBlocks,
  plainAfterHeading,
  plainNewLine,
  selRange,
  setBlock,
  toggleBible,
  toggleMark,
  type Formats,
} from './richEditor';

/** The formatted text and its plain text, as the field reports them. */
export interface RichValue {
  html: string;
  text: string;
}

/**
 * The field to write in with the keyboard, with the tools of Baruch's writing page: bold, italic,
 * underlined, the gold marker, heading, lists, and the Bible reference (set in gold, as text and
 * without a link, rule 13). The tools stand above the field and keep the selection. The field is
 * not controlled: `html` is read when it opens; what is written goes out through `onChange`.
 */
export function RichField({
  html,
  label,
  placeholder,
  onChange,
}: {
  html: string;
  label: string;
  placeholder: string;
  onChange: (v: RichValue) => void;
}) {
  const body = useRef<HTMLDivElement>(null);
  const [fmt, setFmt] = useState<Formats>(NO_FORMATS);
  const [empty, setEmpty] = useState(() => !plainTextOf(html).trim());
  const labelId = useId();
  const changeRef = useRef(onChange);
  changeRef.current = onChange;

  useLayoutEffect(() => {
    const root = body.current;
    if (!root) return;
    root.innerHTML = html || EMPTY_BODY;
    try {
      document.execCommand('defaultParagraphSeparator', false, 'p');
    } catch {
      // An old browser: nothing to do.
    }
    // Read once, when the field opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const report = useCallback(() => {
    const root = body.current;
    if (!root) return;
    const clean = sanitizeHtml(root.innerHTML);
    setEmpty(bodyIsEmpty(root));
    changeRef.current({ html: clean, text: plainTextOf(clean) });
  }, []);

  const refresh = useCallback(() => {
    const root = body.current;
    if (root && root.contains(window.getSelection()?.anchorNode ?? null)) setFmt(formatsAt(root));
  }, []);
  useEffect(() => {
    document.addEventListener('selectionchange', refresh);
    return () => document.removeEventListener('selectionchange', refresh);
  }, [refresh]);

  const run = (op: (root: HTMLDivElement) => void) => {
    const root = body.current;
    if (!root) return;
    // The tools keep the selection; only without one does the field take the focus.
    if (!selRange(root)) root.focus({ preventScroll: true });
    op(root);
    normalizeBlocks(root);
    if (!root.firstElementChild) root.innerHTML = EMPTY_BODY;
    refresh();
    report();
  };
  const inList = fmt.block === 'ul' || fmt.block === 'ol';

  return (
    <div className="rich">
      <div className="rich-tools" role="toolbar" aria-label="Textstil" onPointerDown={(e) => e.preventDefault()}>
        <Tool label="Fett" on={fmt.bold} onClick={() => run(() => exec('bold'))}>
          <b className="rich-gl">F</b>
        </Tool>
        <Tool label="Kursiv" on={fmt.italic} onClick={() => run(() => exec('italic'))}>
          <i className="rich-gl">K</i>
        </Tool>
        <Tool label="Unterstrichen" on={fmt.underline} onClick={() => run(() => exec('underline'))}>
          <u className="rich-gl">U</u>
        </Tool>
        <Tool label="Textmarker" on={fmt.mark} gold onClick={() => run(toggleMark)}>
          <FlowIcon name="marker" size={20} />
        </Tool>
        <span className="rich-sep" aria-hidden="true" />
        <Tool label="Überschrift" on={fmt.block === 'h3'} onClick={() => run((r) => setBlock(r, fmt.block === 'h3' ? 'p' : 'h3'))}>
          <span className="rich-gl rich-h">Ü</span>
        </Tool>
        <Tool label="Aufzählung" on={fmt.block === 'ul'} onClick={() => run(() => exec('insertUnorderedList'))}>
          <FlowIcon name="list" size={20} />
        </Tool>
        <Tool label="Nummern" on={fmt.block === 'ol'} onClick={() => run(() => exec('insertOrderedList'))}>
          <FlowIcon name="numbered" size={20} />
        </Tool>
        <Tool label="Einrücken" disabled={!inList} onClick={() => run(() => exec('indent'))}>
          <FlowIcon name="indent" size={20} />
        </Tool>
        <Tool label="Ausrücken" disabled={!inList} onClick={() => run(() => exec('outdent'))}>
          <FlowIcon name="outdent" size={20} />
        </Tool>
        <span className="rich-sep" aria-hidden="true" />
        <Tool label="Bibelstelle" on={fmt.bib} gold onClick={() => run(toggleBible)}>
          <FlowIcon name="cross" size={20} />
        </Tool>
      </div>
      <span id={labelId} className="visually-hidden">
        {label}
      </span>
      <div
        ref={body}
        className={empty ? 'rich-body is-empty' : 'rich-body'}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-labelledby={labelId}
        data-placeholder={placeholder}
        onInput={(e) => {
          const root = body.current;
          if (root) {
            if ((e.nativeEvent as InputEvent).inputType === 'insertParagraph') plainNewLine(root);
            normalizeBlocks(root);
          }
          refresh();
          report();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey && body.current && plainAfterHeading(body.current)) {
            e.preventDefault();
            refresh();
            report();
          }
        }}
        onPaste={(e) => {
          // Only the text: no colours, fonts or links from elsewhere.
          e.preventDefault();
          exec('insertText', e.clipboardData.getData('text/plain'));
        }}
      />
    </div>
  );
}

function Tool({
  label,
  on,
  gold,
  disabled,
  onClick,
  children,
}: {
  label: string;
  on?: boolean;
  gold?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`rich-tool${on ? ' on' : ''}${gold ? ' gold' : ''}`}
      aria-label={label}
      aria-pressed={on === undefined ? undefined : on}
      title={label}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

