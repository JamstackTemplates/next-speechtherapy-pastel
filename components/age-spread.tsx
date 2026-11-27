import type { ReactNode } from 'react';
import { formatLabels, type AgeGroup } from '../content/ages';
import { AgeFlashcard, AvailabilityMark } from './flashcards';
import { FlightPath, Icon } from './illustrations';
import { CheckItem, CheckList, SectionTitle, SubTitle } from './typography';

export const AgeSpread = Object.assign(function AgeSpread({ age, children, first = false }: {
  age: AgeGroup; children: ReactNode; first?: boolean;
}) {
  return <section id={age.id} className="age-spread py-6 sm:py-9" aria-labelledby={`${age.id}-heading`}>
    {!first && <FlightPath />}
    <div className="grid items-center gap-8 py-5 md:grid-cols-2 md:gap-14 lg:gap-20">
      <div className="age-spread-art flex justify-center px-3" data-reveal><AgeFlashcard age={age} /></div>
      <div>
        <div id={`${age.id}-heading`}><SectionTitle>{age.label}</SectionTitle></div>
        <div className="mt-3"><AvailabilityMark age={age} /></div>
        {children}
        <ul aria-label="Session duration and formats" className="mt-4 flex flex-wrap gap-2">
          <li className="pill"><Icon kind="clock" />{age.sessionMinutes} minutes</li>
          {age.formats.map(format => <li className="pill" key={format}><Icon kind={format} />{formatLabels[format]}</li>)}
        </ul>
      </div>
    </div>
  </section>;
}, {
  Signs: function Signs({ age, children }: { age: AgeGroup; children: ReactNode }) {
    return <div className="mt-5">
      <SubTitle>{children}</SubTitle>
      <div className="mt-3"><CheckList>{age.signs.map(sign => <CheckItem key={sign}>{sign}</CheckItem>)}</CheckList></div>
    </div>;
  },
  Sessions: function Sessions({ age, children }: { age: AgeGroup; children: ReactNode }) {
    return <div className="mt-5"><SubTitle>{children}</SubTitle><p className="mt-2 text-muted">{age.sessions}</p></div>;
  },
});
