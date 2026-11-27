import { ages } from './ages.ts';

export interface Concern {
  /** Stable lowercase slug. */
  id: string;
  name: string;
  /** Playful sound shown on the word wall. */
  sound: string;
  summary: string;
  /** References to age-group IDs. */
  ageGroupIds: string[];
}

export interface Assessment {
  /** Stable lowercase slug. */
  id: string;
  name: string;
  ageGroupIds: string[];
  durationMinutes: number;
  /** Whole US dollars. Only the discovery call is free. */
  feeUsd: number;
  /** Working days. Zero for the discovery call, which has no report. */
  reportDays: number;
  includes: string[];
}

export interface JourneyStep {
  id: string;
  /** Sequential step number. */
  step: number;
  title: string;
  syllable: string;
  body: string;
}

export const concerns: Concern[] = [
  { id: 'speech-sounds', name: 'Speech sounds', sound: 's-s-sun', summary: 'Make sounds more clearly so familiar and new listeners can follow along.', ageGroupIds: ['first-words', 'preschool', 'school-age', 'teens', 'adults'] },
  { id: 'language', name: 'Language', sound: 'what? where?', summary: 'Find words, put ideas into sentences and follow what others say.', ageGroupIds: ['first-words', 'preschool', 'school-age', 'teens', 'adults'] },
  { id: 'stuttering', name: 'Stuttering', sound: 'b-b-ball', summary: 'Explore how speaking feels and build confidence in the situations that matter to you.', ageGroupIds: ['preschool', 'school-age', 'teens', 'adults'] },
  { id: 'voice', name: 'Voice', sound: 'hmm', summary: 'Find a comfortable voice for speaking at school, at work or with friends.', ageGroupIds: ['teens', 'adults'] },
  { id: 'social-communication', name: 'Social communication', sound: 'hi! me too', summary: 'Practise joining in, taking turns and handling misunderstandings in ways that feel natural to you.', ageGroupIds: ['preschool', 'school-age', 'teens', 'adults'] },
  { id: 'early-literacy', name: 'Early literacy', sound: 'c-a-t', summary: 'Hear the sounds in words and connect them to letters as reading and spelling develop.', ageGroupIds: ['preschool', 'school-age'] },
];

export const assessments: Assessment[] = [
  { id: 'discovery-call', name: 'Free discovery call', ageGroupIds: ages.map(age => age.id), durationMinutes: 15, feeUsd: 0, reportDays: 0, includes: ['Phone or video conversation', 'Options for a next step'] },
  { id: 'toddler-communication', name: 'Toddler communication assessment', ageGroupIds: ['first-words'], durationMinutes: 60, feeUsd: 260, reportDays: 7, includes: ['Play observation', 'Caregiver interview', 'Written report'] },
  { id: 'speech-language', name: 'Speech and language assessment', ageGroupIds: ['preschool', 'school-age', 'teens'], durationMinutes: 90, feeUsd: 380, reportDays: 10, includes: ['Speech sample', 'Language activities', 'Written report'] },
  { id: 'fluency', name: 'Stuttering (fluency) assessment', ageGroupIds: ['preschool', 'school-age', 'teens', 'adults'], durationMinutes: 75, feeUsd: 340, reportDays: 10, includes: ['Conversation sample', 'Discussion about everyday speaking', 'Written report'] },
  { id: 'voice', name: 'Voice assessment', ageGroupIds: ['teens', 'adults'], durationMinutes: 60, feeUsd: 300, reportDays: 7, includes: ['Voice history', 'Listening tasks', 'Written report'] },
  { id: 'literacy-screen', name: 'Early literacy screen', ageGroupIds: ['preschool', 'school-age'], durationMinutes: 45, feeUsd: 180, reportDays: 5, includes: ['Sound awareness and letter activities', 'Written summary'] },
];

export const journey: JourneyStep[] = [
  { id: 'free-call', step: 1, title: 'We chat', syllable: 'hel', body: 'A 15-minute phone or video call about your concerns and what you’d like help with.' },
  { id: 'intake', step: 2, title: 'You tell us more', syllable: 'lo', body: 'After the call, we send a short questionnaire about history and goals.' },
  { id: 'assessment', step: 3, title: 'We play and listen', syllable: 'there', body: 'We spend 45–90 minutes with games, pictures and conversation. Parents stay in the room.' },
  { id: 'feedback', step: 4, title: 'We talk it through', syllable: 'let’s', body: 'We share what we noticed and answer your questions that day.' },
  { id: 'report', step: 5, title: 'You get it in writing', syllable: 'sing', body: 'We send a plain-English report within the working days listed below.' },
  { id: 'plan', step: 6, title: 'We plan together', syllable: 'on', body: 'Together we set goals, decide how often to meet and find ways to practise at home.' },
];
