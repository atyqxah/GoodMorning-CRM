# GoodMorning CRM - Testing Guide

## Quick Start

### Install and Run Tests

```bash
# Install dependencies
npm install --legacy-peer-deps

# Install Playwright browsers
npx playwright install chromium

# Run all tests
npm run test:e2e

# Run tests with UI
npm run test:e2e:ui

# Run tests in headed mode (see browser)
npm run test:e2e:headed

# View test report
npm run test:e2e:report
```

## Test Suite Overview

This repository includes a comprehensive Playwright test suite that covers all user interactions and workflows in the GoodMorning CRM application.

### Test Coverage

- ✅ **Authentication Flow**: Landing, Login, Registration, OTP Verification
- ✅ **Dashboard & Navigation**: Home page, Bottom navigation, Menu navigation
- ✅ **Upload Receipt**: Form validation, File upload, Submission
- ✅ **Point Shop**: Browse items, View details, Category filtering
- ✅ **Shopping Cart**: Add/remove items, Quantity management, Checkout
- ✅ **Profile Management**: View/edit profile, Address book, Settings
- ✅ **End-to-End Journeys**: Complete user workflows

### Test Structure

```
tests/
├── auth/                    # Authentication tests (52 test cases)
│   ├── landing.spec.js     # Landing page (7 tests)
│   ├── login.spec.js       # Login functionality (8 tests)
│   ├── register.spec.js    # Registration (14 tests)
│   └── verify.spec.js      # OTP verification (11 tests)
├── features/               # Feature tests (65+ test cases)
│   ├── home.spec.js       # Home page (12 tests)
│   ├── upload.spec.js     # Receipt upload (13 tests)
│   ├── point-shop.spec.js # Point shop (15 tests)
│   ├── profile.spec.js    # Profile (20 tests)
│   └── cart.spec.js       # Shopping cart (21 tests)
├── e2e/                   # End-to-end journeys (7 workflows)
│   └── complete-user-journey.spec.js
└── pages/                 # Page Object Models (9 pages)
    ├── landing.page.js
    ├── login.page.js
    ├── register.page.js
    ├── verify.page.js
    ├── home.page.js
    ├── upload.page.js
    ├── point-shop.page.js
    ├── profile.page.js
    └── cart.page.js
```

## Running Tests

### All Tests

```bash
npm run test:e2e
```

### Specific Test Suites

```bash
# Run authentication tests only
npm run test:e2e:auth

# Run feature tests only
npm run test:e2e:features

# Run specific test file
npx playwright test tests/auth/login.spec.js

# Run tests matching pattern
npx playwright test --grep "TC001"
```

### Development Mode

```bash
# Run with UI mode (interactive)
npm run test:e2e:ui

# Run in debug mode
npm run test:e2e:debug

# Run in headed mode (see browser)
npm run test:e2e:headed
```

### Browser Selection

```bash
# Run on specific browser
npx playwright test --project=chromium
npx playwright test --project="Mobile Chrome"

# Run on all browsers
npx playwright test --project=chromium --project=firefox
```

## Test Reports

### HTML Report

After running tests, view the detailed HTML report:

```bash
npm run test:e2e:report
```

The report includes:
- Test results with pass/fail status
- Screenshots of failures
- Test duration and timing
- Detailed error messages

### Test Results

Results are saved to:
- `playwright-report/` - HTML report
- `test-results/` - JSON results and artifacts
- `test-results/[test-name]/` - Screenshots and traces

### Trace Viewer

View detailed execution traces for failed tests:

```bash
npx playwright show-trace test-results/[test-name]/trace.zip
```

## Test Configuration

Configuration is in `playwright.config.js`:

```javascript
{
  testDir: './tests',
  timeout: 30000,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html'], ['json'], ['list']],
  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  }
}
```

### Environment Variables

Set environment variables to customize test execution:

```bash
# Change base URL
REACT_APP_BASE_URL=http://localhost:3000 npm run test:e2e

# Run in CI mode
CI=true npm run test:e2e
```

## Test Data

### Mock Data

Tests use generated mock data to avoid interference with production:

```javascript
const { generateTestUser } = require('./tests/utils/test-helpers');

const userData = generateTestUser();
// Returns: { phone, email, name, nric, dob }
```

### Helper Functions

Available in `tests/utils/test-helpers.js`:

- `generateRandomPhone()` - Generate valid Malaysian phone number
- `generateRandomEmail()` - Generate test email address
- `generateRandomName()` - Generate test name
- `generateRandomNRIC()` - Generate valid NRIC
- `generateAdultDOB()` - Generate DOB for 18+ user
- `generateMinorDOB()` - Generate DOB for under 18 user
- `generateOTP()` - Generate 6-digit OTP

## Page Object Model

Tests follow the Page Object Model pattern for maintainability:

```javascript
// Using page object in test
test('Should login successfully', async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.enterPhoneNumber('010-12345678');
  await loginPage.clickLoginButton();
  expect(loginPage.getCurrentUrl()).toContain('/verify');
});
```

## TC015 Test Case Mapping

Detailed mapping of TC015 test cases to automated tests is in:
- `tests/TC015-MAPPING.md` - Complete test case mapping
- `tests/README.md` - Test documentation

## Writing New Tests

### Test Template

```javascript
const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup
  });

  test('TC###: Should do something', async ({ myPage }) => {
    await myPage.navigate();
    await myPage.performAction();
    expect(await myPage.verifyResult()).toBeTruthy();
  });
});
```

### Best Practices

1. **Test Independence**: Each test should run independently
2. **Clean State**: Use `beforeEach` and `afterEach` for setup/cleanup
3. **Descriptive Names**: Include TC number and clear description
4. **Page Objects**: Use page objects for all interactions
5. **Assertions**: Use meaningful assertions with clear messages
6. **Wait Strategies**: Use appropriate waits (avoid fixed timeouts)

## Debugging

### Debug Single Test

```bash
npx playwright test tests/auth/login.spec.js --debug
```

### Inspect Selectors

```bash
npx playwright codegen http://localhost:3000
```

### View Screenshots

Failed tests automatically capture screenshots in `test-results/`

### View Traces

```bash
npx playwright show-trace test-results/[test]/trace.zip
```

## CI/CD Integration

### GitHub Actions

Add to `.github/workflows/test.yml`:

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci --legacy-peer-deps
      - run: npx playwright install --with-deps chromium
      - run: npm run test:e2e
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## Troubleshooting

### Common Issues

#### Browser Not Installed

```bash
npx playwright install chromium
```

#### Test Timeout

Increase timeout in test or config:

```javascript
test.setTimeout(60000);
```

#### Authentication Issues

Ensure mock token is set:

```javascript
await page.evaluate(() => {
  localStorage.setItem('user-token', 'mock-test-token');
});
```

#### Element Not Found

Use explicit waits:

```javascript
await page.waitForSelector('button', { state: 'visible' });
```

## Performance

### Parallel Execution

Tests run in parallel by default. Configure workers:

```javascript
// playwright.config.js
workers: process.env.CI ? 1 : 4
```

### Test Isolation

Each test runs in isolated browser context for independence.

### Optimization Tips

1. Use `beforeEach` for common setup
2. Reuse page objects across tests
3. Use appropriate wait strategies
4. Run tests in parallel where possible

## Support

### Resources

- [Playwright Documentation](https://playwright.dev/)
- [Test README](tests/README.md)
- [TC015 Mapping](tests/TC015-MAPPING.md)

### Getting Help

For issues with tests:
1. Check troubleshooting section
2. Review test documentation
3. Examine failed test screenshots/traces
4. Review similar working tests

## Maintenance

### Updating Tests

When application changes:
1. Update affected page objects
2. Update test assertions
3. Update TC015 mapping
4. Run full test suite to verify

### Adding New Tests

1. Create test file in appropriate directory
2. Create/update page objects as needed
3. Map to TC015 test cases
4. Update documentation
5. Run tests to verify

## Test Metrics

Current test coverage:
- **Total Tests**: 120+ test cases
- **Page Objects**: 9 pages
- **Coverage**: ~80% of user flows
- **Execution Time**: ~5-10 minutes (parallel)

---

Last Updated: 2025-10-14
