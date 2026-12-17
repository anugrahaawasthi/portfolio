const TODO = /\{\{TODO:\s*([^}]+)\}\}/g;
/** The marker plus the space before it, so sentences still read cleanly without it. */
const TODO_WITH_SPACE = /\s*\{\{TODO:\s*[^}]+\}\}/g;
/** Chips show only in `next dev`; production builds drop the markers entirely. */
const SHOW_TODOS = process.env.NODE_ENV !== "production";

/**
 * Renders a content string, turning every `{{TODO: …}}` marker into a
 * visible, dashed TODO chip so unfinished content can't slip by unnoticed.
 * In production builds the markers are removed instead, so visitors never see them.
 */
export function Rich({ text }: { text: string }) {
  if (!SHOW_TODOS) return <>{text.replace(TODO_WITH_SPACE, "")}</>;
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TODO)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push(
      <span key={at} className="todo" title="Still to fill in">
        TODO: {m[1].trim()}
      </span>
    );
    last = at + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Plain-text version (for <title>, meta descriptions and aria labels). */
export function plain(text: string) {
  if (!SHOW_TODOS) return text.replace(TODO_WITH_SPACE, "");
  return text.replace(TODO, (_, what: string) => `[TODO: ${what.trim()}]`);
}
