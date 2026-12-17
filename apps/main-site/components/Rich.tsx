const TODO = /\{\{TODO:\s*([^}]+)\}\}/g;

/**
 * Renders a content string, turning every `{{TODO: …}}` marker into a
 * visible, dashed TODO chip so unfinished content can't slip by unnoticed.
 */
export function Rich({ text }: { text: string }) {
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
  return text.replace(TODO, (_, what: string) => `[TODO: ${what.trim()}]`);
}
