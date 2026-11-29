/*
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
*/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validateProfile, normalizeCountry, matchCountries, sortCountries, buildApiUrl } = require('../app.js');
const valid = { fullName: 'Kani Mariyam', email: 'student@example.com', language: 'German', region: 'Europe', budget: '1200' };

test('valid profile and international names are accepted', () => {
  for (const fullName of ['Kani Mariyam', 'Мәриям Қани', "O’Connor", 'Anne-Marie', '李明']) {
    assert.deepEqual(validateProfile({ ...valid, fullName }), {});
  }
});
test('blank profile returns every required error', () => {
  assert.deepEqual(Object.keys(validateProfile({})).sort(), ['budget', 'email', 'fullName', 'language', 'region']);
});
test('invalid names, digits and markup are rejected', () => {
  for (const fullName of ['A', ' ', '123', 'Ab123', '<script>alert(1)</script>', 'a'.repeat(81)]) {
    assert.ok(validateProfile({ ...valid, fullName }).fullName);
  }
});
test('malformed emails are rejected', () => {
  for (const email of ['', 'plain', 'a@b', 'a @b.com', 'a@b..com', 'a@@b.com']) {
    assert.ok(validateProfile({ ...valid, email }).email);
  }
});
test('budget boundaries are accepted; invalid or partial amounts are rejected', () => {
  for (const budget of ['100', '20000']) assert.deepEqual(validateProfile({ ...valid, budget }), {});
  for (const budget of ['', '99', '20001', '-100', '1200.5', '1e3', '12abc', 'Infinity']) {
    assert.ok(validateProfile({ ...valid, budget }).budget);
  }
});
test('unsupported dropdown values cannot be processed', () => {
  assert.ok(validateProfile({ ...valid, region: '../all' }).region);
  assert.ok(validateProfile({ ...valid, language: 'Fake language' }).language);
});
test('a region-only HTTPS API request contains no profile information', () => {
  const url = new URL(buildApiUrl('Europe'));
  assert.equal(url.origin, 'https://countries.dev');
  assert.equal(url.pathname, '/region/Europe');
  for (const personalValue of [valid.fullName, valid.email, valid.budget]) assert.ok(!url.href.includes(personalValue));
  assert.throws(() => buildApiUrl('unsupported'));
});
test('normalizer handles absent optional API fields', () => {
  const country = normalizeCountry({ name: 'Example', alpha2Code: 'EX' });
  assert.equal(country.capital, 'Not listed');
  assert.deepEqual(country.languages, []);
  assert.deepEqual(country.currencies, []);
  assert.equal(country.population, null);
});
test('normalizer rejects malformed required API data', () => {
  for (const raw of [null, {}, { name: '', alpha2Code: 'EX' }, { name: {}, alpha2Code: 'EX' }, { name: 'Example', alpha2Code: '<script>' }]) {
    assert.equal(normalizeCountry(raw), null);
  }
});
test('language filtering matches whole names and handles an empty result', () => {
  const countries = [
    { name: 'A', languages: ['German', 'French'] },
    { name: 'B', languages: ['English'] },
    { name: 'C', languages: [] }
  ];
  assert.equal(matchCountries(countries, 'any').length, 3);
  assert.deepEqual(matchCountries(countries, 'german').map(c => c.name), ['A']);
  assert.deepEqual(matchCountries(countries, 'Japanese'), []);
});
test('sorting supports both directions without mutating source data', () => {
  const countries = [{ name: 'Poland' }, { name: 'Germany' }, { name: 'Austria' }];
  assert.deepEqual(sortCountries(countries, 'asc').map(c => c.name), ['Austria', 'Germany', 'Poland']);
  assert.deepEqual(sortCountries(countries, 'desc').map(c => c.name), ['Poland', 'Germany', 'Austria']);
  assert.equal(countries[0].name, 'Poland');
});
