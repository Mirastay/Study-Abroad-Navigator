<!--
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 - Web Programming
Section: 05-P PED 379
Assignment: Midterm 2 Project
-->

# Study Abroad Navigator

An educational and responsive web application that helps students explore countries for studying abroad by region and country language using live data from a public REST API.

## Project Information

| Item | Information |
| --- | --- |
| University | SDU University |
| Course | PED 379 — Web Programming |
| Section | 05-P PED 379 |
| Assignment | Midterm 2 Project |
| Project Name | Study Abroad Navigator |
| Group Size | 3 students |

## Project Links

| Resource | Link |
| --- | --- |
| Public GitHub Repository | [GitHub Repository](https://github.com/Mirastayshert/Study-Abroad-Navigator) |
| Live Application | [Open Website](https://mirastayshert.github.io/Study-Abroad-Navigator/) |
| Figma Design | [View Figma Design](https://www.figma.com/design/LC2L67ulXnC8pZwgy50NY0/Untitled?node-id=45-1020) |
| Exported Design Reference | [Original Design](design/original-design.html) |
| Commit History | [View Commits](https://github.com/Mirastayshert/Study-Abroad-Navigator/commits/main/) |
| Contributors | [View Contributors](https://github.com/Mirastayshert/Study-Abroad-Navigator/graphs/contributors) |

## Table of Contents

1. Project Concept
2. Target Users
3. Main Features
4. Technology Stack
5. Project Structure
6. Installation and Setup
7. API Integration
8. Client-Side Form Validation
9. Testing
10. Security and Privacy
11. Accessibility and Responsive Design
12. Group Members and Individual Roles
13. AI Usage Disclosure
14. Requirements Checklist
15. Known Limitations
16. GitHub Workflow
17. Deployment
18. Presentation
19. Final Submission

## 1. Project Concept

Choosing a country to study in is an important decision, and many students do not know where to start.

Study Abroad Navigator provides a simple and interactive starting point for exploring countries based on student preferences.

The user completes a short profile containing:

- Full name
- Email address
- Preferred country language
- Region
- Monthly planning budget

The application retrieves live country information from a public REST API and displays countries matching the selected region and language.

The application provides information such as:

- Country name
- Capital city
- Region
- Languages
- Currencies
- Population

The application is designed as an educational research tool rather than an official university admissions or cost comparison service.

## 2. Target Users

- Students planning to study abroad.
- Students exploring international education opportunities.
- Students interested in particular countries or languages.
- Users looking for basic country information without registration.

## 3. Main Features

### Interactive Student Profile

Users can enter their personal preferences through a responsive profile form.

### Client-Side Validation

JavaScript validates all required fields before processing the form.

The application displays:

- Individual field errors.
- An accessible error summary.
- A success message after valid submission.

### Live REST API Integration

Country information is retrieved dynamically using:

- `fetch()`
- `async/await`
- JSON parsing
- `try/catch`
- `AbortController`

### AI Study Abroad Advisor (Chat)

A floating chat widget lets students ask questions about universities, tuition, scholarships and student visas.

- Implemented in `ai-chatbot.js` with `fetch()`, `async/await` and `try/catch`.
- Uses the Google Gemini API (model configurable in `env.js`).
- Shows a typing indicator while waiting and clear messages for missing keys, rejected keys, rate limits and network errors.
- Suggested-question buttons and an "Ask AI" button in the country dialog start a conversation quickly.
- The API key is stored in `env.js`, which is excluded from GitHub. On the public website the chat is disabled and explains why.

### Dynamic Country Results

Country cards are generated dynamically using DOM manipulation and HTML templates.

The application supports:

- Region selection.
- Language filtering.
- Alphabetical sorting from A–Z.
- Reverse alphabetical sorting from Z–A.
- Loading additional country results.

### Country Details

Users can view additional country information through an interactive country detail dialog.

The dialog also provides a Google Maps link.

### Application States

The application supports four visible states:

1. Loading
2. Success
3. Empty results
4. Error

Failed API requests provide a retry option.

### Example Destinations

The interface includes example destination cards:

- Germany
- Poland
- Türkiye
- Czechia

Example cards are separate from live API results.

### Responsive Design

The interface adapts to desktop, tablet and mobile screen sizes.

## 4. Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure |
| CSS3 | Styling and visual design |
| Flexbox | Flexible component layouts |
| CSS Grid | Responsive grid layouts |
| JavaScript ES6+ | Application functionality |
| REST API (countries.dev) | Live country information |
| REST API (Google Gemini) | AI Study Abroad Advisor chat |
| JSON | API response format |
| Figma | Original visual design reference |
| Node.js | Automated testing |
| Git | Version control |
| GitHub | Repository and team collaboration |
| GitHub Pages | Live website deployment |

No external JavaScript or CSS frameworks are required.

## 5. Project Structure

```text
Study-Abroad-Navigator/
├── index.html
├── styles.css
├── app.js
├── ai-chatbot.js
├── env.example.js
├── README.md
├── AGENTS.md
├── .gitignore
├── assets/
│   ├── images/
│   └── fonts/
├── design/
│   └── original-design.html
├── dist/
├── scripts/
│   └── prepare-preview.py
└── tests/
    └── app.test.cjs
```

### File Descriptions

| File or Folder | Description |
| --- | --- |
| index.html | Main HTML structure |
| styles.css | External CSS stylesheet |
| app.js | Validation, API integration and JavaScript logic |
| ai-chatbot.js | AI chat widget and Gemini API integration |
| env.example.js | Template for the private `env.js` file (no real key) |
| env.js | Private API key file (local only, ignored by Git, never committed) |
| README.md | Project documentation |
| AGENTS.md | Instructions for AI assistants |
| assets/ | Local illustrations, images and fonts |
| design/ | Original exported design |
| dist/ | Hosted application copy |
| scripts/ | Application preparation scripts |
| tests/ | Automated JavaScript tests |
| .gitignore | Files excluded from version control |

The root application files are the primary implementation. Keep the hosted copy synchronized when necessary.

## 6. Installation and Setup

### Requirements

- A modern web browser.
- Internet connection for live API requests.
- Git for repository management.
- Node.js for automated tests.

No npm installation or build process is required. The country search needs no API key. Only the optional AI chat needs a free Gemini API key (see below).

### Clone the Repository

```bash
git clone https://github.com/Mirastayshert/Study-Abroad-Navigator.git
```

Open the project directory:

```bash
cd Study-Abroad-Navigator
```

Open the project in Visual Studio Code:

```bash
code .
```

### Run the Application

Open `index.html` in a modern browser.

For consistent local API testing, use a local HTTP server.

Option 1: VS Code Live Server extension.

Option 2: Python HTTP server:

```bash
python -m http.server 8000
```

Open:

http://localhost:8000

### Enable the AI Chat (optional, local only)

1. Create a free key in Google AI Studio: https://aistudio.google.com/apikey
2. Copy `env.example.js` and name the copy `env.js`.
3. Paste your key into `AI_API_KEY` in `env.js`.
4. Reload the page and open "Ask AI Advisor".

`env.js` is listed in `.gitignore`. Never commit it and never share your key.

### Online Version

The deployed application is available at:

https://mirastayshert.github.io/Study-Abroad-Navigator/

## 7. API Integration

### API Information

| Item | Details |
| --- | --- |
| API Provider | countries.dev |
| Base URL | https://countries.dev |
| Method | GET |
| Endpoint | /region/{region} |
| Response Format | JSON |
| API Key | Not required |

### Second API: AI Chat (Google Gemini)

| Item | Details |
| --- | --- |
| API Provider | Google Gemini API (Google AI Studio) |
| Endpoint | https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent |
| Method | POST (JSON body) |
| Default model | gemini-3.5-flash-lite (configurable with `AI_MODEL` in `env.js`) |
| API Key | Required, stored in `env.js` (not in GitHub) |
| Data sent | The student's chat question and the selected region, language and budget from the form (as context only). Name and email are never sent. |

### Supported Regions

- Europe
- Asia
- Americas
- Africa
- Oceania

### Requested Fields

- name
- alpha2Code
- capital
- region
- languages
- currencies
- population

### API Request Example

```text
https://countries.dev/region/europe?fields=name,alpha2Code,capital,region,languages,currencies,population
```

### API Workflow

1. The user completes the profile form.
2. JavaScript validates the input.
3. `buildApiUrl()` creates the request URL.
4. `fetch()` sends an asynchronous HTTPS request.
5. The application parses the JSON response.
6. `normalizeCountry()` validates and normalizes country data.
7. `matchCountries()` filters countries by language.
8. Country cards are rendered dynamically.
9. Users can sort results using `sortCountries()`.

### Error Handling

The application handles:

- Failed network requests.
- API errors.
- Empty results.
- Missing optional fields.
- Invalid response data.
- Request timeouts.
- Outdated API responses.

A 12-second timeout and request cancellation are used to manage API requests.

## 8. Client-Side Form Validation

The application uses custom JavaScript validation.

The default form submission is prevented using:

```javascript
event.preventDefault();
```

Validation is performed before API requests are made.

| Field | Validation Rule |
| --- | --- |
| Full Name | At least 2 letters and a maximum of 80 characters |
| Email | Valid email format, maximum 254 characters |
| Country Language | Must be a supported option |
| Region | Must be one of the supported regions |
| Monthly Budget | Whole number between 100 and 20,000 USD |

Names can contain international letters, spaces, dots, apostrophes and hyphens.

Invalid input produces clear error messages.

Valid input produces a success message and starts the country search.

The `validateProfile()` function contains the main testable validation logic.

## 9. Testing

### Automated Testing

The application uses the Node.js built-in test runner.

Test file:

```text
tests/app.test.cjs
```

Run the tests:

```bash
node --test tests/app.test.cjs
```

### Test Coverage

| No. | Test Description | Result |
| --- | --- | --- |
| 1 | Valid profile and international names | Passed |
| 2 | Empty profile and required fields | Passed |
| 3 | Invalid names, digits and markup | Passed |
| 4 | Invalid email addresses | Passed |
| 5 | Budget boundaries and invalid amounts | Passed |
| 6 | Unsupported dropdown values | Passed |
| 7 | API request privacy and URL validation | Passed |
| 8 | Missing optional API fields | Passed |
| 9 | Malformed required API data | Passed |
| 10 | Language filtering and empty results | Passed |
| 11 | Sorting without modifying original data | Passed |

### Recorded Test Results

```text
Tests:     11
Passed:    11
Failed:     0
Cancelled:  0
Skipped:    0
```

All 11 automated tests passed during the recorded test run.

### Manual Testing

The deployed GitHub Pages website has been opened successfully in a browser, and basic functionality was reported to work.

The following items should be checked again before final submission:

- Form submission.
- Invalid form inputs.
- Live API requests.
- Language filtering.
- Sorting.
- Country detail dialog.
- Loading and error states.
- Mobile layout.
- Keyboard navigation.
- Browser console errors.

## 10. Security and Privacy

The project follows basic client-side security and privacy practices.

- The countries.dev API does not require a key.
- The Gemini API key for the AI chat is stored only in `env.js`, which is excluded by `.gitignore` and is not committed to GitHub.
- `env.example.js` contains a placeholder instead of a real key.
- Keys used in front-end JavaScript can be read by anyone who opens the page, so the chat is disabled on the public website and works only when the project is run locally.
- The Moodle ZIP must not contain `env.js` with a real key.
- Personal profile data is not included in API requests.
- Only the selected region is sent as a user preference to the API.
- Input values are validated before use.
- API responses are checked before rendering.
- External data is displayed using safe DOM methods.
- Unsafe HTML injection is avoided.
- External links use appropriate security attributes.
- Passwords and access tokens must not be committed.

The application does not require users to create an account.

## 11. Accessibility and Responsive Design

The application includes:

- Semantic HTML5 landmarks.
- Accessible form labels.
- Descriptive alternative text.
- Skip navigation link.
- Keyboard navigation.
- Accessible status messages.
- ARIA attributes.
- Mobile navigation.
- Responsive layouts.
- Reduced-motion support.

Responsive layouts are implemented using Flexbox, CSS Grid and media queries.

Supported responsive breakpoints include:

- 1150px
- 900px
- 640px
- 375px

The visual implementation is based on the supplied Figma design and exported HTML reference.

## 12. Group Members and Individual Roles

| Member | Student ID | Assigned Responsibility |
| --- | --- | --- |
| Kani Mariyam | 240116006 | Design translation, HTML, CSS and responsive layouts |
| Kaimalova Yasmin | 240116073 | JavaScript functionality, validation, filtering and testing |
| Tolbasy Miras | 240116014 | API integration, GitHub management, deployment and documentation |

The listed responsibilities describe the proposed division of work and must be confirmed by the team.

### Mariyam — Design and Front-End

Responsibilities:

- Visual design reference.
- Semantic HTML structure.
- External CSS styling.
- Responsive layouts.
- Form and component styling.
- Review of AI-assisted front-end code.

### Yasmin — JavaScript and Testing

Responsibilities:

- Client-side form validation.
- JavaScript event handling.
- Country filtering and sorting.
- Dynamic DOM rendering.
- Reviewing and testing JavaScript functionality.

### Miras — API, GitHub and Documentation

Responsibilities:

- Reviewing API integration.
- API error handling and testing.
- Managing the public GitHub repository.
- Configuring GitHub Pages.
- Updating project headers.
- Maintaining README.md and AGENTS.md.
- Preparing the final submission.

### Shared Responsibilities

All team members are responsible for:

- Reviewing the complete codebase.
- Testing the application.
- Understanding AI-assisted code.
- Making meaningful individual contributions.
- Preparing the group presentation.
- Participating in the individual oral defense.

### Contribution Evidence

GitHub commit history:

https://github.com/Mirastayshert/Study-Abroad-Navigator/commits/main/

GitHub contributors:

https://github.com/Mirastayshert/Study-Abroad-Navigator/graphs/contributors

Repository setup, deployment and documentation commits by Miras have been verified.

Individual contributions from all three members must be confirmed through the final commit history before submission.

## 13. AI Usage Disclosure Statement

AI tools were used to support project development, debugging, testing, learning and documentation.

### AI Tools

| Tool | Purpose |
| --- | --- |
| ChatGPT (OpenAI) | HTML, CSS and JavaScript assistance, code generation, debugging, explanations, automated tests and documentation |
| Claude (Anthropic) | Debugging the AI chat (wrong script file name, a CSS block nested inside a media query, outdated Gemini model name), redesigning the chat widget, improving chat error messages, moving the API key out of the public site, and updating README.md and AGENTS.md |
| Google Gemini API | Runs inside the application as the AI Study Abroad Advisor chat (this is a product feature, not a development tool) |

The team must ensure that this list accurately represents the tools actually used.

AI assistant instructions are documented in:

[AGENTS.md](AGENTS.md)

### AI-Assisted Work

AI assistance included:

- Suggesting project structure.
- Translating design requirements into code.
- Generating and improving HTML and CSS.
- Generating and debugging JavaScript.
- Explaining client-side validation.
- Supporting API integration.
- Generating automated test cases.
- Improving accessibility.
- Drafting technical documentation.
- Explaining Git and GitHub workflows.

[TEAM: add here who wrote the first version of the chat code and which tool or tutorial you used.]

The initial JavaScript implementation was AI-generated and supplied for student review, testing and further development.

### Student Responsibilities

Students are responsible for:

- Selecting and understanding the project concept.
- Reviewing generated code.
- Testing application functionality.
- Making their own meaningful improvements.
- Managing their actual GitHub contributions.
- Understanding the final implementation.
- Explaining the code during the oral defense.

AI-generated code must not be presented as independently written student work without appropriate disclosure.

Approval of the AI tools used must be confirmed according to the instructor's requirements.

## 14. Requirements Checklist

| Requirement | Status |
| --- | --- |
| Semantic HTML5 | Implemented |
| External CSS3 | Implemented |
| Vanilla JavaScript | Implemented |
| Flexbox and CSS Grid | Implemented |
| Responsive media queries | Implemented |
| Accessible form labels | Implemented |
| Client-side form validation | Implemented |
| event.preventDefault() | Implemented |
| Custom error messages | Implemented |
| Successful submission state | Implemented |
| REST API integration | Implemented |
| fetch() and async/await | Implemented |
| JSON parsing and error handling | Implemented |
| Loading, success, empty and error states | Implemented |
| Dynamic DOM rendering | Implemented |
| Automated testing | 11/11 passed |
| Required source file headers | Updated |
| Section number | 05-P PED 379 |
| README.md | Included |
| AGENTS.md | Included |
| AI usage disclosure | Included |
| AI chat (Gemini API) | Implemented (local only, key not committed) |
| API key kept out of GitHub | Implemented (`env.js` ignored, `env.example.js` provided) |
| Public GitHub repository | Published |
| GitHub Pages website | Published |
| Figma design reference | Included |
| Exported HTML design reference | Included |
| Individual team member commits | Final verification required |
| Instructor approval of API and topic | Confirmation required |
| Instructor approval of AI tools | Confirmation required |
| Acceptance of Figma/export instead of Canva | Confirmed by the instructor |
| Submission deadline | Confirmation required |
| Five-minute presentation | Preparation required |
| Final Moodle ZIP | Required before submission |

## 15. Known Limitations

- Country languages do not necessarily represent the language of university courses.
- The application does not provide university admission information.
- The monthly budget is a planning preference.
- The application does not filter countries by tuition fees or living costs.
- Country information depends on the availability of the external API.
- Internet access is required for live country results.
- The AI chat needs a personal Gemini API key and works only locally; it is disabled on the public GitHub Pages site to keep the key private.
- AI answers can be inaccurate. Students must verify deadlines, fees and visa rules on official university and government websites.
- API information may change over time.

Study Abroad Navigator is intended as a starting point for further independent research.

## 16. GitHub Workflow

The project uses Git and GitHub for version control and collaboration.

### Update the Local Repository

```bash
git pull origin main
```

### Check Changes

```bash
git status
```

### Stage Modified Files

```bash
git add index.html styles.css app.js
```

Stage only the files actually changed.

### Create a Commit

```bash
git commit -m "Describe the actual changes"
```

### Push Changes

```bash
git push
```

### Check Contribution History

```bash
git shortlog -sn --all
```

Every team member must use their own Git identity and make genuine contributions.

Do not commit temporary files, private metadata or credentials.

## 17. Deployment

The application is hosted using GitHub Pages.

Deployment configuration:

| Setting | Value |
| --- | --- |
| Source | Deploy from a branch |
| Branch | main |
| Folder | / (root) |
| Hosting | GitHub Pages |

Live website:

https://mirastayshert.github.io/Study-Abroad-Navigator/

Public repository:

https://github.com/Mirastayshert/Study-Abroad-Navigator

The application must be checked after deployment updates.

## 18. Presentation

The planned five-minute presentation involves all three team members.

| Presenter | Topic | Duration |
| --- | --- | --- |
| Mariyam | Project concept, design, HTML and CSS | 1 minute 30 seconds |
| Yasmin | JavaScript, validation, filtering and sorting | 1 minute 30 seconds |
| Miras | API, testing, GitHub, deployment and conclusion | 2 minutes |

Total duration: 5 minutes.

The presentation should include:

- Project purpose.
- Target audience.
- Original design reference.
- Main technologies.
- Live application demonstration.
- Form validation.
- API integration.
- Test results.
- Team contributions.
- Responsible AI use.

## 19. Final Submission

Before submitting the project:

1. Confirm the instructor's outstanding requirements.
2. Verify all student names and IDs.
3. Verify the section number.
4. Confirm the actual team roles.
5. Verify individual GitHub contributions.
6. Run all automated tests.
7. Test the live application.
8. Synchronize the final application files.
9. Push the final changes to GitHub.
10. Create the ZIP archive from the same final GitHub revision.
11. Submit the ZIP archive through Moodle.
12. Prepare for the group presentation and individual oral defense.

---

Study Abroad Navigator

SDU University

PED 379 — Web Programming

Section: 05-P PED 379

Midterm 2 Project