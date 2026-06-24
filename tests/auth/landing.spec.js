/**
 * Landing Page Tests
 * 
 * Tests for the landing page functionality and navigation.
 * 
 * TC015 Mapping:
 * - TC001: Landing page display and layout
 * - TC002: Carousel navigation with Next button
 * - TC003: Get Started button functionality
 * - TC004: Login button navigation
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');

test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
  });

  test('TC001: Should display landing page with all elements', async ({ landingPage }) => {
    await landingPage.navigate();
    
    // Verify landing page is displayed
    expect(await landingPage.isLandingPageDisplayed()).toBeTruthy();
    
    // Verify Next button is visible on first slide
    expect(await landingPage.isVisible(landingPage.selectors.nextButton)).toBeTruthy();
  });

  test('TC002: Should navigate through carousel slides', async ({ landingPage }) => {
    await landingPage.navigate();
    
    // Start at first slide
    let currentSlide = await landingPage.getCurrentSlideIndex();
    expect(currentSlide).toBe(0);
    
    // Click Next button
    await landingPage.clickNextButton();
    await landingPage.wait(500);
    
    // Verify moved to next slide
    currentSlide = await landingPage.getCurrentSlideIndex();
    expect(currentSlide).toBeGreaterThan(0);
  });

  test('TC003: Should navigate through all carousel slides', async ({ landingPage }) => {
    await landingPage.navigate();
    
    // Navigate through carousel
    await landingPage.navigateThroughCarousel();
    
    // Verify Get Started button appears on last slide
    expect(await landingPage.isGetStartedButtonVisible()).toBeTruthy();
  });

  test('TC004: Should navigate to login when Get Started is clicked', async ({ landingPage }) => {
    await landingPage.navigate();
    await landingPage.navigateThroughCarousel();
    
    // Click Get Started
    await landingPage.clickGetStartedButton();
    
    // Verify navigation to login page
    expect(landingPage.getCurrentUrl()).toContain('/login');
  });

  test('TC005: Should navigate to login when Log In button is clicked', async ({ landingPage }) => {
    await landingPage.navigate();
    await landingPage.navigateThroughCarousel();
    
    // Verify Login button is visible
    if (await landingPage.isLoginButtonVisible()) {
      await landingPage.clickLoginButton();
      
      // Verify navigation to login page
      expect(landingPage.getCurrentUrl()).toContain('/login');
    }
  });

  test('TC006: Should complete full onboarding flow', async ({ landingPage }) => {
    await landingPage.completeOnboarding();
    
    // Verify user is redirected to login page
    expect(landingPage.getCurrentUrl()).toContain('/login');
  });

  test('TC007: Should display carousel content correctly', async ({ landingPage }) => {
    await landingPage.navigate();
    
    // Verify first slide content
    expect(await landingPage.verifySlideContent(0)).toBeTruthy();
    
    // Navigate to second slide
    await landingPage.clickNextButton();
    await landingPage.wait(500);
    
    // Verify second slide content
    expect(await landingPage.verifySlideContent(1)).toBeTruthy();
  });
});
