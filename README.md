<!--
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 — Web Programming
Section: 05-P PED 379
Assignment: Midterm 2 Project
-->
# Study Abroad Navigator

A responsive student web application for exploring countries by region and country language. It translates the supplied Figma/HTML design into semantic HTML5, external CSS3 and vanilla JavaScript.

**Live application:** https://mirastayshert.github.io/Study-Abroad-Navigator/

**Figma design:** https://www.figma.com/design/LC2L67ulXnC8pZwgy50NY0/Untitled?node-id=45-1020

**Exported design reference:** [Original design](design/original-design.html)

**Group GitHub repository:** https://github.com/Mirastayshert/Study-Abroad-Navigator

## Start the project

No npm install, API key, build step or .env file is needed.

1. Extract the whole ZIP into a folder. Keep assets/ beside index.html.
2. Open that folder in VS Code.
3. Open index.html with the Live Server extension. Alternatively, from the project folder run `python -m http.server 8000`, then open http://localhost:8000.

Double-clicking index.html is enough to review the design. A local HTTP server is recommended for testing the live API consistently. Internet is needed only for live country requests; fonts, illustrations, CSS and JavaScript are local.

If Python is installed as `py` on Windows, use `py -m http.server 8000`.

## Features

- Semantic header, nav, main, section, article and footer elements.
- Original blue/olive/navy identity, looping ribbon, local country illustrations and self-hosted fonts.
- Responsive Grid/Flexbox layouts, mobile menu, single-column mobile cards and readable form controls.
- Five labeled fields with custom required/format/range validation, field errors and a linked error summary.
- Unicode names, email format validation, allowed dropdown values and integer budgets from USD 100 to 20,000.
- `event.preventDefault()`, event listeners and safe DOM creation.
- Live API requests using fetch, async/await, response.json(), try/catch and a 12-second timeout.
- Visible loading skeletons, accepted-profile message, success results, empty results and recoverable errors.
- Country details in a native accessible dialog, A–Z/Z–A sorting and eight additional results per “Show more” click.
- Keyboard focus styles, skip link, reduced-motion support and native FAQ disclosures.
- No profile persistence or signup. Personal inputs are neither sent to the API nor placed in the URL.

The form is disabled until its JavaScript handlers have initialized, so a script-loading failure does not accidentally submit personal details through a native GET request.

## API information

Provider: **countries.dev**, a public country-data REST API with browser CORS support and no API key, as described in its [official quick start](https://countries.dev/docs).

Example request:

```text
https://countries.dev/region/Europe?fields=name,alpha2Code,capital,region,languages,currencies,population
```

Only the region is sent. Language filtering and sorting happen in JavaScript. Name, email and budget stay in memory on the page. A reload clears them. The browser still makes an ordinary network connection to the provider.

See the provider's [region endpoint](https://countries.dev/docs/api/region) and [response format](https://countries.dev/docs/response-format).

The original design named REST Countries. The former restcountries.com/v3.1 endpoints have been deprecated, according to the provider's [version documentation](https://restcountries.com/docs/countries/api-versions). This implementation uses countries.dev rather than exposing a secret key in frontend code. Confirm that this API is permitted by the instructor; the supplied requirements leave API restrictions to instructor confirmation.

The four cards visible before searching are explicitly labeled examples. After a successful search, cards are built from the actual API response. Failed requests never silently return sample data.

Country language is **not** course language. Budget is a personal planning target and its 12-month total, **not** a cost-of-living or tuition filter. University admissions, course language, tuition and visa rules require separate official research.

## Files

| File | Purpose |
| --- | --- |
| index.html | Complete semantic structure, labeled form, example cards, results containers, dialog and card template |
| styles.css | All authored styling, local font declarations, tokens, Grid/Flexbox and responsive rules |
| app.js | Custom validation, API request, normalization, filtering, sorting, rendering, menu and dialog behavior |
| assets/images/ | Local SVG country illustrations and favicon |
| assets/fonts/ | Fonts extracted unchanged from the provided reference, with their license |
| design/original-design.html | Unmodified supplied visual reference |
| docs/MARIYAM_GUIDE_RU.md | Your assigned files, integration contract, CSS explanation and oral-defense practice |
| docs/CONTRIBUTIONS.md | Assigned responsibilities and a truthful contribution-record template |
| docs/REQUIREMENTS_CHECKLIST.md | Requirement mapping and remaining submission steps |
| docs/QA.md | Tests performed and observed results |
| AGENTS.md | Instructions used for AI-assisted work |
| tests/app.test.cjs | Tests of validation, API normalization, filtering and sorting |
| scripts/prepare-preview.py | Optional source-to-dist copy for static hosting |

For the group project, use the root index.html/styles.css/app.js/assets files. dist/ is an identical hosted copy, not a separate implementation.

## Group and individual roles

| Member | Student ID | Role |
| --- | --- | --- |
| Kani Mariyam | 240116006 | Confirmed: design translation, HTML, external CSS, responsive layouts |
| Kaimalova Yasmin | 240116073 | JavaScript, Search and Filter |
| Tolbasy Miras | 240116014 | API Integration, Error Handling, Testing, GitHub |

Section: **05-P PED 379**. Replace this marker in the file headers before submission.

The working JavaScript is supplied for integration and review. It has not been attributed to an unconfirmed teammate. All members must review the full codebase and make their own meaningful changes and commits.

See docs/CONTRIBUTIONS.md for the contribution record. No GitHub commit history or student contribution has been fabricated.

## Verification

With Node.js installed, run:

```text
node --check app.js
node --test tests/app.test.cjs
```

The application itself does not require Node. These commands run syntax checks and the 11 included tests. Browser testing covers live search, custom validation, sorting, country details, empty results, intentional request failures and responsive layouts. See docs/QA.md for details.

## Design reference and submission

The student supplied a Figma design and an HTML export. The reference is kept in design/original-design.html and linked above. The requirements allow an exported design reference, but specifically describe a Canva-to-Code workflow. Confirm with the instructor whether the supplied Figma reference is accepted; if Canva is mandatory, adapt the reference in Canva and add the resulting Canva link before submission. No Canva work or approval is claimed here.

Before submitting, add the section, actual shared public GitHub URL, confirmed roles and real per-member commits; confirm the deadline and API/design approval. ZIP the same revision that the group pushes to GitHub. No Moodle submission has been made by the assistant.

## Detailed AI-assistance disclosure

ChatGPT/Codex materially assisted with this project. It read the uploaded requirements and design export; identified the student's assigned role; planned and refined the layout; wrote the semantic HTML, external CSS, local SVG illustrations, vanilla JavaScript integration, tests and documentation; adapted the live API provider after checking current primary documentation; performed browser and automated verification; and prepared the downloadable archive and live review site. Design refinements and reusable components were also added to the supplied Figma file. Further Figma edits and final visual reinspection were limited by the connected Starter-plan tool quota; temporary capture references may remain alongside the improved layouts. Supplied font binaries and original design export were reused with their existing license/reference information.

The group must review, understand, test and adapt these AI-generated materials before submission. AI-assisted output does not establish that any named student personally implemented a particular section. Group members must record their actual contributions and be able to explain and modify every submitted section. No GitHub Copilot usage, Canva creation, instructor approval, public GitHub contribution history or Moodle submission is claimed.
