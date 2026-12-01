import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

/** Shared public details. Name and description come from site.config.json. */
export const practiceName = config.name;
export const practiceDescription = config.description;
export const practiceWordmark = config.name.replace(/\s+Speech Therapy$/i, '');
export const headline: string = "Every voice finds its song.";
export const introduction: string = "Speech, language and stuttering therapy for toddlers to adults, two blocks from Pioneer Courthouse Square and by telehealth across Oregon.";
export const publicEmail = "hello@larkandlyric.example";
export const publicPhone: string = "(503) 555-0148";
export const serviceArea: string = "Oregon";
export const mapAddress: string = "Pioneer Courthouse Square, Portland, OR, 97205, US";
export const openingSchedule: string = "Mo-We 08:00–18:00; Th 08:00–19:00; Fr 08:00–15:00; Sa 09:00–12:00";
export const openingHours = parseOpeningHours(openingSchedule);

export const business = {
  name: practiceName,
  wordmark: practiceWordmark,
  description: practiceDescription,
  headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  serviceArea,
  mapAddress,
  hours: openingHours,
};
