<!--
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 - Web Programming
Section: 05-P PED 379
Assignment: Midterm 2 Project
-->

# AGENTS.md — Instructions for AI Assistants

This document defines the instructions for AI assistants used during the development of Study Abroad Navigator.

## 1. Project Summary

- Project name: Study Abroad Navigator
- University: SDU University
- Course: PED 379 — Web Programming
- Section: 05-P PED 379
- Assignment: Midterm 2 Project
- Purpose: Help students explore countries for studying abroad by region and country language.
- API: https://countries.dev
- Target audience: Students planning to study abroad.

### Project Links

- GitHub repository: https://github.com/Mirastayshert/Study-Abroad-Navigator
- Live application: https://mirastayshert.github.io/Study-Abroad-Navigator/
- Figma design: https://www.figma.com/design/LC2L67ulXnC8pZwgy50NY0/Untitled?node-id=45-1020
- Exported design reference: `design/original-design.html`

## 2. Role of AI Assistants

AI assistants are used as learning, development and debugging tools.

AI assistants may:

- Suggest, write and improve code.
- Explain programming concepts.
- Identify and fix errors.
- Suggest test cases.
- Improve accessibility and responsiveness.
- Help prepare technical documentation.
- Explain API integration and validation logic.

AI assistants must not:

- Replace students' understanding of the project.
- Make academic submissions on behalf of students.
- Create false contribution records.
- Attribute AI-generated code to students without disclosure.
- Introduce unnecessary dependencies.
- Produce code that students cannot explain.
- Claim that unverified requirements have been completed.

Students are responsible for reviewing, understanding, testing and submitting the final project.

## 3. Mandatory Technical Rules

1. Use semantic HTML5.
2. Use external CSS3 in `styles.css`.
3. Use vanilla ES6+ JavaScript in `app.js` and `ai-chatbot.js`.
4. Do not use React, Bootstrap, Tailwind, jQuery or other external frameworks.
5. Do not use inline JavaScript event handlers.
6. Use `addEventListener()` for event handling.
7. Use Flexbox and CSS Grid for layouts.
8. Use media queries for responsive design.
9. Connect every form label to its corresponding input.
10. Provide descriptive alternative text for meaningful images.
11. Use `fetch()`, `async/await`, JSON parsing and `try/catch` for API communication.
12. Avoid syntax errors and unhandled runtime errors.
13. Preserve the existing visual design unless changes are approved by the team.
14. Keep the root application files and the hosted `dist/` copy synchronized.

## 4. Form and Validation Rules

The application contains a student profile form.

Required fields:

- Full name
- Email
- Preferred country language
- Region
- Monthly planning budget

Validation requirements:

- Use `event.preventDefault()` to prevent default form submission.
- Validate all required fields.
- Accept international names.
- Reject digits and invalid markup in names.
- Validate email format.
- Accept only supported language and region options.
- Validate the budget as a whole number between 100 and 20,000 USD.
- Display clear error messages next to invalid fields.
- Display a success message after valid submission.
- Do not process invalid form data.
- Keep validation logic in the testable `validateProfile()` function.

## 5. API Integration Rules

API provider:

https://countries.dev

Endpoint:

GET /region/{region}

Requested fields:

- name
- alpha2Code
- capital
- region
- languages
- currencies
- population

Supported regions:

- Europe
- Asia
- Americas
- Africa
- Oceania

API requirements:

- Build request URLs using `buildApiUrl()`.
- Validate region values before sending requests.
- Use HTTPS.
- Use asynchronous requests.
- Parse JSON responses.
- Normalize API data using `normalizeCountry()`.
- Handle missing optional data.
- Handle malformed responses.
- Use a 12-second request timeout.
- Cancel outdated requests.
- Ignore outdated responses.
- Handle loading, success, empty and error states.
- Provide a retry option when a request fails.

Only the selected region is sent to the API. Personal profile information must not be included in API requests.

## 5b. AI Chat Rules

The application contains an AI Study Abroad Advisor chat in `ai-chatbot.js`.

- Use `fetch()`, `async/await` and `try/catch` for every request.
- Load the key and model from `window.ENV` (`env.js`) only when the page runs locally.
- Show answers with `textContent`, never with `innerHTML`.
- Show a clear message for a missing key, a rejected key (400, 401, 403), rate limits (429), server errors and network errors.
- The system prompt must keep the assistant on topic: countries, universities, programs, tuition, scholarships, living costs and student visas.
- The assistant must remind students to verify deadlines and rules on official websites.
- Keep the Gemini model name configurable through `AI_MODEL` because Google retires old models.

## 6. Security and Privacy Rules

- Never commit passwords, API keys or access tokens.
- The Gemini API key belongs only in `env.js`, which is ignored by Git. Use `env.example.js` (placeholder only) as the template.
- Never paste a real key into `README.md`, `AGENTS.md`, source files, commits or chat messages that will be shared.
- Do not add a key to any file that is deployed to GitHub Pages or included in the Moodle ZIP.
- The AI chat may send only the student's question and the region, language and budget as context. Never send the name or email.
- Do not expose personal profile information.
- Do not send names, email addresses or budgets to the API.
- Validate user input before processing it.
- Use `textContent` or safe DOM methods for displaying API data.
- Avoid unsafe `innerHTML` usage with external data.
- Use `rel="noopener noreferrer"` for external links where appropriate.
- Do not introduce third-party trackers without team approval.
- Do not upload private development metadata or temporary files.

The current countries.dev API does not require an API key. The Gemini API used by the AI chat does require one (see above).

## 7. Code Style and Source File Headers

Every team-authored source file must contain the required project header using the appropriate comment syntax.

Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras

Student IDs: 240116006; 240116073; 240116014

Course: PED 379 — Web Programming

Section: 05-P PED 379

Assignment: Midterm 2 Project

Code style requirements:

- Use consistent indentation.
- Use descriptive variable and function names.
- Keep functions readable and organized.
- Avoid unnecessary code duplication.
- Add comments where explanations are useful.
- Preserve existing functionality when making changes.
- Write code comments and documentation in English.

## 8. Testing Rules

Automated tests are stored in:

`tests/app.test.cjs`

Run the tests using:

```bash
node --test tests/app.test.cjs
```

The automated tests cover:

- Valid international names.
- Required form fields.
- Invalid names and markup.
- Invalid email addresses.
- Budget boundaries.
- Unsupported dropdown values.
- API request URL construction.
- Missing API fields.
- Malformed API data.
- Language filtering.
- Country sorting.

Recorded test result:

- Total tests: 11
- Passed: 11
- Failed: 0

All tests must be run again after functional changes.

Students must review and test AI-assisted code before accepting it.

## 9. Accessibility and Responsiveness

Preserve the following accessibility features:

- Semantic HTML landmarks.
- Skip navigation link.
- Visible form labels.
- Descriptive alternative text.
- `aria-invalid` attributes.
- `aria-live` status messages.
- `aria-busy` loading states.
- Keyboard navigation.
- Accessible mobile navigation.
- Accessible country detail dialogs.
- Reduced-motion support.

Check the application at desktop, tablet and mobile screen widths.

## 10. Git and GitHub Workflow

The public GitHub repository is:

https://github.com/Mirastayshert/Study-Abroad-Navigator

Team members must:

1. Clone or update the repository before editing.
2. Configure their own Git author information.
3. Make meaningful changes to their assigned project areas.
4. Review and test their changes.
5. Commit their own work using descriptive commit messages.
6. Push their changes to GitHub.
7. Resolve conflicts carefully without removing teammates' work.

AI assistants must not fabricate commits or impersonate team members.

Contribution history:

https://github.com/Mirastayshert/Study-Abroad-Navigator/commits/main/

## 11. Responsible AI Use Workflow

1. The student describes the task.
2. The AI assistant suggests an implementation.
3. The student reviews and understands the suggested code.
4. The student tests the implementation.
5. The student corrects or improves the implementation if necessary.
6. The student commits the actual changes.
7. AI assistance is documented in README.md.

Every team member must be able to explain and modify the submitted code during the individual oral defense.

## 12. AI Tools Used

| AI Tool | Purpose |
| --- | --- |
| ChatGPT (OpenAI) | Code generation, HTML/CSS and JavaScript assistance, debugging, test generation and documentation |
| Claude (Anthropic) | Debugging and redesigning the AI chat, keeping the API key private, and updating README.md and AGENTS.md |
| Google Gemini API | Product feature: the in-app AI Study Abroad Advisor chat |

The team must verify that all listed tools reflect actual usage.

AI tool approval must be confirmed according to the course requirements.

## 13. Project Structure

- `index.html` — Semantic HTML structure.
- `styles.css` — External styling and responsive design.
- `app.js` — JavaScript validation, API and application logic.
- `ai-chatbot.js` — AI chat widget and Gemini API integration.
- `env.example.js` — Template for the private `env.js` (placeholder key only).
- `env.js` — Private API key file, local only, ignored by Git.
- `README.md` — Project documentation.
- `AGENTS.md` — AI assistant instructions.
- `assets/` — Local images, illustrations and fonts.
- `design/` — Original exported design reference.
- `dist/` — Hosted application copy.
- `scripts/` — Project preparation scripts.
- `tests/` — Automated JavaScript tests.
- `.gitignore` — Git exclusion rules.

Keep documentation consistent with the actual submitted files.

## 14. Deployment and Submission Rules

- Maintain a public GitHub repository.
- Preserve the working GitHub Pages deployment.
- Test the application before submission.
- Verify the required project headers.
- Verify all team member contributions.
- Prepare the five-minute group presentation.
- Create the Moodle ZIP from the final GitHub revision.
- Exclude credentials, private metadata and temporary files.

## 15. Language and Tone

Use clear and professional English in all source code comments, documentation and interface messages.

The application is an educational research starting point, not an official university admissions or financial planning service.