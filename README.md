# Elina Marī Maksimova — Final Task: E-commerce Shopping Flow

Playwright + TypeScript test suite for https://automationexercise.com

## Setup
```bash
npm ci
npx playwright install chromium
```

## Run tests
```bash
npm test                    # runs the automation-exercise project locally
npm run allure:generate     # builds the Allure report
npm run allure:open         # opens it
```

## Project structure
| Path | Contents |
|---|---|
| `src/pages/automationExercise/` | Page Objects |
| `src/components/` | Header and Footer components |
| `src/fixtures/authenticatedShopPage.ts` | Fixture that registers a user via the UI and deletes it after the test |
| `src/utils/shopApiClient.ts` | Typed API helper |
| `src/utils/newUserDetails.ts` | `generateUser()` for dynamic test data |
| `tests/finalTask.spec.ts` | All 10 test cases |
| `.github/workflows/playwright.yml` | CI pipeline |

## Known defects
These tests keep their strict assertions and are marked with `test.fail()`:

| Test | Defect |
|---|---|
| TC-SHOP-001 | The order confirmation page shows no order ID; it is only in the URL (`/payment_done/<id>`). |
| TC-SHOP-002 | Searching "dress" also returns "Sleeves Top and Short - Blue & Pink". |
| TC-SHOP-007 | API search for "top" returns products whose names do not contain "top". |

## Tests passing locally
![local_test_allure_report.png](local_test_allure_report.png)

## Notes
- **Product grid wait:** The products page is rendered on the server and does not call `/api/productsList` in the browser (checked in DevTools → Network). Waiting for that response would only time out, so `ProductsPage.open()` uses `waitForResponse` on the `/products` page response instead, then waits for the first product card to be visible.
- **Site load:** the site sometimes returns a "heavy load" HTML page. The workers are limited and API calls retry, to keep runs stable.