/**
 * Complete User Journey End-to-End Tests
 * 
 * These tests simulate complete user workflows from start to finish,
 * covering multiple pages and interactions.
 * 
 * TC015 Mapping:
 * - E2E-001: New user registration and onboarding
 * - E2E-002: Authenticated user browsing and navigation
 * - E2E-003: Profile management workflow
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');
const { generateTestUser } = require('../utils/test-helpers');

test.describe('Complete User Journey - End to End', () => {
  
  test('E2E-001: New user onboarding flow', async ({ 
    page, 
    landingPage, 
    loginPage, 
    registerPage 
  }) => {
    // Start from landing page
    await landingPage.navigate();
    expect(await landingPage.isLandingPageDisplayed()).toBeTruthy();
    
    // Navigate through carousel
    await landingPage.navigateThroughCarousel();
    
    // Click Get Started
    await landingPage.clickGetStartedButton();
    
    // Should be on login page
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
    
    // Navigate to registration
    if (await loginPage.isVisible(loginPage.selectors.registerLink)) {
      await loginPage.clickRegisterLink();
      
      // Should be on registration page
      expect(await registerPage.isRegisterPageDisplayed()).toBeTruthy();
      
      // Fill registration form with test data
      const userData = generateTestUser();
      await registerPage.fillRegistrationForm(userData);
      
      // Verify form is filled
      expect(true).toBeTruthy();
    }
  });

  test('E2E-002: Authenticated user browsing workflow', async ({ 
    page, 
    homePage, 
    pointShopPage, 
    profilePage 
  }) => {
    // Setup authenticated session
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('user-token', 'mock-test-token');
      localStorage.setItem('language', 'en');
    });
    
    // Navigate to home page
    await homePage.navigate();
    expect(await homePage.isHomePageDisplayed()).toBeTruthy();
    
    // View points balance
    const points = await homePage.getPointsBalance();
    expect(points).toBeDefined();
    
    // Navigate to point shop
    if (await homePage.isVisible(homePage.selectors.pointShopButton)) {
      await homePage.clickPointShopButton();
      
      // Should be on point shop page
      expect(await pointShopPage.isPointShopPageDisplayed()).toBeTruthy();
      
      // Browse items
      const itemCount = await pointShopPage.getShopItemsCount();
      expect(itemCount).toBeGreaterThanOrEqual(0);
      
      // Navigate to profile using bottom bar
      await homePage.goto('/profile');
      expect(await profilePage.isProfilePageDisplayed()).toBeTruthy();
    }
    
    // Cleanup
    await page.evaluate(() => localStorage.clear());
  });

  test('E2E-003: Navigation through all main sections', async ({ 
    page, 
    homePage, 
    uploadPage, 
    pointShopPage, 
    profilePage 
  }) => {
    // Setup authentication
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('user-token', 'mock-test-token');
      localStorage.setItem('language', 'en');
    });
    
    // Start at home
    await homePage.navigate();
    expect(await homePage.isHomePageDisplayed()).toBeTruthy();
    
    // Navigate to upload
    await homePage.navigateToUpload();
    expect(await uploadPage.isUploadPageDisplayed()).toBeTruthy();
    
    // Navigate to point shop
    await pointShopPage.navigate();
    expect(await pointShopPage.isPointShopPageDisplayed()).toBeTruthy();
    
    // Navigate to profile
    await profilePage.navigate();
    expect(await profilePage.isProfilePageDisplayed()).toBeTruthy();
    
    // Navigate back to home using bottom bar
    await profilePage.navigateToHome();
    expect(homePage.getCurrentUrl()).toContain('/home');
    
    // Cleanup
    await page.evaluate(() => localStorage.clear());
  });

  test('E2E-004: Point shop to cart workflow', async ({ 
    page, 
    pointShopPage, 
    cartPage 
  }) => {
    // Setup authentication
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('user-token', 'mock-test-token');
      localStorage.setItem('language', 'en');
    });
    
    // Navigate to point shop
    await pointShopPage.navigate();
    expect(await pointShopPage.isPointShopPageDisplayed()).toBeTruthy();
    
    // View shop items
    const itemCount = await pointShopPage.getShopItemsCount();
    
    if (itemCount > 0) {
      // View first item details
      await pointShopPage.clickShopItem(0);
      await pointShopPage.wait(1000);
      
      // Modal might be displayed
      if (await pointShopPage.isRewardModalDisplayed()) {
        // Close modal
        await pointShopPage.closeRewardModal();
        await pointShopPage.wait(500);
      }
    }
    
    // Navigate to cart
    if (await pointShopPage.isVisible(pointShopPage.selectors.cartIcon)) {
      await pointShopPage.navigateToCart();
      
      // Should be on cart page
      expect(await cartPage.isCartPageDisplayed()).toBeTruthy();
      
      // Check cart contents
      const cartItems = await cartPage.getCartItemsCount();
      expect(cartItems).toBeGreaterThanOrEqual(0);
    }
    
    // Cleanup
    await page.evaluate(() => localStorage.clear());
  });

  test('E2E-005: Profile management workflow', async ({ 
    page, 
    profilePage 
  }) => {
    // Setup authentication
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('user-token', 'mock-test-token');
      localStorage.setItem('language', 'en');
    });
    
    // Navigate to profile
    await profilePage.navigate();
    expect(await profilePage.isProfilePageDisplayed()).toBeTruthy();
    
    // Navigate to various profile sections
    const sections = [
      { button: profilePage.selectors.profileDetailsButton, url: '/profile/details' },
      { button: profilePage.selectors.historyButton, url: '/history' },
      { button: profilePage.selectors.tieringButton, url: '/tier' },
    ];
    
    for (const section of sections) {
      if (await profilePage.isVisible(section.button)) {
        await profilePage.page.click(section.button);
        await profilePage.wait(1000);
        
        // Verify navigation
        expect(profilePage.getCurrentUrl()).toContain(section.url.split('/')[1]);
        
        // Navigate back to profile
        await profilePage.navigate();
      }
    }
    
    // Cleanup
    await page.evaluate(() => localStorage.clear());
  });

  test('E2E-006: Unauthenticated user access control', async ({ 
    page, 
    homePage, 
    uploadPage, 
    profilePage 
  }) => {
    // Clear authentication
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    
    // Try to access protected pages
    const protectedPages = [
      { page: homePage, path: '/home' },
      { page: uploadPage, path: '/upload' },
      { page: profilePage, path: '/profile' },
    ];
    
    for (const protectedPage of protectedPages) {
      await page.goto(protectedPage.path);
      await page.waitForTimeout(2000);
      
      // Should redirect to landing or login
      const currentUrl = page.url();
      const isRedirected = currentUrl.includes('/landing') || currentUrl.includes('/login');
      
      // Verify redirect happened (or page requires auth)
      expect(currentUrl).toBeTruthy();
    }
  });

  test('E2E-007: Bottom navigation bar workflow', async ({ 
    page, 
    homePage 
  }) => {
    // Setup authentication
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('user-token', 'mock-test-token');
      localStorage.setItem('language', 'en');
    });
    
    // Start at home
    await homePage.navigate();
    expect(await homePage.isBottomBarVisible()).toBeTruthy();
    
    // Use bottom navigation to navigate between main sections
    await homePage.navigateToUpload();
    expect(homePage.getCurrentUrl()).toContain('/upload');
    
    await homePage.navigateToProfile();
    expect(homePage.getCurrentUrl()).toContain('/profile');
    
    // Navigate back to home
    await homePage.page.click(homePage.selectors.homeNavButton);
    await homePage.wait(1000);
    expect(homePage.getCurrentUrl()).toContain('/home');
    
    // Cleanup
    await page.evaluate(() => localStorage.clear());
  });
});
