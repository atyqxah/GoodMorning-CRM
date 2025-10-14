/**
 * Register Page Object Model
 * 
 * Represents the registration page where new users sign up.
 * Maps to: src/pages/Register.js
 * 
 * TC015 Test Cases Covered:
 * - TC009: Registration form display
 * - TC010: All field validations (name, email, NRIC, DOB)
 * - TC011: Checkbox validations (T&C, PDPA)
 * - TC012: Registration submission
 * - TC013: Age validation (18+ requirement)
 * - TC014: Duplicate user handling
 */

const BasePage = require('../utils/base-page');

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      registerContainer: '#register-page',
      
      // Form elements
      nameInput: 'input[name="name"], input[placeholder*="name"]',
      emailInput: 'input[name="email"], input[placeholder*="email"]',
      nricInput: 'input[name="ic"], input[placeholder*="NRIC"], input[placeholder*="IC"]',
      dobInput: 'input[name="dob"], input[placeholder*="DOB"], input[placeholder*="birth"]',
      referralCodeInput: 'input[name="referralCode"], input[placeholder*="referral"]',
      
      // Checkboxes
      tnc1Checkbox: 'input[type="checkbox"][name*="tnc1"]',
      tnc2Checkbox: 'input[type="checkbox"][name*="tnc2"]',
      pdpaCheckbox: 'input[type="checkbox"][name*="pdpa"]',
      
      // Submit button
      submitButton: 'button[type="submit"]:has-text("Submit"), button:has-text("Submit")',
      
      // Navigation
      loginLink: 'span:has-text("Login Here")',
      
      // Error messages
      errorMessage: '.ant-form-item-explain-error',
      nameError: 'text=/name is required/i',
      emailError: 'text=/email/i',
      nricError: 'text=/NRIC|IC/i',
      dobError: 'text=/date of birth|DOB|age/i',
      checkboxError: 'text=/must agree|checkbox/i',
      
      // Modals
      successModal: '.ant-modal:has-text("Success")',
      errorModal: '.ant-modal:has-text("Error"), .ant-modal:has-text("Failed")',
      ageErrorModal: '.ant-modal:has-text("18")',
      modalOkButton: '.ant-modal button:has-text("OK"), .ant-modal button:has-text("Done")',
      
      // Header
      registerHeader: 'h3:has-text("Register")',
      registerImage: 'img',
      
      // PDF links
      tncLink: 'a[href*="Tnc"], a:has-text("Terms")',
      pdpaLink: 'a[href*="Privacy"], a:has-text("Privacy")',
    };
  }

  /**
   * Navigate to register page
   */
  async navigate() {
    await this.goto('/register');
  }

  /**
   * Check if register page is displayed
   * @returns {Promise<boolean>} True if register page is visible
   */
  async isRegisterPageDisplayed() {
    return await this.isVisible(this.selectors.registerContainer) ||
           await this.isVisible(this.selectors.registerHeader);
  }

  /**
   * Enter name
   * @param {string} name - User's name
   */
  async enterName(name) {
    await this.fill(this.selectors.nameInput, name);
  }

  /**
   * Enter email
   * @param {string} email - User's email
   */
  async enterEmail(email) {
    await this.fill(this.selectors.emailInput, email);
  }

  /**
   * Enter NRIC
   * @param {string} nric - User's NRIC
   */
  async enterNRIC(nric) {
    await this.fill(this.selectors.nricInput, nric);
  }

  /**
   * Enter date of birth
   * @param {string} dob - Date of birth in DD/MM/YYYY format
   */
  async enterDOB(dob) {
    await this.fill(this.selectors.dobInput, dob);
  }

  /**
   * Enter referral code
   * @param {string} code - Referral code
   */
  async enterReferralCode(code) {
    await this.fill(this.selectors.referralCodeInput, code);
  }

  /**
   * Check T&C checkbox 1
   */
  async checkTnC1() {
    await this.page.check(this.selectors.tnc1Checkbox);
  }

  /**
   * Check T&C checkbox 2
   */
  async checkTnC2() {
    await this.page.check(this.selectors.tnc2Checkbox);
  }

  /**
   * Check PDPA checkbox
   */
  async checkPDPA() {
    await this.page.check(this.selectors.pdpaCheckbox);
  }

  /**
   * Check all required checkboxes
   */
  async checkAllCheckboxes() {
    await this.checkTnC1();
    await this.checkTnC2();
    await this.checkPDPA();
  }

  /**
   * Click submit button
   */
  async clickSubmitButton() {
    await this.click(this.selectors.submitButton);
  }

  /**
   * Fill complete registration form
   * @param {Object} userData - User data object
   */
  async fillRegistrationForm(userData) {
    if (userData.name) await this.enterName(userData.name);
    if (userData.email) await this.enterEmail(userData.email);
    if (userData.nric) await this.enterNRIC(userData.nric);
    if (userData.dob) await this.enterDOB(userData.dob);
    if (userData.referralCode) await this.enterReferralCode(userData.referralCode);
  }

  /**
   * Submit registration
   * @param {Object} userData - User data object
   * @param {boolean} checkBoxes - Whether to check required checkboxes
   */
  async submitRegistration(userData, checkBoxes = true) {
    await this.fillRegistrationForm(userData);
    if (checkBoxes) {
      await this.checkAllCheckboxes();
    }
    await this.clickSubmitButton();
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
   * Check if age error modal is displayed
   * @returns {Promise<boolean>} True if age error modal is visible
   */
  async isAgeErrorModalDisplayed() {
    return await this.isVisible(this.selectors.ageErrorModal);
  }

  /**
   * Close modal by clicking OK
   */
  async closeModal() {
    await this.click(this.selectors.modalOkButton);
  }

  /**
   * Check if submit button is enabled
   * @returns {Promise<boolean>} True if button is enabled
   */
  async isSubmitButtonEnabled() {
    const button = await this.page.$(this.selectors.submitButton);
    if (!button) return false;
    const isDisabled = await button.getAttribute('disabled');
    return isDisabled === null;
  }

  /**
   * Click login link
   */
  async clickLoginLink() {
    await this.click(this.selectors.loginLink);
    await this.waitForNavigation();
  }

  /**
   * Verify field validation error
   * @param {string} fieldName - Name of the field
   * @returns {Promise<boolean>} True if validation error is shown
   */
  async verifyFieldValidationError(fieldName) {
    let errorSelector;
    switch (fieldName.toLowerCase()) {
      case 'name':
        errorSelector = this.selectors.nameError;
        break;
      case 'email':
        errorSelector = this.selectors.emailError;
        break;
      case 'nric':
        errorSelector = this.selectors.nricError;
        break;
      case 'dob':
        errorSelector = this.selectors.dobError;
        break;
      case 'checkbox':
        errorSelector = this.selectors.checkboxError;
        break;
      default:
        return false;
    }
    return await this.isVisible(errorSelector);
  }

  /**
   * Verify minor age validation (under 18)
   * @param {string} minorDOB - DOB of person under 18
   * @returns {Promise<boolean>} True if age validation triggers
   */
  async verifyMinorAgeValidation(minorDOB) {
    await this.enterDOB(minorDOB);
    await this.clickSubmitButton();
    await this.wait(1000);
    return await this.isAgeErrorModalDisplayed();
  }

  /**
   * Click T&C PDF link
   */
  async clickTnCLink() {
    await this.click(this.selectors.tncLink);
  }

  /**
   * Click PDPA PDF link
   */
  async clickPDPALink() {
    await this.click(this.selectors.pdpaLink);
  }
}

module.exports = RegisterPage;
