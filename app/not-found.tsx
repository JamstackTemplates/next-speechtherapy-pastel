import type { Metadata } from 'next';
import { business } from '../content/business';
import { StaveLines, Vignette } from '../components/illustrations';
import { SiteLink } from '../components/site-link';

export const metadata: Metadata = {
  title: 'That note flew off the page',
  description: `Find your way back to ${business.name}.`,
  robots: { index: false },
};

export default function NotFound() {
  return <section className="bg-surface py-12 text-center sm:py-20">
    <div className="wrap">
      <Vignette kind="missing" className="mx-auto max-w-[29rem]" />
      <h1 className="mx-auto mt-5 max-w-[18ch] text-[clamp(2.65rem,7vw,5.4rem)] tracking-[-.055em]">That note flew off the page.</h1>
      <div className="stave mx-auto mt-9 max-w-2xl py-6">
        <StaveLines />
        <ul className="flex flex-wrap justify-center gap-3 sm:gap-7">
          <li><SiteLink href="/" className="note-head">Home</SiteLink></li>
          <li><SiteLink href="/ages/" className="note-head">Ages we see</SiteLink></li>
          <li><SiteLink href="/contact/" className="note-head">Contact</SiteLink></li>
        </ul>
      </div>
    </div>
  </section>;
}
