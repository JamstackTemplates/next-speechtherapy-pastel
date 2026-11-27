export const feathers = ['apricot', 'lilac', 'mint', 'butter'] as const;

export interface Therapist {
  /** Stable lowercase slug. */
  id: string;
  name: string;
  credentials: string;
  /** References to age-group IDs. */
  ageGroupIds: string[];
  focus: string;
  languages: string[];
  acceptingNew: boolean;
  /** Colour of the feather name tag. */
  feather: typeof feathers[number];
}

export const team: Therapist[] = [
  { id: 'maren-okafor', name: 'Maren Okafor', credentials: 'MS, CCC-SLP', ageGroupIds: ['first-words', 'preschool'], focus: 'Founder. Late talkers and play-based therapy.', languages: ['English'], acceptingNew: true, feather: 'apricot' },
  { id: 'theo-lindqvist', name: 'Theo Lindqvist', credentials: 'MA, CCC-SLP', ageGroupIds: ['school-age', 'teens', 'adults'], focus: 'Stuttering.', languages: ['English', 'Swedish'], acceptingNew: false, feather: 'lilac' },
  { id: 'priya-raman', name: 'Priya Raman', credentials: 'MS, CCC-SLP', ageGroupIds: ['preschool', 'school-age'], focus: 'Speech sounds and early literacy.', languages: ['English', 'Tamil'], acceptingNew: true, feather: 'mint' },
  { id: 'jo-alvarez', name: 'Jo Alvarez', credentials: 'MS, CCC-SLP', ageGroupIds: ['teens', 'adults'], focus: 'Voice and social communication.', languages: ['English', 'Spanish'], acceptingNew: true, feather: 'butter' },
];
