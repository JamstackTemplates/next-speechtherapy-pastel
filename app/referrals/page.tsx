import { ContactLinks } from '../../components/business-details';
import { WaitTimeCards } from '../../components/flashcards';
import { FlightPath, Vignette } from '../../components/illustrations';
import { PageHead } from '../../components/page-head';
import { Reveals } from '../../components/reveals';
import { SiteLink } from '../../components/site-link';
import { CheckItem, CheckList, Lead, SectionTitle, SubTitle } from '../../components/typography';
import { pageMetadata } from '../../lib/page-metadata';

export const metadata = pageMetadata('/referrals/', 'See what to include in a speech therapy referral, how we contact families and current wait times for each age group.', 'Referrals');

export default function ReferralsPage() {
  return <>
    <PageHead kind="referrals">
      <PageHead.Label>Referrals</PageHead.Label>
      <PageHead.Heading>For <em><span className="sr-only">referrers</span><span aria-hidden="true">re·fer·rers</span></em></PageHead.Heading>
      <PageHead.Introduction>Share a brief enquiry about the client’s communication needs. We’ll follow up with the family and arrange a way to exchange records if needed.</PageHead.Introduction>
    </PageHead>

    <section className="wrap pt-12 pb-10 sm:pt-16">
      <SectionTitle>Who can refer?</SectionTitle>
      <p className="mt-4 max-w-4xl text-xl leading-relaxed">Anyone can refer, including <mark className="rounded bg-apricot px-1 text-ink">families themselves</mark>, <mark className="rounded bg-lilac px-1 text-ink">paediatricians and GPs</mark>, <mark className="rounded bg-mint px-1 text-ink">teachers and school SLPs</mark>, and <mark className="rounded bg-butter px-1 text-ink">early-intervention coordinators</mark>.</p>
    </section>

    <div className="wrap grid items-start gap-6 pb-12 md:grid-cols-[1.25fr_.75fr]">
      <section className="envelope-panel">
        <div className="letter p-4 sm:p-6">
          <SectionTitle>What to include in your first message</SectionTitle>
          <div className="mt-5"><CheckList>
            <CheckItem>Your name, role and organisation</CheckItem>
            <CheckItem>Whether the family has agreed to be contacted</CheckItem>
            <CheckItem>The client’s age group and main concern</CheckItem>
            <CheckItem>The best way to reach the family. We’ll arrange how to collect contact details when we reply.</CheckItem>
          </CheckList></div>
        </div>
      </section>
      <aside className="privacy-stamp md:mt-8">
        <SubTitle>Please don’t send records through the website</SubTitle>
        <p className="mt-3">Leave out client names, dates of birth, diagnoses, records and other identifying details. We’ll arrange how to share records once we reply.</p>
      </aside>
    </div>

    <section className="band band-scallop bg-surface py-12 [--band:var(--paper-deep)]">
      <div className="wrap">
        <SectionTitle>What happens next</SectionTitle>
        <FlightPath />
        <ol className="grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li><SubTitle><span className="text-accent-ink">1.</span> We read your enquiry</SubTitle><p className="mt-2 text-muted">We review the age group and communication concern you shared.</p></li>
          <li><SubTitle><span className="text-accent-ink">2.</span> We contact the family</SubTitle><p className="mt-2 text-muted">Once we have their permission and contact details, we offer a free call.</p></li>
          <li><SubTitle><span className="text-accent-ink">3.</span> We discuss options</SubTitle><p className="mt-2 text-muted">We talk with the family about an assessment, current availability and next steps.</p></li>
          <li><SubTitle><span className="text-accent-ink">4.</span> We share a summary</SubTitle><p className="mt-2 text-muted">With the family’s consent, we send a summary back to the referrer.</p></li>
        </ol>
      </div>
    </section>

    <section className="wrap section-space">
      <SectionTitle>Current wait times</SectionTitle>
      <Lead>Wait times are estimates. We’ll discuss availability with the family when we speak.</Lead>
      <div className="mt-6"><WaitTimeCards /></div>
    </section>
    <section className="wrap grid items-center gap-5 pb-14 sm:grid-cols-[1fr_.45fr]">
      <div>
        <SectionTitle>Contact the practice</SectionTitle>
        <div className="my-5"><ContactLinks /></div>
        <SiteLink className="button" href="/contact/">Make a referral enquiry</SiteLink>
      </div>
      <Vignette kind="referrals" className="justify-self-center" />
    </section>
    <Reveals />
  </>;
}
