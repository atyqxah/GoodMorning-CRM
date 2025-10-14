/**
 * Verify Page Object Model
 * 
 * Represents the OTP verification page.
 * Maps to: src/pages/Verify.js
 * 
 * TC015 Test Cases Covered:
 * - TC015: OTP verification display
 * - TC016: OTP input validation
 * - TC017: OTP verification submission
 * - TC018: Resend OTP functionality
 * - TC019: Invalid OTP handling
 */

const BasePage = require('../utils/base-page');

class VerifyPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      verifyContainer: 'div:has-text("OTP Verification")',
      
      // OTP input
      otpInput: 'input[type="tel"], input[inputmode="numeric"]',
      otpInputContainer: '[class*="otp"]',
      
      // Buttons
      verifyButton: 'button:has-text("Verify"), button[type="submit"]',
      resendButton: 'button:has-text("Resend"), span:has-text("Resend")',
      
      // Timer
      timerText: 'text=/\\d{2}:\\d{2}/, text=/seconds/i',
      
      // Messages
      errorMessage: 'text=/Invalid OTP|incorrect/i',
      successMessage: 'text=/Success/i',
      
      // Modals
      successModal: '.ant-modal:has-text("Success")',
      errorModal: '.ant-modal:has-text("Error"), .ant-modal:has-text("Invalid")',
      resendModal: '.ant-modal:has-text("Resend")',
      
      // Header
      verifyHeader: 'h3:has-text("OTP Verification")',
      verifyImage: 'img',
      instructionText: 'p',
    };
  }

  /**
   * Navigate to verify page
   */
  async navigate() {
    await this.goto('/verify');
  }

  /**
   * Check if verify page is displayed
   * @returns {Promise<boolean>} True if verify page is visible
   */
  async isVerifyPageDisplayed() {
    return await this.isVisible(this.selectors.verifyHeader) ||
           await this.isVisible(this.selectors.verifyContainer);
  }

  /**
   * Enter OTP
   * @param {string} otp - 6-digit OTP
   */
  async enterOTP(otp) {
    // OTP input might be split into multiple inputs
    const otpInputs = await this.page.$$(this.selectors.otpInput);
    
    if (otpInputs.length > 1) {
      // Multiple input fields (one per digit)
      for (let i = 0; i < otp.length && i < otpInputs.length; i++) {
        await otpInputs[i].fill(otp[i]);
      }
    } else {
      // Single input field
      await this.fill(this.selectors.otpInput, otp);
    }
  }

  /**
   * Click verify button
   */
  async clickVerifyButton() {
    await this.click(this.selectors.verifyButton);
  }

  /**
   * Click resend OTP button
   */
  async clickResendButton() {
    await this.click(this.selectors.resendButton);
  }

  /**
   * Submit OTP verification
   * @param {string} otp - 6-digit OTP
   */
  async submitOTP(otp) {
    await this.enterOTP(otp);
    await this.clickVerifyButton();
  }

  /**
   * Check if success modal is displayed
   * @returns {Promise<boolean>} True if success modal is visible
   */
  async isSuccessModalDisplayed() {
    return await this.isVisible(this.selectors.successModal);
  }

  /**
   * Check if error modal is displayed
   * @returns {Promise<boolean>} True if error modal is visible
   */
  async isErrorModalDisplayed() {
    return await this.isVisible(this.selectors.errorModal);
  }

  /**
   * Check if resend modal is displayed
   * @returns {Promise<boolean>} True if resend modal is visible
   */
  async isResendModalDisplayed() {
    return await this.isVisible(this.selectors.resendModal);
  }

  /**
   * Get timer value
   * @returns {Promise<string>} Timer text
   */
  async getTimerValue() {
    try {
      return await this.getText(this.selectors.timerText);
    } catch {
      return '';
    }
  }

  /**
   * Wait for timer to expire
   */
  async waitForTimerExpiry() {
    // Wait up to 65 seconds for timer to expire
    await this.page.waitForFunction(
      () => {
        const timerElement = document.querySelector('text=/\\d{2}:\\d{2}/');
        return timerElement && timerElement.textContent.includes('00:00');
      },
      { timeout: 65000 }
    );
  }

  /**
   * Check if resend button is enabled
   * @returns {Promise<boolean>} True if button is enabled
   */
  async isResendButtonEnabled() {
    try {
      const button = await this.page.$(this.selectors.resendButton);
      if (!button) return false;
      const isDisabled = await button.getAttribute('disabled');
      return isDisabled === null;
    } catch {
      return false;
    }
  }

  /**
   * Check if verify button is enabled
   * @returns {Promise<boolean>} True if button is enabled
   */
  async isVerifyButtonEnabled() {
    const button = await this.page.$(this.selectors.verifyButton);
    if (!button) return false;
    const isDisabled = await button.getAttribute('disabled');
    return isDisabled === null;
  }

  /**
   * Clear OTP input
   */
  async clearOTPInput() {
    const otpInputs = await this.page.$$(this.selectors.otpInput);
    for (const input of otpInputs) {
      await input.fill('');
    }
  }

  /**
   * Verify with invalid OTP
   * @param {string} invalidOTP - Invalid OTP
   * @returns {Promise<boolean>} True if error is shown
   */
  async verifyInvalidOTP(invalidOTP) {
    await this.submitOTP(invalidOTP);
    await this.wait(1000);
    return await this.isErrorModalDisplayed();
  }

  /**
   * Complete OTP verification flow
   * @param {string} otp - Valid OTP
   */
  async completeVerification(otp) {
    await this.submitOTP(otp);
    await this.waitForNavigation();
  }
}

module.exports = VerifyPage;
