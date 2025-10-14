/**
 * Profile Page Object Model
 * 
 * Represents the user profile page.
 * Maps to: src/pages/Profile.js
 * 
 * TC015 Test Cases Covered:
 * - TC035: Profile page display
 * - TC036: View user information
 * - TC037: Navigation to profile details edit
 * - TC038: Navigation to address book
 * - TC039: Navigation to help center, T&C, Privacy Policy
 */

const BasePage = require('../utils/base-page');

class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      profileContainer: '#profile-page',
      
      // Header
      profileHeader: 'text=/Profile|Account/i',
      backButton: 'img[src*="arrow"], button:has-text("Back")',
      
      // User information
      userName: '[class*="user-name"]',
      userEmail: '[class*="user-email"]',
      userPhone: '[class*="user-phone"]',
      userTier: '[class*="tier"]',
      userPoints: 'text=/points/i',
      
      // Profile sections/menu items
      profileDetailsButton: 'text=/Profile Details|Personal Information/i, a[href="/profile/details"]',
      addressBookButton: 'text=/Address Book|Addresses/i, a[href="/allAddress"]',
      tieringButton: 'text=/Tiering|Membership/i, a[href="/tiers"]',
      historyButton: 'text=/History|Submissions/i, a[href="/history"]',
      referralButton: 'text=/Referral/i, a[href="/referral"]',
      
      // Settings and support
      languageButton: 'text=/Language/i, a[href="/language"]',
      preferencesButton: 'text=/Preferences/i, a[href="/preferences"]',
      helpCenterButton: 'text=/Help Center|FAQ/i, a[href="/helpCenter"]',
      tncButton: 'text=/Terms & Conditions|T&C/i',
      privacyPolicyButton: 'text=/Privacy Policy/i',
      
      // Logout
      logoutButton: 'button:has-text("Logout"), button:has-text("Log Out")',
      
      // Bottom navigation
      bottomBar: '[class*="bottom-bar"]',
      homeNavButton: 'a[href="/home"]',
      uploadNavButton: 'a[href="/upload"]',
      profileNavButton: 'a[href="/profile"]',
      
      // Modals
      logoutConfirmModal: '.ant-modal:has-text("Logout")',
      confirmButton: '.ant-modal button:has-text("Yes"), .ant-modal button:has-text("Confirm")',
      cancelButton: '.ant-modal button:has-text("No"), .ant-modal button:has-text("Cancel")',
    };
  }

  /**
   * Navigate to profile page
   */
  async navigate() {
    await this.goto('/profile');
  }

  /**
   * Check if profile page is displayed
   * @returns {Promise<boolean>} True if profile page is visible
   */
  async isProfilePageDisplayed() {
    return await this.isVisible(this.selectors.profileContainer) ||
           await this.isVisible(this.selectors.profileHeader);
  }

  /**
   * Get user name
   * @returns {Promise<string>} User name
   */
  async getUserName() {
    try {
      return await this.getText(this.selectors.userName);
    } catch {
      return '';
    }
  }

  /**
   * Get user email
   * @returns {Promise<string>} User email
   */
  async getUserEmail() {
    try {
      return await this.getText(this.selectors.userEmail);
    } catch {
      return '';
    }
  }

  /**
   * Get user phone
   * @returns {Promise<string>} User phone
   */
  async getUserPhone() {
    try {
      return await this.getText(this.selectors.userPhone);
    } catch {
      return '';
    }
  }

  /**
   * Get user tier
   * @returns {Promise<string>} User tier
   */
  async getUserTier() {
    try {
      return await this.getText(this.selectors.userTier);
    } catch {
      return '';
    }
  }

  /**
   * Navigate to profile details
   */
  async navigateToProfileDetails() {
    await this.click(this.selectors.profileDetailsButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to address book
   */
  async navigateToAddressBook() {
    await this.click(this.selectors.addressBookButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to tiering page
   */
  async navigateToTiering() {
    await this.click(this.selectors.tieringButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to history/submissions
   */
  async navigateToHistory() {
    await this.click(this.selectors.historyButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to referral page
   */
  async navigateToReferral() {
    await this.click(this.selectors.referralButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to language settings
   */
  async navigateToLanguage() {
    await this.click(this.selectors.languageButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to preferences
   */
  async navigateToPreferences() {
    await this.click(this.selectors.preferencesButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to help center
   */
  async navigateToHelpCenter() {
    await this.click(this.selectors.helpCenterButton);
    await this.waitForNavigation();
  }

  /**
   * Click Terms & Conditions
   */
  async clickTermsAndConditions() {
    await this.click(this.selectors.tncButton);
  }

  /**
   * Click Privacy Policy
   */
  async clickPrivacyPolicy() {
    await this.click(this.selectors.privacyPolicyButton);
  }

  /**
   * Click logout button
   */
  async clickLogoutButton() {
    await this.click(this.selectors.logoutButton);
  }

  /**
   * Confirm logout
   */
  async confirmLogout() {
    await this.click(this.selectors.confirmButton);
    await this.waitForNavigation();
  }

  /**
   * Cancel logout
   */
  async cancelLogout() {
    await this.click(this.selectors.cancelButton);
  }

  /**
   * Check if logout confirmation modal is displayed
   * @returns {Promise<boolean>} True if modal is visible
   */
  async isLogoutConfirmModalDisplayed() {
    return await this.isVisible(this.selectors.logoutConfirmModal);
  }

  /**
   * Complete logout flow
   */
  async logout() {
    await this.clickLogoutButton();
    if (await this.isLogoutConfirmModalDisplayed()) {
      await this.confirmLogout();
    }
  }

  /**
   * Check if bottom navigation bar is visible
   * @returns {Promise<boolean>} True if bottom bar is visible
   */
  async isBottomBarVisible() {
    return await this.isVisible(this.selectors.bottomBar);
  }

  /**
   * Navigate to home via bottom bar
   */
  async navigateToHome() {
    await this.click(this.selectors.homeNavButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to upload via bottom bar
   */
  async navigateToUpload() {
    await this.click(this.selectors.uploadNavButton);
    await this.waitForNavigation();
  }

  /**
   * Click back button
   */
  async clickBackButton() {
    await this.click(this.selectors.backButton);
    await this.waitForNavigation();
  }
}

module.exports = ProfilePage;
