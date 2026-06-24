# Playwright Tests - Quick Start Guide

## 🚀 One-Time Setup

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Install Playwright browsers
npx playwright install chromium
```

## ▶️ Run Tests

```bash
# Run all tests
npm run test:e2e

# Run with visual UI
npm run test:e2e:ui

# Run in headed mode (watch browser)
npm run test:e2e:headed

# View report after tests
npm run test:e2e:report
```

## 🎯 Run Specific Tests

```bash
# Authentication tests only
npm run test:e2e:auth

# Feature tests only
npm run test:e2e:features

# Specific test file
npx playwright test tests/auth/login.spec.js

# Single test case
npx playwright test --grep "TC001"
```

## 🐛 Debug Tests

```bash
# Debug mode (step through)
npm run test:e2e:debug

# Debug specific test
npx playwright test tests/auth/login.spec.js --debug
```

## 📊 Test Structure

```
tests/
├── auth/              # Login, Register, OTP (52 tests)
├── features/          # Home, Upload, Shop, Profile, Cart (65 tests)
├── e2e/              # Complete user journeys (7 workflows)
├── pages/            # Page Object Models (9 pages)
├── utils/            # Test helpers
└── fixtures/         # Test setup/teardown
```

## 📝 Available Test Scripts

| Command | Description |
|---------|-------------|
| `npm run test:e2e` | Run all tests |
| `npm run test:e2e:headed` | Run with visible browser |
| `npm run test:e2e:debug` | Run in debug mode |
| `npm run test:e2e:auth` | Run authentication tests |
| `npm run test:e2e:features` | Run feature tests |
| `npm run test:e2e:report` | View HTML report |
| `npm run test:e2e:ui` | Interactive UI mode |

## 🎨 Test Reports

After running tests:
- **HTML Report**: `playwright-report/index.html`
- **Screenshots**: `test-results/[test-name]/`
- **Traces**: `test-results/[test-name]/trace.zip`

View report:
```bash
npm run test:e2e:report
```

View trace:
```bash
npx playwright show-trace test-results/[test-name]/trace.zip
```

## 📚 Test Coverage

### Implemented Tests (120+ test cases)

✅ **Authentication (52 tests)**
- Landing page navigation (7)
- Login validation (8)
- Registration with all validations (14)
- OTP verification (11)

✅ **Features (65+ tests)**
- Home page & navigation (12)
- Receipt upload (13)
- Point shop & rewards (15)
- Profile management (20)
- Shopping cart (21)

✅ **End-to-End (7 workflows)**
- Complete user journeys
- Multi-page workflows

## 🔧 Configuration

Main config: `playwright.config.js`

Key settings:
- **Base URL**: `http://localhost:3000`
- **Timeout**: 30 seconds per test
- **Retries**: 2 on CI, 0 locally
- **Browsers**: Chromium, Mobile Chrome

## 📖 Documentation

- **Full Guide**: [TESTING.md](../TESTING.md)
- **Test Details**: [tests/README.md](README.md)
- **TC015 Mapping**: [tests/TC015-MAPPING.md](TC015-MAPPING.md)

## ⚡ Quick Examples

### Run specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project="Mobile Chrome"
```

### Run tests matching pattern
```bash
npx playwright test --grep "login"
npx playwright test --grep "TC0[0-9]{2}"
```

### Generate code
```bash
npx playwright codegen http://localhost:3000
```

## 🆘 Common Issues

### Browser not installed
```bash
npx playwright install chromium
```

### Tests timeout
```bash
# Increase timeout in playwright.config.js
timeout: 60 * 1000
```

### Port already in use
```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9
```

## ✨ Features

- ✅ Page Object Model architecture
- ✅ Independent, isolated tests
- ✅ Comprehensive test coverage
- ✅ Mock data generation
- ✅ Automatic screenshots on failure
- ✅ Trace viewer for debugging
- ✅ HTML reports with details
- ✅ Parallel test execution
- ✅ Mobile viewport testing

## 🎯 Test Organization

Tests are organized by:
1. **Authentication flow** - User onboarding
2. **Feature areas** - Specific functionality
3. **End-to-end** - Complete workflows
4. **Page objects** - Reusable page models

## 📞 Support

- Check [TESTING.md](../TESTING.md) for detailed guide
- Review [Playwright Docs](https://playwright.dev/)
- Examine test examples in `tests/` directory

---

**Quick Start Complete!** 🎉

Start testing: `npm run test:e2e`
