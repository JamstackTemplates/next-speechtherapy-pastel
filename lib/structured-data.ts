import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = business.hours.flatMap(({ day, opens, closes }) => opens && closes ? [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${day}`,
    opens,
    closes,
  }] : []);

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    medicalSpecialty: 'SpeechPathology',
    name: business.name,
    description: business.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(business.mapAddress ? { address: business.mapAddress } : {}),
    ...(business.serviceArea ? { areaServed: business.serviceArea } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
