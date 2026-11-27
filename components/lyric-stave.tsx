'use client';

import { useState, type CSSProperties } from 'react';
import { Lark, StaveLines } from './illustrations';

export type StaveNote = {
  id: string;
  title: string;
  syllable: string;
  body: string;
  step?: number;
};

function position(index: number, length: number) {
  return `${100 * (index + .5) / length}%`;
}

export function LyricStave({ notes, ordered = false }: { notes: readonly StaveNote[]; ordered?: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const active = hovered ?? focused;
  const rows = notes.length > 3 ? [notes.slice(0, 3), notes.slice(3)] : [notes];
  const List = ordered ? 'ol' : 'ul';

  return <div className="stave stave-spread pt-1" data-reveal>
    <StaveLines className="hidden md:block" />
    <div className="stave-bird-desktop hidden md:block" data-hopping={active !== null} style={{
      '--bird-left': position(active ?? 0, notes.length), '--bird-rest': position(0, notes.length),
    } as CSSProperties}><Lark className="stave-lark" pose={active === null ? 'perched' : 'hopping'} /><Lark className="stave-lark stave-lark-rest" /></div>
    {rows.map((row, rowIndex) => {
      const offset = rowIndex * 3;
      const activeInRow = active !== null && active >= offset && active < offset + row.length;
      const bird = activeInRow ? active - offset : 0;
      return <div key={row[0].id} className="stave-group" data-hopping={activeInRow}>
        <StaveLines className="md:hidden" />
        <div className="md:hidden" style={{
          '--bird-left': position(bird, row.length), '--bird-rest': position(0, row.length),
        } as CSSProperties}><Lark className="stave-lark" pose={activeInRow ? 'hopping' : 'perched'} /><Lark className="stave-lark stave-lark-rest" /></div>
        <List className="stave-list" start={ordered ? offset + 1 : undefined}>
          {row.map((note, index) => <li className="stave-note px-1.5 pt-8 md:px-3" key={note.id}>
            <span className="note-head" tabIndex={0} aria-label={note.syllable}
              onMouseEnter={() => setHovered(offset + index)} onMouseLeave={() => setHovered(null)}
              onFocus={() => setFocused(offset + index)} onBlur={() => setFocused(null)}>
              {note.syllable}
            </span>
            <h3 className="mt-4 text-[clamp(1rem,2.2vw,1.4rem)] tracking-tight">
              {note.step && <span className="mr-1.5 text-accent-ink">{note.step}.</span>}{note.title}
            </h3>
            <p className="mx-auto mt-2 max-w-56 text-[.94rem] leading-snug text-muted">{note.body}</p>
          </li>)}
        </List>
      </div>;
    })}
  </div>;
}
