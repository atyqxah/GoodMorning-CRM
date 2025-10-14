/**
 * Test Helper Utilities
 * 
 * Common helper functions used across test cases for data generation,
 * validation, and test setup/teardown operations.
 */

/**
 * Generate a random phone number (Malaysian format)
 * @returns {string} Random phone number
 */
function generateRandomPhone() {
  const prefixes = ['010', '011', '012', '013', '014', '016', '017', '018', '019'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = Math.floor(10000000 + Math.random() * 90000000);
  return `${prefix}${suffix}`;
}

/**
 * Generate a random email
 * @returns {string} Random email address
 */
function generateRandomEmail() {
  const timestamp = Date.now();
  return `test${timestamp}@example.com`;
}

/**
 * Generate a random name
 * @returns {string} Random name
 */
function generateRandomName() {
  const names = ['John Tan', 'Sarah Lim', 'Ahmad Ali', 'Wei Chen', 'Priya Kumar'];
  return names[Math.floor(Math.random() * names.length)] + Math.floor(Math.random() * 1000);
}

/**
 * Generate a valid NRIC (Malaysian IC)
 * @returns {string} Valid NRIC
 */
function generateRandomNRIC() {
  const year = Math.floor(Math.random() * 40) + 60; // 60-99
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  const state = String(Math.floor(Math.random() * 16) + 1).padStart(2, '0');
  const last = String(Math.floor(Math.random() * 9000) + 1000);
  return `${year}${month}${day}${state}${last}`;
}

/**
 * Generate a valid date of birth (adult, 18+ years old)
 * @returns {string} Date string in DD/MM/YYYY format
 */
function generateAdultDOB() {
  const year = new Date().getFullYear() - Math.floor(Math.random() * 50) - 18; // 18-68 years old
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  return `${day}/${month}/${year}`;
}

/**
 * Generate a minor's date of birth (under 18 years old)
 * @returns {string} Date string in DD/MM/YYYY format
 */
function generateMinorDOB() {
  const year = new Date().getFullYear() - Math.floor(Math.random() * 17) - 1; // 1-17 years old
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  return `${day}/${month}/${year}`;
}

/**
 * Wait for API response
 * @param {Page} page - Playwright page object
 * @param {string} urlPattern - URL pattern to wait for
 * @returns {Promise} Response promise
 */
async function waitForAPIResponse(page, urlPattern) {
  return await page.waitForResponse(
    (response) => response.url().includes(urlPattern) && response.status() === 200
  );
}

/**
 * Mock API response
 * @param {Page} page - Playwright page object
 * @param {string} urlPattern - URL pattern to mock
 * @param {Object} responseData - Response data to return
 */
async function mockAPIResponse(page, urlPattern, responseData) {
  await page.route(urlPattern, (route) => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(responseData),
    });
  });
}

/**
 * Generate test user data
 * @returns {Object} Test user data
 */
function generateTestUser() {
  return {
    phone: generateRandomPhone(),
    email: generateRandomEmail(),
    name: generateRandomName(),
    nric: generateRandomNRIC(),
    dob: generateAdultDOB(),
  };
}

/**
 * Sleep for specified milliseconds
 * @param {number} ms - Milliseconds to sleep
 */
async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate random OTP
 * @returns {string} 6-digit OTP
 */
function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

/**
 * Format currency
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency
 */
function formatCurrency(amount) {
  return `RM ${amount.toFixed(2)}`;
}

/**
 * Parse date string
 * @param {string} dateStr - Date string
 * @returns {Date} Date object
 */
function parseDate(dateStr) {
  const [day, month, year] = dateStr.split('/');
  return new Date(year, month - 1, day);
}

/**
 * Validate phone number format (Malaysian)
 * @param {string} phone - Phone number
 * @returns {boolean} Validation result
 */
function isValidPhoneNumber(phone) {
  const phoneRegex = /^01[0-9]-[0-9]{7,8}$/;
  return phoneRegex.test(phone);
}

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} Validation result
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

module.exports = {
  generateRandomPhone,
  generateRandomEmail,
  generateRandomName,
  generateRandomNRIC,
  generateAdultDOB,
  generateMinorDOB,
  waitForAPIResponse,
  mockAPIResponse,
  generateTestUser,
  sleep,
  generateOTP,
  formatCurrency,
  parseDate,
  isValidPhoneNumber,
  isValidEmail,
};
