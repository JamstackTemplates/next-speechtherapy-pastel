import { ages } from '../../content/ages';
import { AgeSpread } from '../../components/age-spread';
import { Vignette } from '../../components/illustrations';
import { PageHead } from '../../components/page-head';
import { Reveals } from '../../components/reveals';
import { CallLink, Lead, SectionTitle } from '../../components/typography';
import { pageMetadata } from '../../lib/page-metadata';

export const metadata = pageMetadata('/ages/', 'Find speech therapy for your age group, from 18 months to adulthood. See signs, session lengths, formats and current availability.', 'Ages we see');

export default function AgesPage() {
  return <>
    <PageHead kind="ages">
      <PageHead.Label>Ages we see</PageHead.Label>
      <PageHead.Heading>From first words to <em><span className="sr-only">fresh starts</span><span aria-hidden="true">fresh·starts</span></em></PageHead.Heading>
      <PageHead.Introduction>We see clients from 18 months to adulthood in our Portland studio and by telehealth across Oregon. Find the age group that fits and see how sessions work.</PageHead.Introduction>
    </PageHead>
    <div className="wrap py-6 sm:py-10">
      <nav aria-label="Jump to an age group" className="mb-5 flex flex-wrap gap-2">
        {ages.map(age => <a key={age.id} className="pill hover:bg-lilac" href={`#${age.id}`}>{age.label}</a>)}
      </nav>
      {ages.map((age, index) => <AgeSpread age={age} first={index === 0} key={age.id}>
        <AgeSpread.Signs age={age}>You might notice</AgeSpread.Signs>
        <AgeSpread.Sessions age={age}>What sessions look like</AgeSpread.Sessions>
      </AgeSpread>)}
    </div>
    <section className="band band-torn [--band:var(--lilac)] bg-lilac py-12">
      <div className="wrap grid items-center gap-5 sm:grid-cols-[1fr_.45fr]">
        <div>
          <SectionTitle>Not sure which group?</SectionTitle>
          <Lead>You don’t need a formal diagnosis to get in touch. Tell us what you’re hearing or seeing and we’ll talk through a next step together.</Lead>
          <div className="mt-5"><CallLink>Start with a free 15-minute call</CallLink></div>
        </div>
        <Vignette kind="contact" className="justify-self-center" />
      </div>
    </section>
    <div className="h-7" aria-hidden="true" />
    <Reveals />
  </>;
}
