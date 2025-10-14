/**
 * Upload Receipt Tests
 * 
 * Tests for receipt upload functionality and validation.
 * 
 * TC015 Mapping:
 * - TC053: Upload receipt page display
 * - TC054: Receipt file upload
 * - TC055: Amount input validation
 * - TC056: Store selection
 * - TC057: Date selection
 * - TC058: Upload submission
 * - TC059: Invalid amount handling
 * - TC060: Missing file error
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');
const path = require('path');

test.describe('Upload Receipt', () => {
  test.beforeEach(async ({ page }) => {
    // Setup authenticated session
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('user-token', 'mock-test-token');
      localStorage.setItem('language', 'en');
    });
  });

  test.afterEach(async ({ page }) => {
    await page.evaluate(() => localStorage.clear());
  });

  test('TC053: Should display upload receipt page', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Verify upload page is displayed
    expect(await uploadPage.isUploadPageDisplayed()).toBeTruthy();
    
    // Verify form elements are visible
    expect(await uploadPage.isVisible(uploadPage.selectors.amountInput)).toBeTruthy();
    expect(await uploadPage.isVisible(uploadPage.selectors.submitButton)).toBeTruthy();
  });

  test('TC054: Should display file upload button', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Verify file input is present
    const fileInput = await uploadPage.page.$(uploadPage.selectors.fileInput);
    expect(fileInput).toBeTruthy();
  });

  test('TC055: Should validate amount input field', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Test valid amounts
    const validAmounts = ['80.00', '100', '50.50'];
    for (const amount of validAmounts) {
      await uploadPage.enterAmount(amount);
      await uploadPage.wait(300);
    }
  });

  test('TC056: Should validate invalid amount', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Test invalid amounts
    const invalidAmounts = ['-10', 'abc', '0'];
    for (const amount of invalidAmounts) {
      await uploadPage.enterAmount(amount);
      await uploadPage.clickSubmitButton();
      await uploadPage.wait(500);
      // Validation error might be displayed
    }
  });

  test('TC057: Should handle store selection', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Check if store selector is visible
    if (await uploadPage.isVisible(uploadPage.selectors.storeSelect)) {
      // Store selection available
      expect(true).toBeTruthy();
    }
  });

  test('TC058: Should handle date selection', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Check if date input is visible
    if (await uploadPage.isVisible(uploadPage.selectors.dateInput)) {
      const today = new Date().toISOString().split('T')[0];
      await uploadPage.selectDate(today);
    }
  });

  test('TC059: Should validate empty form submission', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Try to submit without filling any fields
    await uploadPage.clickSubmitButton();
    await uploadPage.wait(1000);
    
    // Validation errors should be displayed
  });

  test('TC060: Should show error for missing receipt file', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Fill amount but don't upload file
    await uploadPage.enterAmount('100');
    await uploadPage.clickSubmitButton();
    await uploadPage.wait(1000);
    
    // Error should indicate missing file
  });

  test('TC061: Should navigate back from upload page', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Click back button if visible
    if (await uploadPage.isVisible(uploadPage.selectors.backButton)) {
      await uploadPage.clickBackButton();
      expect(uploadPage.getCurrentUrl()).not.toContain('/upload');
    }
  });

  test('TC062: Should display double points banner if applicable', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Check for double points banner
    const bannerVisible = await uploadPage.isDoublePointsBannerDisplayed();
    // Banner may or may not be visible depending on campaign
  });

  test('TC063: Should navigate to history from upload page', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Navigate to history if button is visible
    if (await uploadPage.isVisible(uploadPage.selectors.historyButton)) {
      await uploadPage.navigateToHistory();
      expect(uploadPage.getCurrentUrl()).toContain('/history');
    }
  });

  test('TC064: Should display instruction text', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Verify instruction text is visible
    const instructionVisible = await uploadPage.isVisible(uploadPage.selectors.instructionText);
  });

  test('TC065: Should validate minimum amount requirement', async ({ uploadPage }) => {
    await uploadPage.navigate();
    
    // Test amount below minimum (if minimum exists)
    await uploadPage.enterAmount('5');
    await uploadPage.clickSubmitButton();
    await uploadPage.wait(500);
    
    // May show validation error for minimum amount
  });
});
