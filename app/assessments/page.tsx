import { journey } from '../../content/assessments';
import { Faq, PackingList, ReportTimings } from '../../components/assessment-details';
import { AssessmentSongsheet } from '../../components/assessment-songsheet';
import { LyricStave } from '../../components/lyric-stave';
import { PageHead } from '../../components/page-head';
import { Reveals } from '../../components/reveals';
import { CallLink, CheckItem, CheckList, Lead, SectionTitle, SubTitle } from '../../components/typography';
import { pageMetadata } from '../../lib/page-metadata';

export const metadata = pageMetadata('/assessments/', 'Follow a speech therapy assessment from your free call to a shared plan. Compare assessment fees, visit lengths and report turnaround.', 'Assessments');

export default function AssessmentsPage() {
  return <>
    <PageHead kind="assessments">
      <PageHead.Label>Assessments</PageHead.Label>
      <PageHead.Heading>How an <em><span className="sr-only">assessment</span><span aria-hidden="true">as·sess·ment</span></em> works</PageHead.Heading>
      <PageHead.Introduction>An assessment helps us understand what’s going well, where communication feels harder, and what support might fit your goals.</PageHead.Introduction>
    </PageHead>
    <section className="wrap pt-12 pb-14 sm:pt-16">
      <SectionTitle>From hello to a plan</SectionTitle>
      <div className="mt-12"><LyricStave notes={journey} ordered /></div>
    </section>
    <section className="band band-torn bg-lilac py-12 sm:py-16 [--band:var(--lilac)]">
      <div className="wrap">
        <SectionTitle>Assessment types and fees</SectionTitle>
        <Lead>Fees are in US dollars. Report times are listed in working days.</Lead>
        <AssessmentSongsheet assessmentLabel="Assessment" ageLabel="Age group" allAges="All ages" durationLabel="Length" feeLabel="Fee" reportLabel="Report days" />
      </div>
    </section>
    <div className="wrap section-space grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-12">
      <PackingList>
        <SectionTitle>What to bring</SectionTitle>
        <div className="mt-5"><CheckList>
          <CheckItem>Glasses or hearing aids you usually use</CheckItem>
          <CheckItem>A favourite toy, book or communication device, if helpful</CheckItem>
          <CheckItem>Examples of situations you’d like help with</CheckItem>
          <CheckItem>Any relevant reports, using the sharing instructions we send before the visit</CheckItem>
        </CheckList></div>
      </PackingList>
      <section>
        <SectionTitle>How long until I get the report?</SectionTitle>
        <Lead>We talk through initial findings on the day. Your written report follows within these times.</Lead>
        <ReportTimings />
      </section>
      <aside className="rounded-ui border border-[var(--rule)] bg-butter p-5 lg:col-span-2">
        <SubTitle>Fees and insurance</SubTitle>
        <p className="mt-2">Private pay. We provide a superbill you can submit to your insurer. We can’t promise what your plan will reimburse.</p>
      </aside>
    </div>
    <section className="wrap pb-14">
      <SectionTitle>Assessment FAQ</SectionTitle>
      <div className="mt-5 grid gap-3">
        <Faq question="Do I need a referral?">No. Families and adults can contact us directly.</Faq>
        <Faq question="Can my child be assessed by telehealth?">Some assessments can take place by video for clients in Oregon. On the first call, we’ll discuss the activities involved and whether they work well online.</Faq>
        <Faq question="Should I stay in the room?">Yes. Parents and carers stay in the room. You can help your child settle in and tell us how they communicate at home.</Faq>
        <Faq question="What if my child won’t talk on the day?">We can start with play or watching together. We’ll ask about what happens at home and discuss whether another visit would help.</Faq>
        <Faq question="Do you bill insurance directly?">We’re a private-pay practice. We can give you a superbill to submit to your insurer. Reimbursement depends on your plan.</Faq>
      </div>
      <div className="mt-7"><CallLink>Start with a free 15-minute call</CallLink></div>
    </section>
    <Reveals />
  </>;
}
