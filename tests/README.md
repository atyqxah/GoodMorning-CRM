# GoodMorning CRM - Playwright Test Suite

## Overview

This test suite provides comprehensive automated testing for the GoodMorning CRM frontend application using Playwright. The tests cover all user interactions, authentication flows, form validations, and business logic as specified in TC015 test case scenarios.

## Table of Contents

- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Organization](#test-organization)
- [Page Object Model](#page-object-model)
- [TC015 Test Case Mapping](#tc015-test-case-mapping)
- [Writing New Tests](#writing-new-tests)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Project Structure

```
tests/
├── auth/                      # Authentication flow tests
│   ├── landing.spec.js       # Landing page tests
│   ├── login.spec.js         # Login functionality tests
│   ├── register.spec.js      # Registration tests
│   └── verify.spec.js        # OTP verification tests
├── features/                  # Feature-specific tests
│   ├── home.spec.js          # Home page tests
│   ├── upload.spec.js        # Receipt upload tests (to be added)
│   ├── point-shop.spec.js    # Point shop tests (to be added)
│   ├── profile.spec.js       # Profile management tests (to be added)
│   └── cart.spec.js          # Shopping cart tests (to be added)
├── e2e/                       # End-to-end workflow tests (to be added)
├── integration/               # Integration tests (to be added)
├── pages/                     # Page Object Models
│   ├── landing.page.js       # Landing page POM
│   ├── login.page.js         # Login page POM
│   ├── register.page.js      # Registration page POM
│   ├── verify.page.js        # OTP verification page POM
│   ├── home.page.js          # Home page POM
│   ├── upload.page.js        # Upload page POM
│   ├── point-shop.page.js    # Point shop page POM
│   ├── profile.page.js       # Profile page POM
│   └── cart.page.js          # Cart page POM
├── components/                # Component POMs (to be added)
├── utils/                     # Test utilities
│   ├── base-page.js          # Base page object class
│   └── test-helpers.js       # Helper functions
├── fixtures/                  # Test fixtures
│   └── test-fixtures.js      # Reusable test fixtures
└── README.md                  # This file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Install dependencies:

```bash
npm install --legacy-peer-deps
```

2. Install Playwright browsers:

```bash
npx playwright install chromium
```

Or install all browsers:

```bash
npx playwright install
```

## Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run Specific Test File

```bash
npx playwright test tests/auth/landing.spec.js
```

### Run Tests in a Specific Directory

```bash
npx playwright test tests/auth/
```

### Run Tests in Headed Mode (see browser)

```bash
npx playwright test --headed
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

### Run Tests on Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project="Mobile Chrome"
```

### View Test Report

After running tests, view the HTML report:

```bash
npx playwright show-report
```

## Test Organization

### Test Categories

1. **Authentication Tests** (`tests/auth/`)
   - Landing page navigation
   - Login functionality
   - Registration with validation
   - OTP verification

2. **Feature Tests** (`tests/features/`)
   - Home page functionality
   - Receipt upload workflow
   - Point shop and rewards
   - Profile management
   - Shopping cart operations

3. **End-to-End Tests** (`tests/e2e/`)
   - Complete user journeys
   - Multi-page workflows

4. **Integration Tests** (`tests/integration/`)
   - API integration tests
   - Component integration

## Page Object Model

The test suite follows the Page Object Model (POM) pattern for maintainability:

### Base Page Object

All page objects extend `BasePage` which provides common methods:

```javascript
const BasePage = require('../utils/base-page');

class MyPage extends BasePage {
  constructor(page) {
    super(page);
    this.selectors = {
      // Define selectors here
    };
  }
  
  // Page-specific methods
}
```

### Using Page Objects in Tests

```javascript
const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');

test('My test', async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.enterPhoneNumber('010-12345678');
  await loginPage.clickLoginButton();
  expect(loginPage.getCurrentUrl()).toContain('/verify');
});
```

## TC015 Test Case Mapping

### Authentication Flow

| Test Case | Test File | Test Name | Description |
|-----------|-----------|-----------|-------------|
| TC001 | `auth/landing.spec.js` | TC001 | Landing page display |
| TC002 | `auth/landing.spec.js` | TC002 | Carousel navigation |
| TC003 | `auth/landing.spec.js` | TC003 | Get Started button |
| TC008 | `auth/login.spec.js` | TC008 | Login page display |
| TC009 | `auth/login.spec.js` | TC009-TC011 | Phone validation |
| TC016 | `auth/register.spec.js` | TC016 | Registration form display |
| TC017-TC021 | `auth/register.spec.js` | TC017-TC029 | Form field validations |
| TC030 | `auth/verify.spec.js` | TC030-TC040 | OTP verification |

### Dashboard & Navigation

| Test Case | Test File | Test Name | Description |
|-----------|-----------|-----------|-------------|
| TC041 | `features/home.spec.js` | TC041 | Home page display |
| TC042 | `features/home.spec.js` | TC042 | Points balance |
| TC043 | `features/home.spec.js` | TC043 | Tier information |
| TC044-TC046 | `features/home.spec.js` | TC044-TC052 | Navigation features |

### Additional Test Cases

Additional test cases for upload, point shop, profile, cart, and other features will be documented as they are implemented.

## Writing New Tests

### Test Template

```javascript
/**
 * [Feature] Tests
 * 
 * Description of what this test file covers.
 * 
 * TC015 Mapping:
 * - TCXXX: Description
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');

test.describe('[Feature Name]', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
  });

  test('TCXXX: Should [expected behavior]', async ({ myPage }) => {
    // Arrange
    await myPage.navigate();
    
    // Act
    await myPage.performAction();
    
    // Assert
    expect(await myPage.verifyResult()).toBeTruthy();
  });
});
```

### Page Object Template

```javascript
/**
 * [Page Name] Page Object Model
 * 
 * Description of the page.
 * Maps to: src/pages/[FileName].js
 * 
 * TC015 Test Cases Covered:
 * - TCXXX: Description
 */

const BasePage = require('../utils/base-page');

class MyPage extends BasePage {
  constructor(page) {
    super(page);
    this.selectors = {
      // Define selectors
    };
  }

  async navigate() {
    await this.goto('/my-page');
  }

  // Add page-specific methods
}

module.exports = MyPage;
```

## Best Practices

### Test Independence

- Each test should be independent and not rely on other tests
- Use `beforeEach` for test setup
- Clean up state in `afterEach`

### Selector Strategy

1. Prefer semantic selectors (role, text, label)
2. Use test IDs when available
3. Avoid brittle selectors (deep CSS paths)
4. Keep selectors in page objects

### Assertions

- Use meaningful assertion messages
- Verify both positive and negative cases
- Test edge cases and error handling

### Mock Data

- Use helper functions to generate test data
- Don't use production data
- Ensure data cleanup after tests

### Test Naming

- Use descriptive test names
- Include TC number from TC015 mapping
- Follow pattern: "Should [expected behavior]"

## Troubleshooting

### Common Issues

#### Test Timeout

Increase timeout in `playwright.config.js`:

```javascript
timeout: 60 * 1000,
```

#### Element Not Found

- Check if element is visible before interacting
- Use `waitForSelector` when needed
- Verify selector is correct

#### Authentication Issues

- Ensure token is set in localStorage
- Check if authentication is required for the page
- Mock authentication in `beforeEach`

#### Browser Not Installed

```bash
npx playwright install chromium
```

### Debug Mode

Run tests in debug mode to step through:

```bash
npx playwright test --debug
```

### Screenshots

Screenshots are automatically captured on failure and saved to `test-results/`.

### Trace Viewer

View detailed test traces:

```bash
npx playwright show-trace test-results/[test-name]/trace.zip
```

## Configuration

Test configuration is in `playwright.config.js`. Key settings:

- `baseURL`: Application URL
- `timeout`: Test timeout
- `retries`: Number of retries on CI
- `workers`: Parallel test execution
- `projects`: Browser configurations

## Contributing

When adding new tests:

1. Follow the existing structure
2. Create page objects for new pages
3. Map tests to TC015 test cases
4. Update this README with new mappings
5. Add comments and documentation
6. Ensure tests are independent

## Support

For issues or questions:

- Check the troubleshooting section
- Review Playwright documentation: https://playwright.dev/
- Review existing tests for examples

## License

This test suite is part of the GoodMorning CRM project.
