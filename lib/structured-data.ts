import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    medicalSpecialty: 'SpeechPathology',
    name: business.name,
    description: business.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.location.city,
      addressRegion: business.location.region,
      postalCode: business.location.postalCode,
      addressCountry: 'US',
    },
    areaServed: { '@type': 'State', name: business.location.serviceArea },
    openingHoursSpecification: business.hours.flatMap(({ day, opens, closes }) => opens && closes ? [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    }] : []),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
