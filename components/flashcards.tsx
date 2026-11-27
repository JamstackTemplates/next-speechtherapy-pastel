import { ages, availabilityLabel, type AgeGroup } from '../content/ages';
import { CardArt } from './illustrations';
import { SiteLink } from './site-link';

export function AvailabilityMark({ age }: { age: AgeGroup }) {
  return <span className="availability" data-availability={age.availability}>{availabilityLabel(age)}</span>;
}

function FlashcardContents({ age }: { age: AgeGroup }) {
  return <>
    <CardArt id={age.id} />
    <span className="flashcard-word">{age.cardWord}</span>
  </>;
}

export function AgeFlashcard({ age }: { age: AgeGroup }) {
  return <div className="flashcard" data-age={age.id}>
    <FlashcardContents age={age} />
    <span className="text-lg font-bold">{age.label}</span>
    <span className="text-muted">{age.rangeLabel}</span>
  </div>;
}

export function FlashcardFan() {
  return <div className="fan" data-reveal>
    <span className="binder-ring" aria-hidden="true" />
    <ul className="fan-list" aria-label="Age groups">
      {ages.map(age => <li key={age.id}>
        <SiteLink href={`/ages/#${age.id}`} className="flashcard" data-age={age.id}>
          <FlashcardContents age={age} />
          <strong className="text-lg leading-tight">{age.label}</strong>
          <span className="mb-1 text-sm text-muted">{age.rangeLabel}</span>
          <AvailabilityMark age={age} />
        </SiteLink>
      </li>)}
    </ul>
  </div>;
}

export function WaitTimeCards() {
  return <ul className="wait-time-list grid gap-3 sm:grid-cols-3 lg:grid-cols-5" data-reveal>
    {ages.map(age => <li key={age.id} className="flashcard min-h-28" data-age={age.id}>
      <strong>{age.label}</strong><AvailabilityMark age={age} />
    </li>)}
  </ul>;
}
