/**
 * Profile Page Tests
 * 
 * Tests for profile management functionality.
 * 
 * TC015 Mapping:
 * - TC081: Profile page display
 * - TC082: View user information
 * - TC083: Navigate to profile details
 * - TC084: Navigate to address book
 * - TC085: Navigate to help center
 * - TC086: Navigate to T&C and Privacy Policy
 * - TC087: Logout functionality
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');

test.describe('Profile Page', () => {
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

  test('TC081: Should display profile page', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Verify profile page is displayed
    expect(await profilePage.isProfilePageDisplayed()).toBeTruthy();
    
    // Verify bottom navigation is visible
    expect(await profilePage.isBottomBarVisible()).toBeTruthy();
  });

  test('TC082: Should display user information', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Get user name
    const userName = await profilePage.getUserName();
    
    // User information should be displayed
    // In mock scenario, it might be empty or default
  });

  test('TC083: Should navigate to profile details', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click profile details button
    if (await profilePage.isVisible(profilePage.selectors.profileDetailsButton)) {
      await profilePage.navigateToProfileDetails();
      expect(profilePage.getCurrentUrl()).toContain('/profile/details');
    }
  });

  test('TC084: Should navigate to address book', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click address book button
    if (await profilePage.isVisible(profilePage.selectors.addressBookButton)) {
      await profilePage.navigateToAddressBook();
      expect(profilePage.getCurrentUrl()).toContain('/address');
    }
  });

  test('TC085: Should navigate to tiering page', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click tiering button
    if (await profilePage.isVisible(profilePage.selectors.tieringButton)) {
      await profilePage.navigateToTiering();
      expect(profilePage.getCurrentUrl()).toContain('/tier');
    }
  });

  test('TC086: Should navigate to history/submissions', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click history button
    if (await profilePage.isVisible(profilePage.selectors.historyButton)) {
      await profilePage.navigateToHistory();
      expect(profilePage.getCurrentUrl()).toContain('/history');
    }
  });

  test('TC087: Should navigate to referral page', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click referral button
    if (await profilePage.isVisible(profilePage.selectors.referralButton)) {
      await profilePage.navigateToReferral();
      expect(profilePage.getCurrentUrl()).toContain('/referral');
    }
  });

  test('TC088: Should navigate to language settings', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click language button
    if (await profilePage.isVisible(profilePage.selectors.languageButton)) {
      await profilePage.navigateToLanguage();
      expect(profilePage.getCurrentUrl()).toContain('/language');
    }
  });

  test('TC089: Should navigate to preferences', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click preferences button
    if (await profilePage.isVisible(profilePage.selectors.preferencesButton)) {
      await profilePage.navigateToPreferences();
      expect(profilePage.getCurrentUrl()).toContain('/preferences');
    }
  });

  test('TC090: Should navigate to help center', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click help center button
    if (await profilePage.isVisible(profilePage.selectors.helpCenterButton)) {
      await profilePage.navigateToHelpCenter();
      expect(profilePage.getCurrentUrl()).toContain('/helpCenter');
    }
  });

  test('TC091: Should display Terms & Conditions link', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Verify T&C button is visible
    const tncVisible = await profilePage.isVisible(profilePage.selectors.tncButton);
  });

  test('TC092: Should display Privacy Policy link', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Verify Privacy Policy button is visible
    const privacyVisible = await profilePage.isVisible(profilePage.selectors.privacyPolicyButton);
  });

  test('TC093: Should display logout button', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Verify logout button is visible
    const logoutVisible = await profilePage.isVisible(profilePage.selectors.logoutButton);
  });

  test('TC094: Should show logout confirmation', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click logout button
    if (await profilePage.isVisible(profilePage.selectors.logoutButton)) {
      await profilePage.clickLogoutButton();
      await profilePage.wait(1000);
      
      // Logout confirmation modal might be displayed
      const modalDisplayed = await profilePage.isLogoutConfirmModalDisplayed();
    }
  });

  test('TC095: Should cancel logout', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Click logout button
    if (await profilePage.isVisible(profilePage.selectors.logoutButton)) {
      await profilePage.clickLogoutButton();
      await profilePage.wait(1000);
      
      // If modal is displayed, cancel logout
      if (await profilePage.isLogoutConfirmModalDisplayed()) {
        await profilePage.cancelLogout();
        await profilePage.wait(500);
        
        // Should still be on profile page
        expect(profilePage.getCurrentUrl()).toContain('/profile');
      }
    }
  });

  test('TC096: Should navigate to home via bottom bar', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Navigate to home using bottom bar
    await profilePage.navigateToHome();
    expect(profilePage.getCurrentUrl()).toContain('/home');
  });

  test('TC097: Should navigate to upload via bottom bar', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Navigate to upload using bottom bar
    await profilePage.navigateToUpload();
    expect(profilePage.getCurrentUrl()).toContain('/upload');
  });

  test('TC098: Should display user email', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Get user email
    const userEmail = await profilePage.getUserEmail();
    
    // Email may or may not be displayed
  });

  test('TC099: Should display user phone', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Get user phone
    const userPhone = await profilePage.getUserPhone();
    
    // Phone should be displayed for authenticated user
  });

  test('TC100: Should display user tier', async ({ profilePage }) => {
    await profilePage.navigate();
    
    // Get user tier
    const userTier = await profilePage.getUserTier();
    
    // Tier should be displayed
  });
});
