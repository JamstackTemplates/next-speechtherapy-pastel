import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ages, availabilityLabel, formatLabels, type AgeGroup } from '../content/ages.ts';
import { assessments, concerns, journey } from '../content/assessments.ts';
import { business } from '../content/business.ts';
import { feathers, team } from '../content/team.ts';
import { validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

function validateIds(items: { id: string }[], name: string) {
  const ids = new Set<string>();
  for (const { id } of items) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${name}.${id}: ID must be lowercase kebab-case`);
    assert.ok(!ids.has(id), `${name}.${id}: duplicate ID`);
    ids.add(id);
  }
}

function required(item: string, fields: Record<string, string>) {
  for (const [field, value] of Object.entries(fields)) {
    assert.ok(typeof value === 'string' && value.trim(), `${item}.${field}: required text`);
  }
}

function list(item: string, values: string[]) {
  assert.ok(values.length && values.every(value => typeof value === 'string' && value.trim()),
    `${item}: include at least one non-empty entry`);
}

function positiveInteger(value: number, field: string) {
  assert.ok(Number.isInteger(value) && value > 0, `${field}: expected a positive integer`);
}

function validateAvailability(age: AgeGroup) {
  const field = `ages.${age.id}`;
  assert.ok(['open', 'waitlist', 'paused'].includes(age.availability), `${field}.availability: use open, waitlist or paused`);
  if (age.availability === 'waitlist') positiveInteger(age.waitWeeks, `${field}.waitWeeks`);
  else assert.equal(age.waitWeeks, undefined, `${field}.waitWeeks: remove for ${age.availability} availability`);
}

test('shared business details are complete and hours are valid', () => {
  required('business', {
    name: business.name,
    wordmark: business.wordmark,
    description: business.description,
    headline: business.headline,
    introduction: business.introduction,
    email: business.email,
  });
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  if (business.phone) {
    assert.ok(business.phone.replace(/\D/g, '').length >= 5, 'business.phone: use a complete public phone number');
  }
  if (business.hours.length > 0) {
    assert.doesNotThrow(() => validateHours(business.hours));
  }
});

test('every collection uses unique kebab-case IDs', () => {
  for (const [name, items] of Object.entries({ ages, assessments, concerns, journey, team })) validateIds(items, name);
});

test('age groups cover 18 months onward with contiguous half-open ranges and valid session details', () => {
  assert.ok(ages.length, 'ages: include at least one age group');
  for (const [index, age] of ages.entries()) {
    const { id, label, rangeLabel, cardWord, sessions } = age;
    const name = `ages.${id}`;
    required(name, { label, rangeLabel, cardWord, sessions });
    list(`${name}.signs`, age.signs);
    assert.equal(age.signs.length, 3, `${name}.signs: include three signs`);
    positiveInteger(age.minMonths, `${name}.minMonths`);
    assert.equal(age.minMonths, index === 0 ? 18 : ages[index - 1].maxMonths, `${name}.minMonths: leaves a gap or overlaps the preceding range`);
    if (index === ages.length - 1) assert.equal(age.maxMonths, null, `${name}.maxMonths: the last range must be open-ended`);
    else assert.ok(Number.isInteger(age.maxMonths) && age.maxMonths! > age.minMonths, `${name}.maxMonths: must be a whole month after minMonths`);
    positiveInteger(age.sessionMinutes, `${name}.sessionMinutes`);
    list(`${name}.formats`, age.formats);
    for (const format of age.formats) assert.ok(Object.hasOwn(formatLabels, format), `${name}.formats: unknown format ${format}`);
    assert.equal(new Set(age.formats).size, age.formats.length, `${name}.formats: remove duplicate formats`);
    validateAvailability(age);
  }
});

test('assessments, concerns and therapists reference known age IDs', () => {
  const allAges = new Set(ages.map(age => age.id));
  for (const [name, items] of Object.entries({ assessments, concerns, team })) {
    for (const { id, ageGroupIds } of items) {
      list(`${name}.${id}.ageGroupIds`, ageGroupIds);
      for (const age of ageGroupIds) assert.ok(allAges.has(age), `${name}.${id}.ageGroupIds: unknown age ${age}`);
      assert.equal(new Set(ageGroupIds).size, ageGroupIds.length, `${name}.${id}.ageGroupIds: remove duplicate age IDs`);
    }
  }
});

test('assessment fees are whole USD and only the discovery call is free', () => {
  assert.ok(assessments.some(item => item.id === 'discovery-call'), 'assessments.discovery-call: required');
  for (const item of assessments) {
    const name = `assessments.${item.id}`;
    required(name, { name: item.name });
    list(`${name}.includes`, item.includes);
    positiveInteger(item.durationMinutes, `${name}.durationMinutes`);
    if (item.id === 'discovery-call') {
      assert.equal(item.feeUsd, 0, `${name}.feeUsd: discovery call must be free`);
      assert.equal(item.reportDays, 0, `${name}.reportDays: discovery call has no report`);
      assert.equal(item.ageGroupIds.length, ages.length, `${name}.ageGroupIds: discovery call is for all ages`);
    } else {
      assert.ok(Number.isInteger(item.feeUsd) && item.feeUsd >= 100 && item.feeUsd <= 1000,
        `${name}.feeUsd: enter a whole USD amount from 100 to 1000`);
      positiveInteger(item.reportDays, `${name}.reportDays`);
    }
  }
});

test('journey steps run from one to six and each step has copy', () => {
  assert.equal(journey.length, 6, `journey: expected six steps after checking ${journey.map(item => item.id).join(', ')}`);
  for (const [index, { id, step, title, syllable, body }] of journey.entries()) {
    assert.equal(step, index + 1, `journey.${id}.step: expected ${index + 1}`);
    required(`journey.${id}`, { title, syllable, body });
  }
});

test('word wall and team tags have complete content', () => {
  for (const { id, name, sound, summary } of concerns) required(`concerns.${id}`, { name, sound, summary });
  for (const { id, name, credentials, focus, languages, acceptingNew, feather } of team) {
    required(`team.${id}`, { name, credentials, focus });
    list(`team.${id}.languages`, languages);
    assert.equal(typeof acceptingNew, 'boolean', `team.${id}.acceptingNew: expected true or false`);
    assert.ok(feathers.includes(feather), `team.${id}.feather: unsupported colour ${feather}`);
  }
});

test('shared availability responds to waitlist, open and paused edits', () => {
  const fields = { ...ages.find(age => age.id === 'preschool')! };
  const waitlist: AgeGroup = { ...fields, availability: 'waitlist', waitWeeks: 3 };
  const open: AgeGroup = { ...waitlist, availability: 'open', waitWeeks: undefined };
  const paused: AgeGroup = { ...open, availability: 'paused' };
  assert.equal(availabilityLabel(waitlist), 'Waitlist about 3 weeks');
  assert.equal(availabilityLabel({ ...waitlist, waitWeeks: 1 }), 'Waitlist about 1 week');
  assert.equal(availabilityLabel(open), 'Taking new families');
  assert.equal(availabilityLabel(paused), 'Paused');
  assert.throws(() => validateAvailability({ ...waitlist, waitWeeks: 0 }), /ages\.preschool\.waitWeeks/);
  assert.throws(() => validateAvailability({ ...waitlist, availability: 'open' } as unknown as AgeGroup), /ages\.preschool\.waitWeeks/);
});

test('MedicalBusiness schema uses the practice contact, location and opening hours', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'MedicalBusiness');
  assert.equal(schema.medicalSpecialty, 'SpeechPathology');
  assert.equal(schema.email, business.email);
  if (business.phone) assert.equal(schema.telephone, business.phone);
  else assert.equal(schema.telephone, undefined);
  if (business.mapAddress) assert.equal(schema.address, business.mapAddress);
  else assert.equal(schema.address, undefined);
  if (business.serviceArea) assert.equal(schema.areaServed, business.serviceArea);
  else assert.equal(schema.areaServed, undefined);
  const openDays = business.hours.filter(hours => hours.opens && hours.closes);
  if (openDays.length) {
    assert.deepEqual(
      schema.openingHoursSpecification?.map(({ dayOfWeek, opens, closes }) => ({ day: dayOfWeek.split('/').at(-1), opens, closes })),
      openDays,
    );
  } else {
    assert.equal(schema.openingHoursSpecification, undefined);
  }
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
