import { business } from '../content/business';
import { formatClock } from '../lib/hours';
import { Icon } from './illustrations';
import { OpenBadge } from './open-badge';
import { studioAddress } from './practice-details';
import { TimeZoneNote } from './time-zone-note';

export function PhoneStatus() {
  if (!business.hours.length) return null;
  return <span className="pill"><Icon kind="clock" /><OpenBadge hours={business.hours} /></span>;
}

export function ClinicHours({ compact = false }: { compact?: boolean }) {
  if (!business.hours.length) return null;
  return <div>
    <table className={`w-full text-left tabular-nums ${compact ? 'text-sm' : 'songsheet'}`}>
      <caption className="sr-only">Weekly clinic hours</caption>
      <tbody>{business.hours.map(({ day, opens, closes }) =>
        <tr key={day} className={compact ? 'border-b border-line last:border-0' : ''}>
          <th scope="row" className="font-semibold">{day}</th>
          <td className="text-right">{opens && closes ? `${formatClock(opens)}–${formatClock(closes)}` : 'Closed'}</td>
        </tr>,
      )}</tbody>
    </table>
    <TimeZoneNote />
  </div>;
}

export function ContactLinks() {
  const { email, phone } = business;
  return <address className="grid gap-2 not-italic">
    <p className="flex min-w-0 items-center gap-2"><Icon kind="mail" /><a className="text-link wrap-anywhere" href={`mailto:${email}`}>{email}</a></p>
    {phone && <p className="flex items-center gap-2"><Icon kind="phone" /><a className="text-link" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a></p>}
  </address>;
}

export function StudioAddress() {
  if (!studioAddress) return null;
  return <address className="flex items-start gap-2 not-italic">
    <Icon kind="pin" className="mt-0.5" />
    {studioAddress}
  </address>;
}
