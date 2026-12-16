// Plain-text fields (answer, FAQ answers) sometimes contain Markdown links like
// [text](/path/). These helpers render them as real links on the page and strip
// them to plain text for structured data. Everything else is HTML-escaped.
const LINK = /\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)\s]*)\)/g;

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inlineLinks(text: string): string {
  let out = '';
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    out += esc(text.slice(last, m.index));
    const href = m[2];
    const ext = /^https?:/.test(href);
    out += `<a href="${esc(href)}"${ext ? ' rel="noopener"' : ''}>${esc(m[1])}</a>`;
    last = (m.index ?? 0) + m[0].length;
  }
  return out + esc(text.slice(last));
}

export function stripLinks(text: string): string {
  return text.replace(LINK, '$1');
}

// For fields that are already rendered as HTML (item `detail:`): turn Markdown
// links into <a> tags without escaping the rest.
export function htmlWithLinks(html: string): string {
  return html.replace(LINK, (_m, t: string, href: string) =>
    `<a href="${esc(href)}"${/^https?:/.test(href) ? ' rel="noopener"' : ''}>${t}</a>`);
}
