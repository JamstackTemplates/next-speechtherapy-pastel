// Decorative backdrops and section edges for the picture-book look. Everything here is aria-hidden
// artwork, coloured through palette tokens so light, dark and print modes follow app/tailwind.input.css.

/** Stacked page edges of an open picture book, used where the hero image meets the age strip. */
export function BookEdge() {
  return <svg className="book-edge" viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true">
    <path className="book-edge-fill" d="M0 44V20Q360 6 720 24 1080 6 1440 20V44Z" />
    <path className="book-edge-line" d="M0 20Q360 6 720 24 1080 6 1440 20" />
    <path className="book-edge-line" d="M0 27Q360 13 720 31 1080 13 1440 27" />
    <path className="book-edge-line" d="M0 34Q360 20 720 38 1080 20 1440 34" />
    <path className="book-edge-spine" d="M720 24V44" />
  </svg>;
}

const staveLines = [0, 1, 2, 3, 4].map(line => {
  const y = 18 + line * 13;
  return `M560 ${y + 70}C760 ${y - 10} 960 ${y + 60} 1140 ${y + 10}S1380 ${y - 30} 1470 ${y}`;
});

/** A sweeping five-line stave with drifting notes and feathers behind a plain section. */
export function StaveBackdrop({ className = '' }: { className?: string }) {
  return <svg className={`backdrop backdrop-stave ${className}`} viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {staveLines.map(path => <path key={path} className="backdrop-line" d={path} />)}
    <g className="backdrop-note">
      <g transform="translate(70 540) rotate(-10)"><ellipse cx="0" cy="30" rx="11" ry="8" /><path d="M10 28V-8l14 6" /></g>
      <g transform="translate(1180 70) rotate(8)"><ellipse cx="0" cy="30" rx="11" ry="8" /><ellipse cx="34" cy="24" rx="11" ry="8" /><path d="M10 28V-6l34-6v34" /></g>
      <g transform="translate(1340 520) rotate(-6)"><ellipse cx="0" cy="30" rx="11" ry="8" /><path d="M10 28V-8" /></g>
      <g transform="translate(210 590) rotate(12)"><ellipse cx="0" cy="30" rx="9" ry="7" /><path d="M8 28V-4l12 5" /></g>
    </g>
    <g className="backdrop-feather">
      <path d="M1010 330q40-40 82-38-8 44-66 52Zm0 14 70-44" transform="translate(60 220) rotate(-18 1040 320)" />
      <path d="M1260 600q34-34 70-32-7 38-56 44Zm-2 12 60-38" />
    </g>
    
  </svg>;
}

const letters: Array<[string, number, number, number, number]> = [
  // glyph, x, y, rotation, size
  ['b', 40, 120, -14, 150], ['s', 300, 380, 10, 120], ['r', 610, 90, -8, 110], ['l', 830, 400, 14, 140],
  ['m', 1060, 150, -10, 130], ['k', 1330, 360, 12, 150], ['th', 1250, 640, -6, 110], ['a', 90, 640, 9, 130],
  ['p', 520, 700, -12, 120], ['sh', 860, 690, 8, 100],
];

// Compact set for the shorter inner-page heads: kept to the right, around the vignette.
const headLetters: typeof letters = [
  ['k', 1290, 170, 12, 170], ['l', 960, 140, -14, 150], ['s', 1110, 330, 8, 130], ['b', 1400, 340, -10, 110], ['a', 760, 340, 10, 100],
];

/** Oversized, softly tilted letterforms: the sounds we practise, scattered like alphabet blocks. */
export function LetterBackdrop({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return <svg className={`backdrop backdrop-letters ${className}`} viewBox={compact ? '0 0 1440 360' : '0 0 1440 760'} preserveAspectRatio={compact ? 'xMaxYMid slice' : 'xMidYMid slice'} aria-hidden="true">
    {(compact ? headLetters : letters).map(([glyph, x, y, rotate, size]) =>
      <text key={glyph} x={x} y={y} fontSize={size} transform={`rotate(${rotate} ${x} ${y})`}>{glyph}</text>)}
  </svg>;
}

/** Puffy clouds and a dotted flight loop drifting behind the team's feather tags. */
export function SkyBackdrop({ className = '' }: { className?: string }) {
  return <svg className={`backdrop backdrop-sky ${className}`} viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path className="backdrop-cloud" d="M1090 120q14-26 44-18 10-34 46-30 30 4 38 34 26-6 38 14Z" />
    <path className="backdrop-cloud" d="M60 520q12-20 36-14 8-28 38-24 24 3 30 27 22-5 32 11Z" />
    <path className="backdrop-cloud" d="M1260 560q10-16 28-11 6-22 30-19 19 2 24 21 17-4 25 9Z" />
    <path className="backdrop-trail" d="M760 70q120-40 210 10t180-20q60-20 40 30-20 40-60 0t60-60q80-40 200 0" />
    <path className="backdrop-trail" d="M-10 380q160 40 260-10" />
  </svg>;
}
