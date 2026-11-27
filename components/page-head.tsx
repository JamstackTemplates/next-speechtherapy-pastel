import type { ReactNode } from 'react';
import { LetterBackdrop } from './decor';
import { Vignette } from './illustrations';

type Props = {
  kind: 'ages' | 'assessments' | 'referrals' | 'contact';
  children: ReactNode;
};

export const PageHead = Object.assign(function PageHead({ kind, children }: Props) {
  return <header className="page-head decorated band band-scallop band-flat-top [--band:var(--paper-deep)] bg-surface">
    <LetterBackdrop compact />
    <div className="wrap grid items-center gap-3 py-8 sm:grid-cols-[minmax(0,1fr)_minmax(11rem,30%)] sm:gap-8 sm:py-12 lg:py-16">
      <div>{children}</div>
      <Vignette kind={kind} className="max-w-44 justify-self-end sm:max-w-none" />
    </div>
  </header>;
}, {
  Label: function Label({ children }: { children: ReactNode }) {
    return <p className="eyebrow mb-3">{children}</p>;
  },
  Heading: function Heading({ children }: { children: ReactNode }) {
    return <h1 className="max-w-[17ch] text-[clamp(2.55rem,6vw,5rem)] leading-[1.02] tracking-[-.058em] [&_em]:text-accent-ink [&_em]:not-italic">{children}</h1>;
  },
  Introduction: function Introduction({ children }: { children: ReactNode }) {
    return <p className="mt-4 max-w-[40rem] text-lg text-muted">{children}</p>;
  },
});
