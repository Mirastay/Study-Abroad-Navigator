<!--
Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
Student IDs: 240116006; 240116073; 240116014
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
-->
# Verification record

Verification performed on 25 November 2026. Tests use dummy profile values, not a stored student profile.

| Check | Observed result |
| --- | --- |
| app.js syntax | `node --check app.js` passed |
| Automated logic checks | 11 of 11 built-in Node tests passed |
| Empty form submission | Name, email and budget custom messages appeared; no API request or page navigation |
| Successful search: Europe / Any language | Real API returned 53 records during this check; cards rendered dynamically |
| Europe / German | Real API returned 7 matches during this check; country-language filter applied |
| Sorting | A–Z and Z–A order visibly changed |
| Germany details | Dialog showed capital, language, currency and API population; Escape closed it |
| Europe / Japanese | Empty-result message and Edit profile action displayed |
| Loading | Loading text and skeleton cards appeared during live requests |
| Request failure | Controlled QA fetch rejection showed error, no country cards and Try again |
| Retry under continued failure | Repeated error was handled; entered profile remained available |
| Show more | Live Europe search initially showed 8 of 53 cards; clicking showed 16 of 53 |
| FAQ | Native details expanded and displayed the corresponding answer |
| Mobile navigation | Menu opened, expanded state changed, link navigation closed menu |
| Responsive overflow | Checked exact CSS widths 320, 390, 768, 1024 and 1440px; document scroll width equaled viewport width at every size |
| Keyboard/privacy | Escape closes dialog; explicit labels and error links; URL remained free of personal inputs on valid submission |
| Runtime console | No app-origin script errors after fixes; unrelated browser-extension metadata logs were excluded |

Country counts are observations from the test response, not fixed application expectations. The provider can update its dataset.

Responsive checks used same-origin iframe viewports to trigger the real CSS media queries. This is a desktop browser check of mobile layout, not a claim of physical iPhone/Android device testing.

The intentional network-failure override and viewport harness were temporary QA pages and are excluded from the deliverable and hosted application. No sample data was substituted for a failed live API call.

## Reproduce manually

1. Start Live Server; resize through 320, 390, 768, 1024 and wide desktop sizes.
2. Submit empty fields, malformed email, a one-letter name, negative budget and a decimal budget.
3. Enter a valid dummy profile. Choose Europe + German for a small successful result set.
4. Choose Europe + Japanese for an empty result.
5. Use DevTools Network Offline, submit again, and check the error and retry. Turn the network back on and retry.
6. Test tab order, labels, Enter/Space on FAQ, Escape on dialog/menu, sorting and Show more.
7. Reload: profile values are not restored by application storage. Browser autofill behavior is controlled by the user's browser.

## Figma handoff

The existing Figma file contains an improved desktop layout (node 45:1020), a mobile layout (node 45:1408), native text/vector layers and reusable country-card, input, FAQ, benefit and route-step components. Source captions and per-country values were verified through the component properties. A composition screenshot identified layout issues which were then corrected, including card sizing and component overrides. The ribbon lettering was restored as vector outlines.

Final Figma screenshot verification and cleanup of the two temporary capture references were blocked by the Starter-plan MCP call quota. Browser fallback could not display Figma because WebGL is unavailable in that browser. The final browser-rendered website is independently tested; the Figma handoff should receive a final visual review in the user's normal Figma application.
