/**
 * Upload Page Object Model
 * 
 * Represents the receipt upload page.
 * Maps to: src/pages/Upload.js
 * 
 * TC015 Test Cases Covered:
 * - TC025: Upload receipt page display
 * - TC026: Receipt file upload functionality
 * - TC027: Receipt amount input validation
 * - TC028: Store location selection
 * - TC029: Upload submission and validation
 */

const BasePage = require('../utils/base-page');

class UploadPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      uploadContainer: '#upload-page, div:has-text("Upload Receipt")',
      
      // Header
      uploadHeader: 'h3:has-text("Upload"), text=/Upload Receipt/i',
      backButton: 'img[src*="arrow"], button:has-text("Back")',
      
      // File upload
      fileInput: 'input[type="file"]',
      uploadButton: 'button:has-text("Upload"), label:has-text("Upload")',
      uploadedImage: 'img[class*="receipt"], img[class*="upload"]',
      
      // Form fields
      amountInput: 'input[name="amount"], input[placeholder*="amount"]',
      storeSelect: 'select[name="store"], .ant-select',
      storeInput: 'input[name="store"], input[placeholder*="store"]',
      dateInput: 'input[type="date"], input[name="date"]',
      
      // Submit button
      submitButton: 'button[type="submit"]:has-text("Submit"), button:has-text("Submit")',
      
      // Validation messages
      errorMessage: '.ant-form-item-explain-error',
      amountError: 'text=/amount/i',
      fileError: 'text=/upload|file|receipt/i',
      storeError: 'text=/store|location/i',
      
      // Modals
      successModal: '.ant-modal:has-text("Success")',
      errorModal: '.ant-modal:has-text("Error"), .ant-modal:has-text("Failed")',
      modalOkButton: '.ant-modal button:has-text("OK"), .ant-modal button:has-text("Done")',
      
      // Information text
      instructionText: 'text=/Upload your receipt/i',
      pointsInfo: 'text=/points/i',
      
      // Campaign info
      doublePointsBanner: 'text=/2X Points/i',
      campaignInfo: '[class*="campaign"]',
      
      // Bottom navigation
      bottomBar: '[class*="bottom-bar"]',
      historyButton: 'a[href="/history"], button:has-text("History")',
    };
  }

  /**
   * Navigate to upload page
   */
  async navigate() {
    await this.goto('/upload');
  }

  /**
   * Check if upload page is displayed
   * @returns {Promise<boolean>} True if upload page is visible
   */
  async isUploadPageDisplayed() {
    return await this.isVisible(this.selectors.uploadContainer) ||
           await this.isVisible(this.selectors.uploadHeader);
  }

  /**
   * Upload a receipt file
   * @param {string} filePath - Path to the receipt file
   */
  async uploadReceiptFile(filePath) {
    const fileInput = await this.page.$(this.selectors.fileInput);
    if (fileInput) {
      await fileInput.setInputFiles(filePath);
    }
  }

  /**
   * Enter receipt amount
   * @param {string} amount - Receipt amount
   */
  async enterAmount(amount) {
    await this.fill(this.selectors.amountInput, amount);
  }

  /**
   * Select store location
   * @param {string} storeName - Store name
   */
  async selectStore(storeName) {
    // Try select dropdown
    try {
      await this.page.selectOption(this.selectors.storeSelect, { label: storeName });
    } catch {
      // Try Ant Design select
      await this.click(this.selectors.storeSelect);
      await this.page.click(`text=${storeName}`);
    }
  }

  /**
   * Enter store location (if text input)
   * @param {string} storeName - Store name
   */
  async enterStore(storeName) {
    await this.fill(this.selectors.storeInput, storeName);
  }

  /**
   * Select date
   * @param {string} date - Date in YYYY-MM-DD format
   */
  async selectDate(date) {
    await this.fill(this.selectors.dateInput, date);
  }

  /**
   * Click submit button
   */
  async clickSubmitButton() {
    await this.click(this.selectors.submitButton);
  }

  /**
   * Submit complete upload form
   * @param {Object} uploadData - Upload data object
   */
  async submitUpload(uploadData) {
    if (uploadData.filePath) await this.uploadReceiptFile(uploadData.filePath);
    if (uploadData.amount) await this.enterAmount(uploadData.amount);
    if (uploadData.store) {
      try {
        await this.selectStore(uploadData.store);
      } catch {
        await this.enterStore(uploadData.store);
      }
    }
    if (uploadData.date) await this.selectDate(uploadData.date);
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
   * Close modal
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
   * Verify amount validation
   * @param {string} invalidAmount - Invalid amount
   * @returns {Promise<boolean>} True if validation error is shown
   */
  async verifyAmountValidation(invalidAmount) {
    await this.enterAmount(invalidAmount);
    await this.clickSubmitButton();
    return await this.isVisible(this.selectors.amountError);
  }

  /**
   * Check if uploaded image is displayed
   * @returns {Promise<boolean>} True if image is visible
   */
  async isUploadedImageDisplayed() {
    return await this.isVisible(this.selectors.uploadedImage);
  }

  /**
   * Click back button
   */
  async clickBackButton() {
    await this.click(this.selectors.backButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to history
   */
  async navigateToHistory() {
    await this.click(this.selectors.historyButton);
    await this.waitForNavigation();
  }

  /**
   * Check if double points banner is displayed
   * @returns {Promise<boolean>} True if banner is visible
   */
  async isDoublePointsBannerDisplayed() {
    return await this.isVisible(this.selectors.doublePointsBanner);
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message
   */
  async getErrorMessage() {
    if (await this.isVisible(this.selectors.errorMessage)) {
      return await this.getText(this.selectors.errorMessage);
    }
    return '';
  }
}

module.exports = UploadPage;
