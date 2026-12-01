import { business } from '../content/business';
import { ClinicHours, ContactLinks, StudioAddress } from './business-details';
import { Icon, Lark } from './illustrations';
import { SiteNav } from './site-nav';
import { Wordmark } from './wordmark';

export function SiteFooter() {
  return <footer className="site-footer band band-torn [--band:var(--lilac)] bg-lilac py-10 sm:py-12">
    <div className="wrap">
      <div className="footer-pattern mb-7" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => index % 2 === 0 ? <Lark key={index} /> : <Icon key={index} kind="note" />)}
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_.72fr]">
        <div className="grid content-start gap-4">
          <Wordmark />
          <StudioAddress />
          <ContactLinks />
          {business.serviceArea && <p>Telehealth for clients anywhere in {business.serviceArea}.</p>}
        </div>
        <div>
          <h2 className="mb-3 text-xl">Clinic hours</h2>
          {business.hours.length > 0
            ? <ClinicHours compact />
            : <p className="text-sm text-muted">By appointment.</p>}
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-xl">Explore</h2>
          <SiteNav className="grid gap-2 font-semibold" />
        </nav>
      </div>
      <div className="mt-7 grid gap-2 border-t border-[var(--rule)] pt-4 text-sm text-muted sm:flex sm:justify-between">
        <p>Fictitious practice for the Jamstacks gallery.</p>
        <p>In an emergency, call 911.</p>
      </div>
    </div>
  </footer>;
}
