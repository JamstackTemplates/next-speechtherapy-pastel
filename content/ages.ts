export type Format = 'clinic' | 'telehealth' | 'school-visit';
export type Availability = { availability: 'waitlist'; waitWeeks: number }
  | { availability: 'open' | 'paused'; waitWeeks?: never };

export type AgeGroup = Availability & {
  /** Stable lowercase slug used as a page anchor and foreign key. */
  id: string;
  label: string;
  /** Inclusive lower bound and exclusive upper bound, in months. Null means no upper bound. */
  minMonths: number;
  maxMonths: number | null;
  rangeLabel: string;
  /** Display word with middle dots between syllables. */
  cardWord: string;
  signs: string[];
  /** One sentence describing a typical session. */
  sessions: string;
  sessionMinutes: number;
  formats: Format[];
};

export const ages: AgeGroup[] = [
  { id: 'first-words', label: 'First words', minMonths: 18, maxMonths: 36, rangeLabel: '18 months–2 years',
    cardWord: 'ba·na·na', signs: ['Fewer than 50 words by age two', 'Points or pulls you rather than using words', 'Hard for familiar adults to understand'],
    sessions: 'We follow your child’s lead in play and show you little ways to invite communication during routines you already share.',
    sessionMinutes: 45, formats: ['clinic', 'telehealth'], availability: 'open' },
  { id: 'preschool', label: 'Preschool', minMonths: 36, maxMonths: 60, rangeLabel: '3–4 years',
    cardWord: 'but·ter·fly', signs: ['Leaves out or swaps sounds (“tat” for “cat”)', 'Short sentences for their age', 'Gets stuck or repeats sounds when excited'],
    sessions: 'We use picture books, pretend play and turn-taking games to practise sounds and build longer sentences.',
    sessionMinutes: 45, formats: ['clinic', 'telehealth'], availability: 'waitlist', waitWeeks: 3 },
  { id: 'school-age', label: 'School age', minMonths: 60, maxMonths: 144, rangeLabel: '5–11 years',
    cardWord: 'di·no·saur', signs: ['Lisp or difficulty with r, s or l', 'Trouble following instructions or retelling a story', 'Reading and spelling feel harder than talking'],
    sessions: 'We work with stories, games and school materials so children can use what they practise in class and at home.',
    sessionMinutes: 50, formats: ['clinic', 'telehealth', 'school-visit'], availability: 'waitlist', waitWeeks: 5 },
  { id: 'teens', label: 'Teens', minMonths: 144, maxMonths: 216, rangeLabel: '12–17 years',
    cardWord: 'skate·board', signs: ['Stuttering that affects class talks or friendships', 'Social conversation feels effortful', 'Still working on a sound they’ve had for years'],
    sessions: 'Teens choose situations they want to work on, such as class presentations, group chats or introducing themselves.',
    sessionMinutes: 50, formats: ['clinic', 'telehealth'], availability: 'open' },
  { id: 'adults', label: 'Adults', minMonths: 216, maxMonths: null, rangeLabel: '18 years and up',
    cardWord: 'con·ver·sa·tion', signs: ['Stuttering at work or on the phone', 'Voice that tires or goes hoarse', 'Communication changes after illness or injury'],
    sessions: 'We set goals around the conversations, daily tasks or voice demands that matter to you and practise them together.',
    sessionMinutes: 50, formats: ['clinic', 'telehealth'], availability: 'open' },
];

export function availabilityLabel(age: AgeGroup) {
  if (age.availability === 'waitlist') return `Waitlist about ${age.waitWeeks} ${age.waitWeeks === 1 ? 'week' : 'weeks'}`;
  return age.availability === 'paused' ? 'Paused' : age.id === 'adults' ? 'Taking new clients' : 'Taking new families';
}

export const formatLabels: Record<Format, string> = {
  clinic: 'In the clinic', telehealth: 'Telehealth', 'school-visit': 'School visit',
};
