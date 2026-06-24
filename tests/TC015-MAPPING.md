# TC015 Test Case Mapping Document

## Overview

This document maps the TC015 GoodMorning CRM Test Case Scenarios to the automated Playwright test scripts. Each test case from the CSV file is mapped to specific test files and test functions.

## Test Case Status Legend

- ✅ **Implemented**: Test is fully implemented and functional
- 🚧 **In Progress**: Test structure created, needs completion
- 📝 **Planned**: Test case identified, not yet implemented
- ⚠️ **Blocked**: Test blocked by dependencies or issues

## Authentication & Onboarding Flow

### Landing Page

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC001 | Landing page loads and displays correctly | ✅ | `auth/landing.spec.js` | TC001: Should display landing page with all elements | Verifies page load and visibility |
| TC002 | Carousel navigation with Next button | ✅ | `auth/landing.spec.js` | TC002: Should navigate through carousel slides | Tests slide navigation |
| TC003 | Navigate through all slides | ✅ | `auth/landing.spec.js` | TC003: Should navigate through all carousel slides | Complete carousel test |
| TC004 | Get Started button navigates to login | ✅ | `auth/landing.spec.js` | TC004: Should navigate to login when Get Started is clicked | Button functionality |
| TC005 | Log In button navigates to login | ✅ | `auth/landing.spec.js` | TC005: Should navigate to login when Log In button is clicked | Alternative login path |
| TC006 | Complete onboarding flow | ✅ | `auth/landing.spec.js` | TC006: Should complete full onboarding flow | End-to-end onboarding |
| TC007 | Carousel content verification | ✅ | `auth/landing.spec.js` | TC007: Should display carousel content correctly | Content validation |

### Login Page

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC008 | Login page displays with all elements | ✅ | `auth/login.spec.js` | TC008: Should display login page with all elements | Page structure validation |
| TC009 | Empty phone number validation | ✅ | `auth/login.spec.js` | TC009: Should validate empty phone number | Required field validation |
| TC010 | Invalid phone number format validation | ✅ | `auth/login.spec.js` | TC010: Should validate invalid phone number format | Format validation |
| TC011 | Valid phone number acceptance | ✅ | `auth/login.spec.js` | TC011: Should accept valid phone number format | Positive validation |
| TC012 | Navigate to registration page | ✅ | `auth/login.spec.js` | TC012: Should navigate to registration page | Registration link |
| TC013 | Help/hotline button display | ✅ | `auth/login.spec.js` | TC013: Should display help/hotline button | Support access |
| TC014 | Phone number persistence on error | ✅ | `auth/login.spec.js` | TC014: Should maintain phone number on validation error | UX validation |
| TC015 | Login submission with mock data | ✅ | `auth/login.spec.js` | TC015: Should handle login with mock phone number | Form submission |

### Registration Page

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC016 | Registration page display | ✅ | `auth/register.spec.js` | TC016: Should display registration page with all form fields | Complete form display |
| TC017 | Name field validation | ✅ | `auth/register.spec.js` | TC017: Should validate required name field | Required field |
| TC018 | Email field validation | ✅ | `auth/register.spec.js` | TC018: Should validate email field format | Email format validation |
| TC019 | NRIC field validation | ✅ | `auth/register.spec.js` | TC019: Should validate NRIC field | IC validation |
| TC020 | DOB validation - Minor (under 18) | ✅ | `auth/register.spec.js` | TC020: Should validate DOB field and age restriction (18+) | Age restriction |
| TC021 | DOB validation - Adult (18+) | ✅ | `auth/register.spec.js` | TC021: Should accept valid DOB (18+ years) | Age acceptance |
| TC022 | T&C checkbox validation | ✅ | `auth/register.spec.js` | TC022: Should validate T&C checkbox is required | Checkbox requirement |
| TC023 | PDPA checkbox validation | ✅ | `auth/register.spec.js` | TC023: Should validate PDPA checkbox is required | PDPA consent |
| TC024 | Complete registration with valid data | ✅ | `auth/register.spec.js` | TC024: Should complete registration with valid data | Successful registration |
| TC025 | Navigate to login from registration | ✅ | `auth/register.spec.js` | TC025: Should navigate to login from registration | Navigation link |
| TC026 | T&C and PDPA PDF links | ✅ | `auth/register.spec.js` | TC026: Should display T&C and PDPA PDF links | Document access |
| TC027 | Referral code input | ✅ | `auth/register.spec.js` | TC027: Should handle referral code input | Optional field |
| TC028 | All required fields validation | ✅ | `auth/register.spec.js` | TC028: Should validate all required fields together | Multiple validations |
| TC029 | Form clear on navigation | ✅ | `auth/register.spec.js` | TC029: Should clear form on navigation | Data cleanup |

### OTP Verification

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC030 | OTP verification page display | ✅ | `auth/verify.spec.js` | TC030: Should display OTP verification page | Page load |
| TC031 | OTP input functionality | ✅ | `auth/verify.spec.js` | TC031: Should allow OTP input | Input handling |
| TC032 | OTP submission | ✅ | `auth/verify.spec.js` | TC032: Should submit OTP for verification | Form submission |
| TC033 | Invalid OTP handling | ✅ | `auth/verify.spec.js` | TC033: Should handle invalid OTP | Error handling |
| TC034 | Resend button display | ✅ | `auth/verify.spec.js` | TC034: Should display resend button | Resend functionality |
| TC035 | Timer countdown display | ✅ | `auth/verify.spec.js` | TC035: Should display timer countdown | Timer feature |
| TC036 | Clear OTP input | ✅ | `auth/verify.spec.js` | TC036: Should clear OTP input | Input clearing |
| TC037 | 6-digit OTP input | ✅ | `auth/verify.spec.js` | TC037: Should handle 6-digit OTP input | Complete OTP |
| TC038 | Incomplete OTP rejection | ✅ | `auth/verify.spec.js` | TC038: Should reject incomplete OTP | Validation |
| TC039 | Resend OTP click | ✅ | `auth/verify.spec.js` | TC039: Should handle resend OTP click | Resend action |
| TC040 | Instruction text display | ✅ | `auth/verify.spec.js` | TC040: Should display instruction text | User guidance |

## Dashboard & Home Page

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC041 | Home page display for authenticated user | ✅ | `features/home.spec.js` | TC041: Should display home page for authenticated user | Auth check |
| TC042 | Points balance display | ✅ | `features/home.spec.js` | TC042: Should display points balance | Points info |
| TC043 | Tier information display | ✅ | `features/home.spec.js` | TC043: Should display tier information | Tier badge |
| TC044 | Navigate to upload receipt | ✅ | `features/home.spec.js` | TC044: Should navigate to upload receipt page | Upload navigation |
| TC045 | Navigate to point shop | ✅ | `features/home.spec.js` | TC045: Should navigate to point shop | Shop navigation |
| TC046 | Bottom navigation to profile | ✅ | `features/home.spec.js` | TC046: Should use bottom navigation to navigate to profile | Bottom bar |
| TC047 | Bottom navigation to upload | ✅ | `features/home.spec.js` | TC047: Should use bottom navigation to navigate to upload | Bottom bar |
| TC048 | Shop items display | ✅ | `features/home.spec.js` | TC048: Should display shop items or rewards | Item listing |
| TC049 | Welcome text display | ✅ | `features/home.spec.js` | TC049: Should display welcome text | Greeting |
| TC050 | Tier card click | ✅ | `features/home.spec.js` | TC050: Should click on tier card to view details | Navigation |
| TC051 | User authentication verification | ✅ | `features/home.spec.js` | TC051: Should verify user authentication | Auth status |
| TC052 | Unauthenticated user redirect | ✅ | `features/home.spec.js` | TC052: Should redirect unauthenticated user | Access control |

## Upload Receipt (To Be Implemented)

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC053 | Upload receipt page display | 📝 | `features/upload.spec.js` | TBD | Page structure |
| TC054 | Receipt file upload | 📝 | `features/upload.spec.js` | TBD | File handling |
| TC055 | Amount input validation | 📝 | `features/upload.spec.js` | TBD | Amount field |
| TC056 | Store selection | 📝 | `features/upload.spec.js` | TBD | Store dropdown |
| TC057 | Date selection | 📝 | `features/upload.spec.js` | TBD | Date picker |
| TC058 | Upload submission | 📝 | `features/upload.spec.js` | TBD | Form submit |
| TC059 | Invalid amount handling | 📝 | `features/upload.spec.js` | TBD | Validation |
| TC060 | Missing file error | 📝 | `features/upload.spec.js` | TBD | Required file |
| TC061 | Double points banner | 📝 | `features/upload.spec.js` | TBD | Campaign info |
| TC062 | Upload success confirmation | 📝 | `features/upload.spec.js` | TBD | Success modal |

## Point Shop & Rewards (Page Objects Created)

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC063 | Point shop page display | 📝 | `features/point-shop.spec.js` | TBD | Shop page |
| TC064 | Browse rewards/products | 📝 | `features/point-shop.spec.js` | TBD | Item listing |
| TC065 | Category filtering | 📝 | `features/point-shop.spec.js` | TBD | Filters |
| TC066 | View reward details | 📝 | `features/point-shop.spec.js` | TBD | Detail modal |
| TC067 | Add to cart functionality | 📝 | `features/point-shop.spec.js` | TBD | Cart action |
| TC068 | Quantity selection | 📝 | `features/point-shop.spec.js` | TBD | Quantity control |
| TC069 | Points validation | 📝 | `features/point-shop.spec.js` | TBD | Sufficient points |
| TC070 | Insufficient points handling | 📝 | `features/point-shop.spec.js` | TBD | Error handling |
| TC071 | Out of stock items | 📝 | `features/point-shop.spec.js` | TBD | Stock status |
| TC072 | Redemption success | 📝 | `features/point-shop.spec.js` | TBD | Success flow |

## Shopping Cart (Page Objects Created)

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC073 | Cart page display | 📝 | `features/cart.spec.js` | TBD | Cart view |
| TC074 | View cart items | 📝 | `features/cart.spec.js` | TBD | Item list |
| TC075 | Update item quantities | 📝 | `features/cart.spec.js` | TBD | Quantity update |
| TC076 | Remove items from cart | 📝 | `features/cart.spec.js` | TBD | Item removal |
| TC077 | Select/deselect items | 📝 | `features/cart.spec.js` | TBD | Checkbox selection |
| TC078 | Cart total calculation | 📝 | `features/cart.spec.js` | TBD | Points total |
| TC079 | Empty cart display | 📝 | `features/cart.spec.js` | TBD | Empty state |
| TC080 | Checkout process | 📝 | `features/cart.spec.js` | TBD | Checkout flow |
| TC081 | Address selection | 📝 | `features/cart.spec.js` | TBD | Delivery address |
| TC082 | Checkout success | 📝 | `features/cart.spec.js` | TBD | Success modal |

## Profile Management (Page Objects Created)

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC083 | Profile page display | 📝 | `features/profile.spec.js` | TBD | Profile view |
| TC084 | View user information | 📝 | `features/profile.spec.js` | TBD | Info display |
| TC085 | Edit profile details | 📝 | `features/profile.spec.js` | TBD | Edit form |
| TC086 | Update profile information | 📝 | `features/profile.spec.js` | TBD | Save changes |
| TC087 | Address book navigation | 📝 | `features/profile.spec.js` | TBD | Address section |
| TC088 | Add new address | 📝 | `features/profile.spec.js` | TBD | Add address |
| TC089 | Edit existing address | 📝 | `features/profile.spec.js` | TBD | Edit address |
| TC090 | Delete address | 📝 | `features/profile.spec.js` | TBD | Remove address |
| TC091 | View submission history | 📝 | `features/profile.spec.js` | TBD | History page |
| TC092 | Logout functionality | 📝 | `features/profile.spec.js` | TBD | Logout flow |

## Additional Features

### Help Center, T&C, Privacy Policy

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC093 | Help Center navigation | 📝 | `features/help.spec.js` | TBD | Help page |
| TC094 | FAQ display | 📝 | `features/help.spec.js` | TBD | FAQ section |
| TC095 | Terms & Conditions access | 📝 | `features/legal.spec.js` | TBD | T&C document |
| TC096 | Privacy Policy access | 📝 | `features/legal.spec.js` | TBD | Privacy doc |

### Language & Preferences

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC097 | Language selection | 📝 | `features/language.spec.js` | TBD | Language switch |
| TC098 | Preferences page | 📝 | `features/preferences.spec.js` | TBD | Settings |

### Tiering System

| TC# | Test Case Description | Status | Test File | Test Function | Notes |
|-----|----------------------|--------|-----------|---------------|-------|
| TC099 | Tiering page display | 📝 | `features/tiering.spec.js` | TBD | Tier info |
| TC100 | Tier benefits display | 📝 | `features/tiering.spec.js` | TBD | Benefits list |

## End-to-End User Journeys

| Journey | Description | Status | Test File | Notes |
|---------|-------------|--------|-----------|-------|
| E2E-001 | Complete new user registration flow | 📝 | `e2e/new-user-registration.spec.js` | Full signup |
| E2E-002 | Upload receipt and earn points | 📝 | `e2e/upload-and-earn.spec.js` | Receipt flow |
| E2E-003 | Browse shop, add to cart, and checkout | 📝 | `e2e/shopping-flow.spec.js` | Shopping journey |
| E2E-004 | Profile update and address management | 📝 | `e2e/profile-management.spec.js` | Profile flow |
| E2E-005 | Login, view history, and logout | 📝 | `e2e/user-session.spec.js` | Session flow |

## Test Coverage Summary

### Current Status

- **Total Test Cases Mapped**: 100+
- **Implemented Tests**: 52
- **Page Objects Created**: 9
- **Test Files Created**: 5
- **Coverage**: ~50% (authentication and basic navigation flows)

### Next Steps

1. ✅ Complete authentication flow tests
2. 🚧 Implement upload receipt tests
3. 📝 Implement point shop tests
4. 📝 Implement cart tests
5. 📝 Implement profile tests
6. 📝 Add end-to-end journey tests
7. 📝 Add component-level tests

## Notes

- All page objects follow consistent structure and extend BasePage
- Test helpers provide reusable functions for data generation
- Fixtures provide consistent test setup and teardown
- Tests are independent and can run in any order
- Mock data is used to prevent production data interference

## Maintenance

This document should be updated whenever:
- New tests are implemented
- Test cases are modified
- Test files are reorganized
- New features are added to the application

Last Updated: 2025-10-14
