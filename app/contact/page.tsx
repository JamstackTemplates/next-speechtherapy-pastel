import { business } from '../../content/business';
import { ClinicHours, ContactLinks, PhoneStatus } from '../../components/business-details';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { CheckItem, CheckList, SectionTitle, SubTitle } from '../../components/typography';
import { pageMetadata } from '../../lib/page-metadata';
import { site } from '../../lib/site';

export const metadata = pageMetadata('/contact/', 'Ask about speech therapy, request a free 15-minute call or enquire about a referral. Find the practice’s phone, email and clinic hours.', 'Contact');

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <PageHead kind="contact">
      <PageHead.Label>Contact</PageHead.Label>
      <PageHead.Heading>Say <em><span className="sr-only">hello</span><span aria-hidden="true">hel·lo</span></em></PageHead.Heading>
      <PageHead.Introduction>Tell us a little about who the enquiry is for and we’ll reply within two working days to arrange a free 15-minute call. Sending a message doesn’t book an appointment or place anyone on the waitlist until we confirm by email.</PageHead.Introduction>
    </PageHead>
    <div className="wrap section-space grid items-start gap-8 md:grid-cols-[1.12fr_.88fr] lg:gap-14">
      <div>
        <section aria-label="Send an enquiry" className="writing-pad min-w-0">
          <span className="binder-ring" aria-hidden="true" />
          <SectionTitle>{hosted ? 'Write to us' : 'Email us directly'}</SectionTitle>
          {hosted
            ? <div className="mt-4"><JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email} /></div>
            : <p className="mt-4">You can send your enquiry to <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a>.</p>}
        </section>
        <p className="mt-6 rounded-ui border border-[var(--rule)] bg-butter p-4">{hosted ? 'This form' : 'Email'} isn’t monitored out of hours and isn’t for urgent medical concerns. In an emergency, call 911.</p>
      </div>
      <div className="min-w-0">
        <SectionTitle>{business.phone ? 'Email and phone' : 'Email'}</SectionTitle>
        <div className="my-4"><ContactLinks /></div>
        {business.hours.length > 0 && <>
          <SubTitle>Clinic hours</SubTitle>
          <div className="my-4"><PhoneStatus /></div>
          <ClinicHours compact />
        </>}
        <section className="mt-8">
          <SectionTitle>Useful to include</SectionTitle>
          <div className="mt-4 grid gap-4">
            <div className="guidance-card rounded-ui border border-[var(--rule)] bg-mint p-5 pt-6">
              <SubTitle>Families and adults</SubTitle>
              <div className="mt-3"><CheckList>
                <CheckItem>Who it’s for and their age</CheckItem>
                <CheckItem>What you’ve noticed</CheckItem>
                <CheckItem>Days and times that suit a call</CheckItem>
                <CheckItem>Whether you’d prefer the clinic or telehealth</CheckItem>
                <CheckItem>Any language spoken at home</CheckItem>
              </CheckList></div>
            </div>
            <div className="guidance-card rounded-ui border border-[var(--rule)] bg-lilac p-5 pt-6">
              <SubTitle>Referrers</SubTitle>
              <div className="mt-3"><CheckList>
                <CheckItem>Your name, role and organisation</CheckItem>
                <CheckItem>The family’s agreement to be contacted</CheckItem>
                <CheckItem>The age group and main concern</CheckItem>
                <CheckItem>The best way to reach the family. We’ll collect contact details when we reply.</CheckItem>
              </CheckList></div>
              <p className="privacy-stamp mt-4 text-sm">Leave out client names, dates of birth, diagnoses and records. We’ll arrange how to share records once we reply.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </>;
}
