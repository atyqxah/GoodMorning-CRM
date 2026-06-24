/**
 * Test Fixtures
 * 
 * Provides reusable test fixtures for common setup and teardown operations.
 * Fixtures ensure consistent test environment and data isolation.
 */

const playwright = require('@playwright/test');
const LandingPage = require('../pages/landing.page');
const LoginPage = require('../pages/login.page');
const RegisterPage = require('../pages/register.page');
const VerifyPage = require('../pages/verify.page');
const HomePage = require('../pages/home.page');
const UploadPage = require('../pages/upload.page');
const PointShopPage = require('../pages/point-shop.page');
const ProfilePage = require('../pages/profile.page');
const CartPage = require('../pages/cart.page');

/**
 * Extended test fixture with page objects
 */
const test = playwright.test.extend({
  // Landing page fixture
  landingPage: async ({ page }, use) => {
    const landingPage = new LandingPage(page);
    await use(landingPage);
  },

  // Login page fixture
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  // Register page fixture
  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);
    await use(registerPage);
  },

  // Verify page fixture
  verifyPage: async ({ page }, use) => {
    const verifyPage = new VerifyPage(page);
    await use(verifyPage);
  },

  // Home page fixture
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  // Upload page fixture
  uploadPage: async ({ page }, use) => {
    const uploadPage = new UploadPage(page);
    await use(uploadPage);
  },

  // Point shop page fixture
  pointShopPage: async ({ page }, use) => {
    const pointShopPage = new PointShopPage(page);
    await use(pointShopPage);
  },

  // Profile page fixture
  profilePage: async ({ page }, use) => {
    const profilePage = new ProfilePage(page);
    await use(profilePage);
  },

  // Cart page fixture
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  // Authenticated context fixture
  authenticatedPage: async ({ page }, use) => {
    // Mock authentication token
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('user-token', 'mock-test-token');
      localStorage.setItem('language', 'en');
    });
    await use(page);
    // Cleanup
    await page.evaluate(() => {
      localStorage.clear();
    });
  },
});

module.exports = { test };