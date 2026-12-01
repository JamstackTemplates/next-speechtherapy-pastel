import { ages } from '../content/ages';
import { business, headline } from '../content/business';
import { ClinicHours, ContactLinks, PhoneStatus, StudioAddress } from '../components/business-details';
import { LetterBackdrop, SkyBackdrop, StaveBackdrop } from '../components/decor';
import { FlashcardFan } from '../components/flashcards';
import { GoogleMap } from '../components/google-map';
import { Flock, Hero, SoundWall } from '../components/home-spread';
import { FlightPath, Vignette } from '../components/illustrations';
import { LyricStave } from '../components/lyric-stave';
import { Reveals } from '../components/reveals';
import { SiteLink } from '../components/site-link';
import { CallLink, Lead, SectionTitle, SubTitle } from '../components/typography';
import { mapDirectionsUrl } from '../lib/maps';
import { pageMetadata } from '../lib/page-metadata';
import { businessStructuredData, jsonLd } from '../lib/structured-data';
import { site } from '../lib/site';

export const metadata = pageMetadata('/', site.description || business.description);

export default function HomePage() {
  return <>
    <Hero>
      <Hero.Label>Speech therapy in Portland, Oregon</Hero.Label>
      <Hero.Heading headline={headline} />
      <Hero.Introduction>{business.introduction}</Hero.Introduction>
      <div className="hero-actions mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-6">
        <CallLink>Start with a free 15-minute call</CallLink>
        <SiteLink className="hero-referral text-link" href="/referrals/">I’m referring a client <span aria-hidden="true">→</span></SiteLink>
      </div>
      {business.hours.length > 0 && <div className="hero-status mt-4 md:mt-5"><PhoneStatus /></div>}
    </Hero>

    <div className="hero-index py-3">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-2 leading-snug">
        <ul aria-label="Explore ages" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-bold">
          {ages.map((age, index) => <li key={age.id}><SiteLink href={`/ages/#${age.id}`}>{index === 0 ? '18 months and up' : age.label}</SiteLink></li>)}
        </ul>
        <SiteLink href="/assessments/" className="text-sm font-bold text-accent-ink">A chat <span aria-hidden="true">→</span> an assessment <span aria-hidden="true">→</span> a plan</SiteLink>
      </div>
    </div>

    <section className="band band-torn bg-apricot py-9 sm:py-10 [--band:var(--apricot)]">
      <div className="wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <SectionTitle>Who we see</SectionTitle>
          <SiteLink className="text-link" href="/ages/">Explore all ages</SiteLink>
        </div>
        <FlashcardFan />
      </div>
    </section>

    <section className="decorated section-space">
      <StaveBackdrop />
      <div className="wrap">
      <SectionTitle>What happens first</SectionTitle>
      <div className="mt-12">
        <LyricStave notes={[
          { id: 'free-call', title: 'We chat', syllable: 'hel', body: 'Tell us what you’ve noticed and what you’d like help with.' },
          { id: 'assessment', title: 'We assess', syllable: 'lo', body: 'We use play, conversation or other activities to understand how you communicate.' },
          { id: 'plan', title: 'We make a plan', syllable: 'there', body: 'We agree on goals and talk through what therapy could look like.' },
        ]} />
      </div>
      <div className="mt-7 text-center"><SiteLink className="text-link" href="/assessments/">See how an assessment works</SiteLink></div>
      <div className="mt-6"><FlightPath /></div>
      </div>
    </section>

    <section className="band band-scallop decorated section-space bg-butter [--band:var(--butter)]">
      <LetterBackdrop />
      <div className="wrap">
        <SectionTitle>What we help with</SectionTitle>
        <SoundWall />
      </div>
    </section>

    <section className="decorated section-space">
      <SkyBackdrop />
      <div className="wrap">
        <SectionTitle>Meet the flock</SectionTitle>
        <Lead>Four speech-language pathologists with different areas of focus and a shared love of helping people communicate.</Lead>
        <Flock />
      </div>
    </section>

    <section className="band band-wave airmail bg-lilac py-16 sm:py-20 [--band:var(--lilac)]">
      <div className="wrap grid items-center gap-7 md:grid-cols-[1fr_.66fr]">
        <div>
          <SectionTitle>Referring a client?</SectionTitle>
          <ol className="my-6 grid gap-3">
            <li className="flex items-baseline gap-3"><span className="font-display text-3xl text-accent-ink" aria-hidden="true">1</span> Your name, role and organisation</li>
            <li className="flex items-baseline gap-3"><span className="font-display text-3xl text-accent-ink" aria-hidden="true">2</span> The family’s agreement to be contacted</li>
            <li className="flex items-baseline gap-3"><span className="font-display text-3xl text-accent-ink" aria-hidden="true">3</span> The client’s age group and main concern</li>
          </ol>
          <SiteLink className="text-link" href="/referrals/">Referral guidance and wait times</SiteLink>
        </div>
        <Vignette kind="referrals" className="justify-self-center" />
      </div>
    </section>

    <section className="wrap section-space" id="visit">
      <SectionTitle>{business.mapAddress ? 'Visit the studio' : 'Get in touch'}</SectionTitle>
      <div className={`mt-8 grid gap-9 ${business.hours.length > 0 ? 'md:grid-cols-[.8fr_1.2fr]' : ''} lg:gap-14`}>
        {business.hours.length > 0 && <div>
          <SubTitle>Clinic hours</SubTitle>
          <div className="my-4"><PhoneStatus /></div>
          <ClinicHours />
        </div>}
        <div className="grid content-start gap-4">
          <StudioAddress />
          {business.mapAddress && <>
            <GoogleMap address={business.mapAddress} title={`Map showing ${business.name}`} className="print-hide" />
            <a className="text-link w-fit print-hide" href={mapDirectionsUrl(business.mapAddress)}>Directions to Pioneer Courthouse Square</a>
          </>}
          <ContactLinks />
        </div>
      </div>
    </section>
    <Reveals />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }} />
  </>;
}
