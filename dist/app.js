/*
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
*/

'use strict';

(() => {
  const API_BASE = 'https://countries.dev';
  const REQUEST_TIMEOUT = 12000;
  const REGIONS = ['Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];
  const LANGUAGES = ['any', 'English', 'German', 'French', 'Spanish', 'Russian', 'Turkish', 'Arabic', 'Japanese', 'Korean'];
  const ARTWORK = { DE: 'germany', PL: 'poland', TR: 'turkey', CZ: 'czechia' };

  // Pure functions make validation and API adaptation easy to explain and test.
  function validateProfile(profile) {
    const errors = {};
    const name = String(profile.fullName || '').trim();
    if (name.length > 80 || !/^[\p{L}\p{M}\s.'’\-]+$/u.test(name) || (name.match(/\p{L}/gu) || []).length < 2) {
      errors.fullName = 'Enter a name with at least 2 letters (maximum 80 characters).';
    }
    const email = String(profile.email || '').trim();
    if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
      errors.email = 'Enter a valid email, such as you@example.com.';
    }
    if (!LANGUAGES.includes(profile.language)) errors.language = 'Choose a language from the list.';
    if (!REGIONS.includes(profile.region)) errors.region = 'Choose a region from the list.';
    const budgetText = String(profile.budget ?? '').trim();
    const budget = Number(budgetText);
    if (!/^\d+$/.test(budgetText) || !Number.isSafeInteger(budget) || budget < 100 || budget > 20000) {
      errors.budget = 'Enter a whole amount from $100 to $20,000.';
    }
    return errors;
  }

  function normalizeCountry(raw) {
    if (!raw || typeof raw.name !== 'string' || !raw.name.trim() || !/^[A-Z]{2}$/.test(raw.alpha2Code || '')) return null;
    return {
      name: raw.name,
      code: raw.alpha2Code,
      capital: typeof raw.capital === 'string' && raw.capital ? raw.capital : 'Not listed',
      region: typeof raw.region === 'string' ? raw.region : 'Not listed',
      languages: Array.isArray(raw.languages) ? raw.languages.map(item => item?.name).filter(item => typeof item === 'string' && item) : [],
      currencies: Array.isArray(raw.currencies) ? raw.currencies.map(item => item?.code).filter(item => typeof item === 'string' && item) : [],
      population: typeof raw.population === 'number' && Number.isFinite(raw.population) ? raw.population : null
    };
  }

  function matchCountries(countries, language) {
    return countries.filter(country => language === 'any' || country.languages.some(item => item.toLowerCase() === language.toLowerCase()));
  }

  function sortCountries(countries, direction) {
    const multiplier = direction === 'desc' ? -1 : 1;
    return [...countries].sort((a, b) => multiplier * a.name.localeCompare(b.name, 'en'));
  }

  function buildApiUrl(region) {
    if (!REGIONS.includes(region)) throw new Error('Unsupported region');
    const url = new URL(`${API_BASE}/region/${encodeURIComponent(region)}`);
    url.searchParams.set('fields', 'name,alpha2Code,capital,region,languages,currencies,population');
    return url.href;
  }

  // Node's built-in test runner can check these same production functions.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateProfile, normalizeCountry, matchCountries, sortCountries, buildApiUrl };
  }
  if (typeof document === 'undefined') return;

  const form = document.querySelector('#profile-form');
  const fields = {
    fullName: { input: document.querySelector('#full-name'), error: document.querySelector('#name-error'), label: 'Full name' },
    email: { input: document.querySelector('#email'), error: document.querySelector('#email-error'), label: 'Email' },
    language: { input: document.querySelector('#language'), error: document.querySelector('#language-error'), label: 'Country language' },
    region: { input: document.querySelector('#region'), error: document.querySelector('#region-error'), label: 'Region' },
    budget: { input: document.querySelector('#budget'), error: document.querySelector('#budget-error'), label: 'Budget' }
  };
  const errorSummary = document.querySelector('#error-summary');
  const submitButton = document.querySelector('#find-button');
  const results = document.querySelector('#countries');
  const grid = document.querySelector('#country-grid');
  const resultStatus = document.querySelector('#result-status');
  const retryButton = document.querySelector('#retry-button');
  const changeProfile = document.querySelector('#change-profile');
  const toolbar = document.querySelector('#results-toolbar');
  const sortSelect = document.querySelector('#sort');
  const successMessage = document.querySelector('#profile-success');
  const moreButton = document.querySelector('#more-button');
  const dialog = document.querySelector('#country-dialog');
  const touchedFields = new Set();
  const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  let currentMatches = [];
  let activeProfile = null;
  let activeController = null;
  let requestNumber = 0;
  let submitted = false;
  let visibleCount = 8;

  const examples = [
    { code: 'DE', name: 'Germany', capital: 'Berlin', region: 'Europe', languages: ['German'], currencies: ['EUR'], population: null },
    { code: 'PL', name: 'Poland', capital: 'Warsaw', region: 'Europe', languages: ['Polish'], currencies: ['PLN'], population: null },
    { code: 'TR', name: 'Türkiye', capital: 'Ankara', region: 'Asia', languages: ['Turkish'], currencies: ['TRY'], population: null },
    { code: 'CZ', name: 'Czechia', capital: 'Prague', region: 'Europe', languages: ['Czech'], currencies: ['CZK'], population: null }
  ];

  function readProfile() {
    return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.input.value.trim()]));
  }

  function showFieldError(key, message) {
    fields[key].error.textContent = message || '';
    if (message) fields[key].input.setAttribute('aria-invalid', 'true');
    else fields[key].input.removeAttribute('aria-invalid');
  }

  function renderValidationSummary(errors) {
    errorSummary.replaceChildren();
    errorSummary.hidden = Object.keys(errors).length === 0;
    if (errorSummary.hidden) return;
    const title = document.createElement('strong');
    title.textContent = 'A few details need your attention:';
    const list = document.createElement('ul');
    for (const [key, message] of Object.entries(errors)) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${fields[key].input.id}`;
      link.textContent = `${fields[key].label}: ${message}`;
      link.addEventListener('click', event => { event.preventDefault(); fields[key].input.focus(); });
      item.append(link);
      list.append(item);
    }
    errorSummary.append(title, list);
  }

  Object.entries(fields).forEach(([key, field]) => {
    field.input.addEventListener('blur', () => {
      touchedFields.add(key);
      showFieldError(key, validateProfile(readProfile())[key]);
    });
    const refreshError = () => {
      if (!touchedFields.has(key) && !submitted) return;
      const errors = validateProfile(readProfile());
      showFieldError(key, errors[key]);
      if (submitted) renderValidationSummary(errors);
    };
    field.input.addEventListener('input', refreshError);
    field.input.addEventListener('change', refreshError);
  });

  function setStatus(state, title, description) {
    results.dataset.state = state;
    resultStatus.hidden = false;
    document.querySelector('#status-title').textContent = title;
    document.querySelector('#status-description').textContent = description;
    document.querySelector('#status-symbol').textContent = ({ loading: '', success: '✓', empty: '?', error: '!' })[state] || '';
    retryButton.hidden = state !== 'error';
    changeProfile.hidden = state !== 'empty';
    toolbar.hidden = state !== 'success';
    moreButton.hidden = true;
    grid.setAttribute('aria-busy', String(state === 'loading'));
  }

  function renderSkeletons() {
    grid.replaceChildren();
    for (let i = 0; i < 4; i += 1) {
      const card = document.createElement('div');
      card.className = 'skeleton-card';
      card.setAttribute('aria-hidden', 'true');
      ['skeleton-art', 'skeleton-line', 'skeleton-line', 'skeleton-line'].forEach(className => {
        const block = document.createElement('div');
        block.className = className;
        card.append(block);
      });
      grid.append(card);
    }
  }

  function artworkFor(country) {
    return `assets/images/${ARTWORK[country.code] || 'world'}.svg`;
  }

  function renderCountries() {
    const fragment = document.createDocumentFragment();
    const template = document.querySelector('#country-template');
    sortCountries(currentMatches, sortSelect.value).slice(0, visibleCount).forEach(country => {
      const card = template.content.cloneNode(true);
      const art = card.querySelector('img');
      art.src = artworkFor(country);
      art.alt = ARTWORK[country.code] ? `Illustration inspired by ${country.name}` : `Globe illustration for ${country.name}`;
      card.querySelector('.country-code').textContent = country.code;
      card.querySelector('.country-region').textContent = country.region;
      card.querySelector('h3').textContent = country.name;
      card.querySelector('[data-fact="capital"]').textContent = country.capital;
      card.querySelector('[data-fact="languages"]').textContent = country.languages.join(', ') || 'Not listed';
      card.querySelector('[data-fact="currencies"]').textContent = country.currencies.join(', ') || 'Not listed';
      const button = card.querySelector('button');
      button.textContent = `Explore ${country.name}`;
      button.addEventListener('click', () => openCountry(country, false));
      fragment.append(card);
    });
    grid.replaceChildren(fragment);
    document.querySelector('#results-count').textContent = `Showing ${Math.min(visibleCount, currentMatches.length)} of ${currentMatches.length} ${currentMatches.length === 1 ? 'country' : 'countries'}`;
    moreButton.hidden = visibleCount >= currentMatches.length;
  }

  async function loadCountries(profile) {
    // A new request invalidates the old one, even if the older response arrives late.
    activeController?.abort();
    const controller = new AbortController();
    activeController = controller;
    const thisRequest = ++requestNumber;
    activeProfile = { ...profile };
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
    submitButton.disabled = true;
    submitButton.querySelector('span').textContent = 'Finding your countries…';
    currentMatches = [];
    visibleCount = 8;
    sortSelect.value = 'asc';
    document.querySelector('#countries-title').textContent = 'Your route abroad.';
    document.querySelector('#results-eyebrow').textContent = 'A WORLD TO EXPLORE';
    document.querySelector('#source-label').textContent = 'REQUESTING LIVE DATA';
    document.querySelector('#results-intro').textContent = `Exploring ${profile.region} · ${profile.language === 'any' ? 'All country languages' : profile.language}`;
    successMessage.hidden = false;
    successMessage.textContent = `Profile accepted, ${profile.fullName}. Your planning target: ${currencyFormatter.format(Number(profile.budget))}/month · ${currencyFormatter.format(Number(profile.budget) * 12)} for 12 months. This is your target, not an estimate of country costs.`;
    setStatus('loading', 'Finding your kind of place…', 'Retrieving country facts for your selected region.');
    renderSkeletons();
    results.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });

    try {
      const response = await fetch(buildApiUrl(profile.region), { signal: controller.signal, credentials: 'omit', headers: { Accept: 'application/json' } });
      if (!response.ok && response.status !== 404) throw new Error(`Request failed (${response.status})`);
      const payload = response.status === 404 ? [] : await response.json();
      if (!Array.isArray(payload)) throw new Error('Unexpected country data');
      const countries = payload.map(normalizeCountry).filter(Boolean);
      if (payload.length && !countries.length) throw new Error('Unrecognized country data');
      if (thisRequest !== requestNumber) return;
      currentMatches = matchCountries(countries, profile.language);
      document.querySelector('#source-label').textContent = 'LIVE COUNTRY DATA';
      grid.replaceChildren();
      if (!currentMatches.length) {
        setStatus('empty', 'A small detour, a new possibility.', 'No countries match this region and country language. Try another region or choose “Any language”.');
      } else {
        setStatus('success', 'Your route is ready to explore.', 'These countries match your region and country-language choices.');
        renderCountries();
      }
      document.querySelector('#data-note').textContent = 'Country facts retrieved from countries.dev. Country languages are not course languages. Your budget is a planning target; tuition, living costs, admissions and visas need separate research.';
    } catch (error) {
      if (thisRequest !== requestNumber) return;
      grid.replaceChildren();
      document.querySelector('#source-label').textContent = 'LIVE DATA UNAVAILABLE';
      setStatus('error', "We couldn't reach the country data.", error.name === 'AbortError' ? 'The request took too long. Check your connection and try again.' : 'Check your connection and try again. Your profile is still here.');
    } finally {
      clearTimeout(timer);
      if (thisRequest === requestNumber) {
        activeController = null;
        submitButton.disabled = false;
        submitButton.querySelector('span').textContent = 'Find my countries';
        grid.setAttribute('aria-busy', 'false');
      }
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    submitted = true;
    const profile = readProfile();
    const errors = validateProfile(profile);
    Object.keys(fields).forEach(key => showFieldError(key, errors[key]));
    renderValidationSummary(errors);
    if (Object.keys(errors).length) {
      errorSummary.focus();
      return;
    }
    loadCountries(profile);
  });

  retryButton.addEventListener('click', () => {
    if (activeProfile) loadCountries(activeProfile);
  });
  sortSelect.addEventListener('change', () => { visibleCount = 8; renderCountries(); });
  moreButton.addEventListener('click', () => { visibleCount += 8; renderCountries(); });

  function openCountry(country, isExample) {
    document.querySelector('#dialog-title').textContent = country.name;
    document.querySelector('#dialog-region').textContent = country.region;
    document.querySelector('#dialog-source').textContent = isExample ? 'EXAMPLE DESTINATION · NOT A LIVE RESULT' : 'COUNTRY FACTS · COUNTRIES.DEV';
    const art = document.querySelector('#dialog-art');
    art.src = artworkFor(country);
    art.alt = `Travel illustration for ${country.name}`;
    const facts = document.querySelector('#dialog-facts');
    facts.replaceChildren();
    const rows = [
      ['Capital', country.capital],
      ['Languages', country.languages.join(', ') || 'Not listed'],
      ['Currencies', country.currencies.join(', ') || 'Not listed']
    ];
    if (country.population !== null) rows.push(['Population', new Intl.NumberFormat('en-US').format(country.population)]);
    rows.forEach(([label, value]) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = label;
      description.textContent = value;
      row.append(term, description);
      facts.append(row);
    });
    const researchLink = document.querySelector('#dialog-research');
    researchLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(country.name)}`;
    researchLink.target = '_blank';
    researchLink.rel = 'noopener noreferrer';
    researchLink.setAttribute('aria-label', `Explore ${country.name} on Google Maps (opens in a new tab)`);
    dialog.showModal();
  }

  document.querySelectorAll('[data-example]').forEach(button => {
    button.addEventListener('click', () => {
      const country = examples.find(item => item.code === button.dataset.example);
      if (country) openCountry(country, true);
    });
  });
  document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  // The mobile menu keeps a correct expanded state and closes on navigation.
  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#nav-links');
  function closeMenu() {
    menu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.classList.toggle('is-open', open);
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => {
    if (!event.target.closest('.navigation')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.matchMedia('(min-width: 641px)').addEventListener('change', closeMenu);
  // Keep native form submission disabled until every handler is installed.
  document.querySelector('#profile-fields').disabled = false;
})();
