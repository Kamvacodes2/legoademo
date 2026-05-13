import type { ReactNode } from "react";

/** Minimal `**bold**` inline segments for hero subheadlines (no HTML). */
export function splitBoldSegments(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      out.push(text.slice(last, m.index));
    }
    out.push(
      <span key={key++} className="text-white">
        {m[1]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) {
    out.push(text.slice(last));
  }
  return out;
}

export function TitleEmphasis({
  before,
  emphasis,
  after,
}: {
  before: string;
  emphasis: string;
  after: string;
}) {
  return (
    <>
      {before}
      <span className="italic gradient-text">{emphasis}</span>
      {after}
    </>
  );
}
