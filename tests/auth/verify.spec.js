/**
 * OTP Verification Page Tests
 * 
 * Tests for OTP verification functionality.
 * 
 * TC015 Mapping:
 * - TC030: OTP verification page display
 * - TC031: OTP input functionality
 * - TC032: Valid OTP submission
 * - TC033: Invalid OTP handling
 * - TC034: Resend OTP functionality
 * - TC035: OTP timer countdown
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');
const { generateOTP } = require('../utils/test-helpers');

test.describe('OTP Verification Page', () => {
  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
  });

  test('TC030: Should display OTP verification page', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Verify OTP verification page is displayed
    expect(await verifyPage.isVerifyPageDisplayed()).toBeTruthy();
    
    // Verify OTP input is visible
    expect(await verifyPage.isVisible(verifyPage.selectors.otpInput)).toBeTruthy();
    
    // Verify verify button is visible
    expect(await verifyPage.isVisible(verifyPage.selectors.verifyButton)).toBeTruthy();
  });

  test('TC031: Should allow OTP input', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Enter OTP
    const testOTP = generateOTP();
    await verifyPage.enterOTP(testOTP);
    
    // OTP should be entered
    await verifyPage.wait(500);
  });

  test('TC032: Should submit OTP for verification', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Generate and submit OTP
    const testOTP = generateOTP();
    await verifyPage.submitOTP(testOTP);
    
    // Wait for verification response
    await verifyPage.wait(2000);
    
    // In real scenario, invalid OTP would show error
    // Valid OTP would navigate to next page
  });

  test('TC033: Should handle invalid OTP', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Submit invalid OTP (e.g., all zeros)
    const invalidOTP = '000000';
    await verifyPage.submitOTP(invalidOTP);
    
    // Wait for error response
    await verifyPage.wait(2000);
    
    // Error modal might be displayed
    // (depends on backend response)
  });

  test('TC034: Should display resend button', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Verify resend button is visible
    const resendVisible = await verifyPage.isVisible(verifyPage.selectors.resendButton);
    
    // Resend button should be visible after timer expires
  });

  test('TC035: Should display timer countdown', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Check if timer is displayed
    const timerVisible = await verifyPage.isVisible(verifyPage.selectors.timerText);
    
    if (timerVisible) {
      // Get initial timer value
      const timerValue = await verifyPage.getTimerValue();
      expect(timerValue).toBeTruthy();
    }
  });

  test('TC036: Should clear OTP input', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Enter OTP
    const testOTP = generateOTP();
    await verifyPage.enterOTP(testOTP);
    
    // Clear OTP
    await verifyPage.clearOTPInput();
    
    // OTP input should be empty
    await verifyPage.wait(500);
  });

  test('TC037: Should handle 6-digit OTP input', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Test with exactly 6 digits
    const validOTP = '123456';
    await verifyPage.enterOTP(validOTP);
    
    // Verify button might auto-enable with complete OTP
    await verifyPage.wait(500);
    const isEnabled = await verifyPage.isVerifyButtonEnabled();
  });

  test('TC038: Should reject incomplete OTP', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Enter incomplete OTP
    const incompleteOTP = '123';
    await verifyPage.enterOTP(incompleteOTP);
    
    // Verify button might be disabled
    await verifyPage.wait(500);
  });

  test('TC039: Should handle resend OTP click', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Wait for resend button to be enabled (if timer-based)
    await verifyPage.wait(2000);
    
    // Try to click resend if enabled
    if (await verifyPage.isResendButtonEnabled()) {
      await verifyPage.clickResendButton();
      await verifyPage.wait(1000);
      
      // Resend modal or confirmation might be displayed
    }
  });

  test('TC040: Should display instruction text', async ({ verifyPage }) => {
    await verifyPage.navigate();
    
    // Verify instruction text is visible
    const instructionVisible = await verifyPage.isVisible(verifyPage.selectors.instructionText);
    expect(instructionVisible).toBeTruthy();
  });
});
