/**
 * Test Data Constants
 * 
 * Centralized test data for consistent testing across all test suites.
 * These values can be used for mock data, validation testing, and API mocking.
 */

/**
 * Valid test phone numbers (Malaysian format)
 */
const VALID_PHONE_NUMBERS = [
  '010-12345678',
  '011-12345678',
  '012-1234567',
  '013-12345678',
  '014-12345678',
  '016-12345678',
  '017-12345678',
  '018-1234567',
  '019-12345678',
];

/**
 * Invalid test phone numbers (for validation testing)
 */
const INVALID_PHONE_NUMBERS = [
  '123',              // Too short
  'abcdefghij',       // Non-numeric
  '099-12345678',     // Invalid prefix
  '012345',           // Too short
  '020-12345678',     // Invalid prefix
  '123-123-1234',     // Wrong format
];

/**
 * Valid test email addresses
 */
const VALID_EMAILS = [
  'test@example.com',
  'user.name@example.com',
  'user+tag@example.co.uk',
  'test123@domain.com',
];

/**
 * Invalid test email addresses
 */
const INVALID_EMAILS = [
  'notanemail',
  'missing@domain',
  '@nodomain.com',
  'spaces in@email.com',
  'double@@at.com',
  'no-tld@domain',
];

/**
 * Valid test names
 */
const VALID_NAMES = [
  'John Tan',
  'Ahmad Ali',
  'Wei Chen',
  'Priya Kumar',
  'Sarah Lim',
  'Muhammad Hassan',
  'Lee Mei Ling',
];

/**
 * Valid test NRIC numbers (Malaysian IC format)
 */
const VALID_NRIC = [
  '901231015678',
  '850615026789',
  '920320037890',
  '880505048901',
  '950710059012',
];

/**
 * Invalid test NRIC numbers
 */
const INVALID_NRIC = [
  '123',              // Too short
  'abcdefghijkl',     // Non-numeric
  '12345',            // Too short
  '999999999999',     // Invalid format
];

/**
 * Test amounts for upload receipt
 */
const TEST_AMOUNTS = {
  valid: ['80.00', '100', '50.50', '150.75', '200'],
  invalid: ['-10', 'abc', '0', '-100', 'not-a-number'],
  minimum: '80',      // Minimum amount for double points
  tooLow: ['5', '10', '50'],
};

/**
 * Test store locations
 */
const STORE_LOCATIONS = [
  '7-Eleven',
  'KK Mart',
  'MyNews',
  '99 Speedmart',
  'Family Mart',
  'CU Mart',
];

/**
 * Test reward/product data
 */
const TEST_REWARDS = {
  voucher: {
    name: 'TNG eWallet Reload',
    points: 1000,
    type: 'VOUCHER',
  },
  product: {
    name: 'GoodMorning Towel',
    points: 500,
    type: 'PRODUCT',
  },
};

/**
 * Test user tiers
 */
const USER_TIERS = {
  classic: 'Classic',
  gold: 'Gold',
  platinum: 'Platinum',
};

/**
 * Test OTP codes
 */
const TEST_OTP = {
  valid: '123456',
  invalid: '000000',
  incomplete: '123',
};

/**
 * Test dates
 */
const TEST_DATES = {
  adult: '01/01/1990',        // Adult (34 years old)
  minor: '01/01/2010',        // Minor (14 years old)
  recentAdult: '01/01/2005',  // Just turned 19
  elderly: '01/01/1960',      // 64 years old
};

/**
 * Test addresses
 */
const TEST_ADDRESSES = {
  residential: {
    name: 'John Tan',
    phone: '010-12345678',
    address: '123 Jalan Merdeka',
    city: 'Kuala Lumpur',
    state: 'Selangor',
    postcode: '50000',
  },
  office: {
    name: 'Ahmad Ali',
    phone: '011-87654321',
    address: '456 Jalan Raja',
    city: 'Petaling Jaya',
    state: 'Selangor',
    postcode: '46000',
  },
};

/**
 * Error messages (for validation testing)
 */
const ERROR_MESSAGES = {
  requiredField: 'This field is required',
  invalidEmail: 'Please enter a valid email',
  invalidPhone: 'Please enter a valid phone number',
  invalidNRIC: 'Please enter a valid NRIC',
  underAge: 'You must be 18 years or older',
  insufficientPoints: 'Insufficient points',
  outOfStock: 'Out of stock',
  invalidAmount: 'Please enter a valid amount',
  missingFile: 'Please upload a receipt',
};

/**
 * Success messages
 */
const SUCCESS_MESSAGES = {
  registration: 'Registration successful',
  login: 'Login successful',
  upload: 'Receipt uploaded successfully',
  redeem: 'Redemption successful',
  profileUpdate: 'Profile updated successfully',
  addressSaved: 'Address saved successfully',
};

/**
 * Test campaign data
 */
const TEST_CAMPAIGNS = {
  doublePoints: {
    id: 'd79ffd4f-cde4-427d-b454-9a8426c2eab9',
    name: 'Double Points Campaign',
    multiplier: 2,
  },
  huatLongLong: {
    name: 'Huat Long Long',
    minAmount: 80,
  },
};

/**
 * Language options
 */
const LANGUAGES = {
  english: 'en',
  malay: 'bm',
  chinese: 'cn',
};

/**
 * API endpoints (for mocking)
 */
const API_ENDPOINTS = {
  login: '/auth/login',
  register: '/auth/register-otp',
  verify: '/auth/verify-otp',
  userDetails: '/users/details',
  upload: '/submissions',
  shopItems: '/shop-items',
  cart: '/cart',
  profile: '/profile/update',
  addresses: '/addresses',
};

/**
 * Navigation paths
 */
const ROUTES = {
  landing: '/landing',
  login: '/login',
  register: '/register',
  verify: '/verify',
  home: '/home',
  upload: '/upload',
  pointShop: '/pointShop',
  cart: '/cart',
  profile: '/profile',
  profileDetails: '/profile/details',
  address: '/allAddress',
  addAddress: '/add/address',
  helpCenter: '/helpCenter',
  tiers: '/tiers',
  history: '/history',
  preferences: '/preferences',
  language: '/language',
};

module.exports = {
  VALID_PHONE_NUMBERS,
  INVALID_PHONE_NUMBERS,
  VALID_EMAILS,
  INVALID_EMAILS,
  VALID_NAMES,
  VALID_NRIC,
  INVALID_NRIC,
  TEST_AMOUNTS,
  STORE_LOCATIONS,
  TEST_REWARDS,
  USER_TIERS,
  TEST_OTP,
  TEST_DATES,
  TEST_ADDRESSES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  TEST_CAMPAIGNS,
  LANGUAGES,
  API_ENDPOINTS,
  ROUTES,
};
