/**
 * Landing Page Object Model
 * 
 * Represents the landing page of GoodMorning CRM where users first arrive.
 * Maps to: src/pages/Landing.js
 * 
 * TC015 Test Cases Covered:
 * - TC001: Landing page display and navigation
 * - TC002: Get Started button functionality
 * - TC003: Next button on carousel
 */

const BasePage = require('../utils/base-page');

class LandingPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      landingContainer: '#landing-page',
      
      // Carousel and content
      carouselDots: '.slick-dots',
      carouselSlide: '.slick-slide',
      
      // Buttons
      nextButton: 'button:has-text("Next")',
      getStartedButton: 'button:has-text("Get Started")',
      loginButton: 'button:has-text("Log In")',
      
      // Images
      landingImages: 'img',
      
      // Text content
      welcomeText: 'text=/Welcome/i',
      landingText1: 'text=/You\'re about to embark/i',
      landingText2: 'text=/Upload receipt/i',
      landingText3: 'text=/Collect more points/i',
    };
  }

  /**
   * Navigate to landing page
   */
  async navigate() {
    await this.goto('/landing');
  }

  /**
   * Check if landing page is displayed
   * @returns {Promise<boolean>} True if landing page is visible
   */
  async isLandingPageDisplayed() {
    return await this.isVisible(this.selectors.landingContainer);
  }

  /**
   * Click Next button on carousel
   */
  async clickNextButton() {
    await this.click(this.selectors.nextButton);
    await this.wait(500); // Wait for carousel animation
  }

  /**
   * Click Get Started button
   */
  async clickGetStartedButton() {
    await this.waitForElement(this.selectors.getStartedButton);
    await this.click(this.selectors.getStartedButton);
    await this.waitForNavigation();
  }

  /**
   * Click Log In button
   */
  async clickLoginButton() {
    await this.waitForElement(this.selectors.loginButton);
    await this.click(this.selectors.loginButton);
    await this.waitForNavigation();
  }

  /**
   * Get current carousel slide index
   * @returns {Promise<number>} Current slide index
   */
  async getCurrentSlideIndex() {
    return await this.page.evaluate(() => {
      const activeDot = document.querySelector('.slick-dots .slick-active');
      if (!activeDot) return 0;
      return Array.from(activeDot.parentElement.children).indexOf(activeDot);
    });
  }

  /**
   * Navigate through all carousel slides
   */
  async navigateThroughCarousel() {
    // Assuming 3 slides based on the Landing page content
    for (let i = 0; i < 2; i++) {
      await this.clickNextButton();
    }
  }

  /**
   * Verify carousel content on specific slide
   * @param {number} slideIndex - Index of the slide (0-based)
   * @returns {Promise<boolean>} True if content is visible
   */
  async verifySlideContent(slideIndex) {
    const currentIndex = await this.getCurrentSlideIndex();
    if (currentIndex !== slideIndex) {
      return false;
    }

    switch (slideIndex) {
      case 0:
        return await this.isVisible(this.selectors.landingText1);
      case 1:
        return await this.isVisible(this.selectors.landingText2);
      case 2:
        return await this.isVisible(this.selectors.landingText3);
      default:
        return false;
    }
  }

  /**
   * Check if Get Started button is visible
   * @returns {Promise<boolean>} True if button is visible
   */
  async isGetStartedButtonVisible() {
    return await this.isVisible(this.selectors.getStartedButton);
  }

  /**
   * Check if Log In button is visible
   * @returns {Promise<boolean>} True if button is visible
   */
  async isLoginButtonVisible() {
    return await this.isVisible(this.selectors.loginButton);
  }

  /**
   * Complete landing flow and navigate to login
   */
  async completeOnboarding() {
    await this.navigate();
    await this.navigateThroughCarousel();
    await this.clickGetStartedButton();
  }
}

module.exports = LandingPage;
