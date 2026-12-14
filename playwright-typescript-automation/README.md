# Playwright + TypeScript Test Automation

UI and API test automation using **Playwright** and **TypeScript**, with the Page Object Model, custom fixtures and a GitHub Actions pipeline.

## What it tests

**UI** — [Sauce Demo](https://www.saucedemo.com), a public demo shop
- Login, locked-out users and wrong passwords
- Session checks: protected pages can't be opened without logging in, and logout really ends the session
- Cart and full checkout flow, plus form validation

**API** — [Restful Booker](https://restful-booker.herokuapp.com), a public practice API
- Token-based authentication
- Access control: updates and deletes are rejected without a token or with an invalid one
- Create, read, update and delete bookings, and error responses

## Project structure

```
pages/        Page objects (LoginPage, InventoryPage, CheckoutPage)
fixtures/     Custom fixtures, including a ready logged-in state
utils/        BookingClient wrapper for the API
data/         Test users and test data
tests/ui/     UI tests
tests/api/    API tests
.github/      CI workflow
```

## Run it

```bash
npm install
npx playwright install chromium
npm test              # everything
npm run test:smoke    # @smoke tests only
npm run test:ui       # UI only
npm run test:api      # API only
npm run report        # open the HTML report
```

## CI and quality gates

- **Pull requests:** only `@smoke` tests run, as a fast gate before merge.
- **Push to main:** the full regression suite runs.
- The HTML report is uploaded as a build artifact on every run, pass or fail.

## Notes

- Restful Booker is a shared public sandbox that resets often, so each test creates its own data instead of relying on existing bookings.
- Restful Booker returns `201` for a successful delete, and `200` with `"Bad credentials"` for a failed login. The tests assert on that real behaviour.
