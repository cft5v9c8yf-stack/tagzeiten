/**
 * The text of a journal entry as formatted text (Gebetskammer, Wüstenzeit, Eisenschmiede): the few
 * elements the writing field makes, kept as HTML next to the plain text. The plain text stays
 * the entry's `text` (list, search, export, print); the HTML only carries the formatting.
 */

const BLOCK_TAGS = new Set(['P', 'H3', 'UL', 'OL']);
const ALLOWED = new Set(['P', 'BR', 'H3', 'B', 'STRONG', 'I', 'EM', 'U', 'MARK', 'UL', 'OL', 'LI', 'SPAN', 'DIV']);

/** Upper bound for what is kept from a backup. */
export const MAX_HTML = 400_000;

/**
 * Keeps only the elements the field makes, without any attribute except the class of a Bible
 * reference. Everything else is unwrapped to its text; DIV (what browsers make for a new line)
 * becomes P. Run on whatever comes from storage or a backup before it enters the field.
 */
export function sanitizeHtml(html: string): string {
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html');
  const clean = (node: Node): Node[] => {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = (node.textContent ?? '').replace(/​/g, '');
      return t ? [doc.createTextNode(t)] : [];
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return [];
    const el = node as Element;
    const kids = Array.from(el.childNodes).flatMap(clean);
    let tag = el.tagName;
    if (!ALLOWED.has(tag)) return kids;
    if (tag === 'SPAN' && !el.classList.contains('bib')) return kids;
    if (tag === 'DIV') tag = 'P';
    if (tag === 'STRONG') tag = 'B';
    if (tag === 'EM') tag = 'I';
    const out = doc.createElement(tag);
    if (tag === 'SPAN') out.className = 'bib';
    // A paragraph that holds a list (browsers make that) is opened up.
    if ((tag === 'P' || tag === 'H3') && kids.some((k) => k instanceof Element && BLOCK_TAGS.has(k.tagName))) {
      const parts: Node[] = [];
      let run: Element | null = null;
      for (const k of kids) {
        if (k instanceof Element && BLOCK_TAGS.has(k.tagName)) {
          run = null;
          parts.push(k);
        } else {
          if (!run) parts.push((run = doc.createElement(tag)));
          run.appendChild(k);
        }
      }
      return parts.filter((n) => n.textContent?.trim() || (n as Element).querySelector?.('br'));
    }
    kids.forEach((k) => out.appendChild(k));
    if (tag !== 'BR' && !out.textContent?.trim() && !out.querySelector('br')) return [];
    return [out];
  };
  const wrap = doc.createElement('div');
  Array.from(doc.body.childNodes).flatMap(clean).forEach((n) => wrap.appendChild(n));
  return wrap.innerHTML;
}

/** Plain text of the formatted text, one block per line. */
export function plainTextOf(html: string): string {
  const root = document.createElement('div');
  root.innerHTML = html;
  const lines: string[] = [];
  const walk = (el: Element) => {
    for (const c of Array.from(el.children)) {
      if (['P', 'H3'].includes(c.tagName)) lines.push(c.textContent?.replace(/​/g, '').trim() ?? '');
      else if (c.tagName === 'LI') {
        // The own line of a list item; a nested list follows on its own lines.
        const own = Array.from(c.childNodes)
          .filter((n) => !(n instanceof Element && ['UL', 'OL'].includes(n.tagName)))
          .map((n) => n.textContent ?? '')
          .join('')
          .replace(/​/g, '')
          .trim();
        lines.push(own);
        walk(c);
      } else if (c.children.length) walk(c);
      else lines.push(c.textContent?.replace(/​/g, '').trim() ?? '');
    }
  };
  walk(root);
  if (!root.children.length) lines.push(root.textContent?.trim() ?? '');
  return lines.filter(Boolean).join('\n');
}

const escapeHtml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** What an entry written as plain text looks like in the field: one paragraph per line, blank lines kept. */
export function textToHtml(text: string): string {
  if (!text) return '';
  return text
    .split('\n')
    .map((l) => (l.trim() ? `<p>${escapeHtml(l)}</p>` : '<p><br></p>'))
    .join('');
}

/**
 * The formatted text of an entry, or its plain text made into paragraphs. The formatting counts only
 * while it still says what `text` says: where another part of the app changed the text, the text wins.
 */
export function entryHtml(e: { text: string; html?: string }): string {
  if (e.html) {
    const clean = sanitizeHtml(e.html);
    if (plainTextOf(clean) === e.text) return clean;
  }
  return textToHtml(e.text);
}
