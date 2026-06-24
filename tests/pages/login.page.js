/**
 * Login Page Object Model
 * 
 * Represents the login page where users enter their phone number.
 * Maps to: src/pages/Login.js
 * 
 * TC015 Test Cases Covered:
 * - TC004: Login page display
 * - TC005: Phone number input validation
 * - TC006: Login button functionality
 * - TC007: Navigation to registration
 * - TC008: Invalid phone number handling
 */

const BasePage = require('../utils/base-page');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      loginContainer: '#login-page',
      
      // Form elements
      phoneInput: 'input[placeholder*="phone number"], input.phone-input',
      loginButton: 'button[type="submit"]:has-text("Log In"), button.landing-btn',
      
      // Navigation links
      registerLink: 'span:has-text("Register Now"), span:has-text("Sign Up Here")',
      
      // Header and text
      loginHeader: 'h3:has-text("Log In")',
      loginText: 'p:has-text("To log in")',
      loginImage: 'img[alt=""], img',
      
      // Error messages
      errorMessage: '.ant-form-item-explain-error',
      phoneError: 'text=/Phone number is required|Invalid phone number/i',
      
      // Help button
      helpButton: '[class*="whatsapp"], [class*="hotline"]',
    };
  }

  /**
   * Navigate to login page
   */
  async navigate() {
    await this.goto('/login');
  }

  /**
   * Check if login page is displayed
   * @returns {Promise<boolean>} True if login page is visible
   */
  async isLoginPageDisplayed() {
    return await this.isVisible(this.selectors.loginContainer) ||
           await this.isVisible(this.selectors.loginHeader);
  }

  /**
   * Enter phone number
   * @param {string} phoneNumber - Phone number to enter
   */
  async enterPhoneNumber(phoneNumber) {
    await this.waitForElement(this.selectors.phoneInput);
    await this.fill(this.selectors.phoneInput, phoneNumber);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    await this.click(this.selectors.loginButton);
  }

  /**
   * Submit login form
   * @param {string} phoneNumber - Phone number to login with
   */
  async submitLogin(phoneNumber) {
    await this.enterPhoneNumber(phoneNumber);
    await this.clickLoginButton();
  }

  /**
   * Click register link
   */
  async clickRegisterLink() {
    await this.click(this.selectors.registerLink);
    await this.waitForNavigation();
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>} True if error message is visible
   */
  async isErrorMessageDisplayed() {
    return await this.isVisible(this.selectors.errorMessage);
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessageText() {
    if (await this.isErrorMessageDisplayed()) {
      return await this.getText(this.selectors.errorMessage);
    }
    return '';
  }

  /**
   * Check if login button is enabled
   * @returns {Promise<boolean>} True if button is enabled
   */
  async isLoginButtonEnabled() {
    const button = await this.page.$(this.selectors.loginButton);
    if (!button) return false;
    const isDisabled = await button.getAttribute('disabled');
    return isDisabled === null;
  }

  /**
   * Complete login flow
   * @param {string} phoneNumber - Phone number to login with
   */
  async login(phoneNumber) {
    await this.navigate();
    await this.submitLogin(phoneNumber);
    await this.waitForNavigation();
  }

  /**
   * Verify phone input validation for invalid format
   * @param {string} invalidPhone - Invalid phone number
   * @returns {Promise<boolean>} True if validation error is shown
   */
  async verifyInvalidPhoneValidation(invalidPhone) {
    await this.enterPhoneNumber(invalidPhone);
    await this.clickLoginButton();
    return await this.isErrorMessageDisplayed();
  }

  /**
   * Verify phone input accepts valid format
   * @param {string} validPhone - Valid phone number
   * @returns {Promise<boolean>} True if no validation error
   */
  async verifyValidPhoneFormat(validPhone) {
    await this.enterPhoneNumber(validPhone);
    // Wait a moment for validation
    await this.wait(500);
    return !(await this.isErrorMessageDisplayed());
  }

  /**
   * Check if WhatsApp hotline button is visible
   * @returns {Promise<boolean>} True if button is visible
   */
  async isHelpButtonVisible() {
    return await this.isVisible(this.selectors.helpButton);
  }

  /**
   * Clear phone input
   */
  async clearPhoneInput() {
    await this.page.fill(this.selectors.phoneInput, '');
  }
}

module.exports = LoginPage;
