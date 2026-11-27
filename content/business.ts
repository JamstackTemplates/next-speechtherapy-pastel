import type { OpeningHours } from '../lib/hours.ts';

/** Shared public details. Rename the practice in site.config.json as well. */
export const business = {
  name: 'Lark & Lyric Speech Therapy',
  wordmark: 'Lark & Lyric',
  description: 'Lark & Lyric is a speech therapy practice in Portland, Oregon for toddlers, children, teens and adults. See the age groups we serve, how assessments work, and how families and referrers can get in touch.',
  email: 'hello@larkandlyric.example',
  phone: '(503) 555-0148',
  location: {
    directions: 'Second-floor studio two blocks from Pioneer Courthouse Square',
    city: 'Portland',
    region: 'OR',
    postalCode: '97205',
    mapAddress: 'Pioneer Courthouse Square, Portland, OR',
    serviceArea: 'Oregon',
  },
  /** Local clinic hours. Omit both times for a closed day. */
  hours: [
    { day: 'Monday', opens: '08:00', closes: '18:00' },
    { day: 'Tuesday', opens: '08:00', closes: '18:00' },
    { day: 'Wednesday', opens: '08:00', closes: '18:00' },
    { day: 'Thursday', opens: '08:00', closes: '19:00' },
    { day: 'Friday', opens: '08:00', closes: '15:00' },
    { day: 'Saturday', opens: '09:00', closes: '12:00' },
    { day: 'Sunday' },
  ] satisfies OpeningHours[],
};
