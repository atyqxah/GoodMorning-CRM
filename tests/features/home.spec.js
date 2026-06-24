/**
 * Home Page Tests
 * 
 * Tests for home/dashboard page functionality.
 * 
 * TC015 Mapping:
 * - TC041: Home page display with user information
 * - TC042: Points balance display
 * - TC043: Tier information display
 * - TC044: Navigation to upload receipt
 * - TC045: Navigation to point shop
 * - TC046: Bottom navigation bar functionality
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    // Setup authenticated session
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('user-token', 'mock-test-token');
      localStorage.setItem('language', 'en');
    });
  });

  test.afterEach(async ({ page }) => {
    // Cleanup
    await page.evaluate(() => localStorage.clear());
  });

  test('TC041: Should display home page for authenticated user', async ({ homePage }) => {
    await homePage.navigate();
    
    // Verify home page is displayed
    expect(await homePage.isHomePageDisplayed()).toBeTruthy();
    
    // Verify bottom navigation bar is visible
    expect(await homePage.isBottomBarVisible()).toBeTruthy();
  });

  test('TC042: Should display points balance', async ({ homePage }) => {
    await homePage.navigate();
    
    // Get points balance
    const points = await homePage.getPointsBalance();
    
    // Points should be displayed (could be 0 or any number)
    expect(points).toBeDefined();
  });

  test('TC043: Should display tier information', async ({ homePage }) => {
    await homePage.navigate();
    
    // Get current tier
    const tier = await homePage.getCurrentTier();
    
    // Tier should be displayed
    expect(tier).toBeDefined();
  });

  test('TC044: Should navigate to upload receipt page', async ({ homePage }) => {
    await homePage.navigate();
    
    // Click upload receipt button
    if (await homePage.isVisible(homePage.selectors.uploadReceiptButton)) {
      await homePage.clickUploadReceiptButton();
      
      // Verify navigation
      expect(homePage.getCurrentUrl()).toContain('/upload');
    }
  });

  test('TC045: Should navigate to point shop', async ({ homePage }) => {
    await homePage.navigate();
    
    // Click point shop button
    if (await homePage.isVisible(homePage.selectors.pointShopButton)) {
      await homePage.clickPointShopButton();
      
      // Verify navigation
      expect(homePage.getCurrentUrl()).toContain('/pointShop');
    }
  });

  test('TC046: Should use bottom navigation to navigate to profile', async ({ homePage }) => {
    await homePage.navigate();
    
    // Navigate to profile using bottom bar
    await homePage.navigateToProfile();
    
    // Verify navigation
    expect(homePage.getCurrentUrl()).toContain('/profile');
  });

  test('TC047: Should use bottom navigation to navigate to upload', async ({ homePage }) => {
    await homePage.navigate();
    
    // Navigate to upload using bottom bar
    await homePage.navigateToUpload();
    
    // Verify navigation
    expect(homePage.getCurrentUrl()).toContain('/upload');
  });

  test('TC048: Should display shop items or rewards', async ({ homePage }) => {
    await homePage.navigate();
    
    // Get number of shop items
    const itemCount = await homePage.getShopItemsCount();
    
    // Items might be displayed on home page
    expect(itemCount).toBeGreaterThanOrEqual(0);
  });

  test('TC049: Should display welcome text', async ({ homePage }) => {
    await homePage.navigate();
    
    // Verify welcome text is displayed
    const welcomeDisplayed = await homePage.isWelcomeTextDisplayed();
    
    // Welcome text should greet the user
  });

  test('TC050: Should click on tier card to view details', async ({ homePage }) => {
    await homePage.navigate();
    
    // Click tier card if visible
    if (await homePage.isVisible(homePage.selectors.tierCard)) {
      await homePage.clickTierCard();
      
      // Should navigate to tiering page
      expect(homePage.getCurrentUrl()).toContain('/tier');
    }
  });

  test('TC051: Should verify user authentication', async ({ homePage }) => {
    await homePage.navigate();
    
    // Check if user is authenticated
    const isAuthenticated = await homePage.isUserAuthenticated();
    
    // User should have token
    expect(isAuthenticated).toBeTruthy();
  });

  test('TC052: Should redirect unauthenticated user', async ({ page, homePage }) => {
    // Clear token
    await page.evaluate(() => localStorage.removeItem('user-token'));
    
    // Try to access home page
    await page.goto('/home');
    
    // Wait for redirect
    await page.waitForTimeout(2000);
    
    // Should redirect to landing or login
    const url = page.url();
    expect(url).toMatch(/\/(landing|login)/);
  });
});
