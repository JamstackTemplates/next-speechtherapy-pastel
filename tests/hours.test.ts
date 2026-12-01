import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, formatClock, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const zone = 'America/Los_Angeles';
const clinicHours: OpeningHours[] = parseOpeningHours('Mo-We 08:00–18:00; Th 08:00–19:00; Fr 08:00–15:00; Sa 09:00–12:00');
const at = (date: string, timeZone = zone) => openingLabel(clinicHours, timeZone, new Date(date));

test('parseOpeningHours parses schedule strings and handles blank schedules', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  assert.equal(openingLabel([], zone), 'Clinic hours');
  assert.equal(clinicHours.length, 7);
  assert.equal(clinicHours[6].opens, undefined);
  assert.deepEqual(clinicHours[3], { day: 'Thursday', opens: '08:00', closes: '19:00' });
});

test('clinic opening is inclusive and Thursday, Friday and Saturday closing boundaries are exclusive', () => {
  assert.equal(at('2026-11-19T15:59:00Z'), 'Phone lines closed · opens today 8am');
  assert.equal(at('2026-11-19T16:00:00Z'), 'Phone lines open now · until 7pm');
  assert.equal(at('2026-11-20T02:59:00Z'), 'Phone lines open now · until 7pm');
  assert.equal(at('2026-11-20T03:00:00Z'), 'Phone lines closed · opens Fri 8am');
  assert.equal(at('2026-11-20T23:00:00Z'), 'Phone lines closed · opens Sat 9am');
  assert.equal(at('2026-11-21T20:00:00Z'), 'Phone lines closed · opens Mon 8am');
});

test('Sunday is closed and a schedule with no open days falls back to the clinic hours', () => {
  assert.equal(at('2026-11-22T18:00:00Z'), 'Phone lines closed · opens Mon 8am');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Phone lines closed · see clinic hours');
});

test('missing and invalid zones use the neutral label', () => {
  assert.equal(at('2026-11-19T16:00:00Z', ''), 'Clinic hours');
  assert.equal(at('2026-11-19T16:00:00Z', 'Mars/Base'), 'Clinic hours');
  assert.equal(at('2026-11-19T16:00:00Z', 'Asia/Tokyo'), 'Phone lines closed · opens today 8am');
});

test('Pacific DST preserves the local opening across the March and November clock changes', () => {
  assert.equal(at('2026-03-07T16:59:00Z'), 'Phone lines closed · opens today 9am');
  assert.equal(at('2026-03-07T17:00:00Z'), 'Phone lines open now · until 12pm');
  assert.equal(at('2026-03-08T09:59:00Z'), 'Phone lines closed · opens Mon 8am');
  assert.equal(at('2026-03-08T10:00:00Z'), 'Phone lines closed · opens Mon 8am');
  assert.equal(at('2026-03-09T14:59:00Z'), 'Phone lines closed · opens today 8am');
  assert.equal(at('2026-03-09T15:00:00Z'), 'Phone lines open now · until 6pm');

  assert.equal(at('2026-10-31T15:59:00Z'), 'Phone lines closed · opens today 9am');
  assert.equal(at('2026-10-31T16:00:00Z'), 'Phone lines open now · until 12pm');
  assert.equal(at('2026-11-01T08:59:00Z'), 'Phone lines closed · opens Mon 8am');
  assert.equal(at('2026-11-01T09:00:00Z'), 'Phone lines closed · opens Mon 8am');
  assert.equal(at('2026-11-02T15:59:00Z'), 'Phone lines closed · opens today 8am');
  assert.equal(at('2026-11-02T16:00:00Z'), 'Phone lines open now · until 6pm');
});

test('invalid, incomplete and overnight intervals name the weekday to fix', () => {
  const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
  assert.equal(formatClock('00:00'), '12am');
  assert.equal(formatClock('12:30'), '12:30pm');
});
