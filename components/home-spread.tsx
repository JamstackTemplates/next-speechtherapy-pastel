import type { CSSProperties, ReactNode } from 'react';
import { concerns } from '../content/assessments';
import { team } from '../content/team';
import { asset } from '../lib/paths';
import { BookEdge } from './decor';
import { Branch, ConcernArt, Feather } from './illustrations';
import { SubTitle } from './typography';

type Copy = { children: ReactNode };

const heroArt = {
  '--hero-light': `url("${asset('/hero-light.webp')}")`,
  '--hero-dark': `url("${asset('/hero-dark.webp')}")`,
} as CSSProperties;

function renderEmphasisedLine(line: string) {
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;
  if (words.length === 1) return <em>{words[0]}</em>;
  return <>{words.slice(0, -1).join(' ')} <em>{words[words.length - 1]}</em></>;
}

function HeroHeading({ headline, children }: { headline?: string; children?: ReactNode }) {
  if (headline !== undefined) {
    const trimmed = headline.trim();
    const sentences = (trimmed.match(/[^.!?]+[.!?]*/g) ?? [trimmed])
      .map(s => s.trim())
      .filter(Boolean);

    if (sentences.length >= 2) {
      return <h1 className="hero-heading">
        {sentences.slice(0, -1).join(' ')}<br /> {renderEmphasisedLine(sentences[sentences.length - 1])}
      </h1>;
    }

    const words = trimmed.split(/\s+/).filter(Boolean);
    if (words.length >= 4) {
      const splitAt = Math.floor(words.length / 2);
      return <h1 className="hero-heading">
        {words.slice(0, splitAt).join(' ')}<br /> {renderEmphasisedLine(words.slice(splitAt).join(' '))}
      </h1>;
    }

    return <h1 className="hero-heading">{renderEmphasisedLine(trimmed)}</h1>;
  }

  return <h1 className="hero-heading">{children}</h1>;
}

// The hero is a painted picture-book spread: public/hero-light.webp by day and its identical
// moonlit twin public/hero-dark.webp in dark mode. The left of each image is plain paper for the copy.
export const Hero = Object.assign(function Hero({ children }: Copy) {
  return <section className="hero">
    <div className="hero-art" style={heroArt} role="img" aria-label="Picture-book illustration: a speech therapist and a toddler share a banana flashcard on the pages of an open book while a lark sings letters that fly away as paper birds." />
    <div className="wrap hero-inner">
      <div className="hero-copy">{children}</div>
    </div>
    <BookEdge />
  </section>;
}, {
  Label: function Label({ children }: Copy) { return <p className="eyebrow mb-4 text-accent-ink">{children}</p>; },
  Heading: HeroHeading,
  Introduction: function Introduction({ children }: Copy) {
    return <p className="hero-intro mt-5 max-w-[27rem] text-lg leading-snug text-muted md:text-[1.22rem]">{children}</p>;
  },
});

export function SoundWall() {
  return <ul className="sound-board mt-8">
    {concerns.map(concern => <li key={concern.id} className="sound-tile">
      <span className="sound-word">{concern.sound}</span><ConcernArt id={concern.id} />
      <div className="col-span-full">
        <SubTitle>{concern.name}</SubTitle>
        <p className="mt-2">{concern.summary}</p>
      </div>
    </li>)}
  </ul>;
}

export function Flock() {
  return <div className="flock mt-4 pt-10">
    <Branch />
    <ul className="grid items-start gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
      {team.map(therapist => <li className="feather-tag" key={therapist.id} data-feather={therapist.feather}>
        <Feather className="mb-1 w-19" />
        <SubTitle>{therapist.name}</SubTitle>
        <p className="font-semibold">{therapist.credentials}</p>
        <p className="mt-3">{therapist.focus}</p>
        <p className="mt-2 text-sm"><span className="font-bold">Languages</span> {therapist.languages.join(', ')}</p>
        <span className="availability mt-4" data-availability={therapist.acceptingNew ? 'open' : 'waitlist'}>
          {therapist.acceptingNew ? 'Accepting new clients' : 'Waitlist'}
        </span>
      </li>)}
    </ul>
  </div>;
}
