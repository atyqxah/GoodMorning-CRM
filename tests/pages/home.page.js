/**
 * Home Page Object Model
 * 
 * Represents the home/dashboard page after login.
 * Maps to: src/pages/Home.js
 * 
 * TC015 Test Cases Covered:
 * - TC020: Home page display and navigation
 * - TC021: Points balance display
 * - TC022: Tier information display
 * - TC023: Navigation to various sections
 * - TC024: Bottom navigation bar
 */

const BasePage = require('../utils/base-page');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      homeContainer: '#home-page',
      
      // Header elements
      welcomeText: 'text=/Welcome/i',
      userNameText: '[class*="user-name"]',
      
      // Points and tier
      pointsBalance: 'text=/points/i',
      pointsValue: '[class*="points"]',
      tierBadge: '[class*="tier"]',
      tierCard: 'text=/Classic|Gold|Platinum/i',
      
      // Navigation buttons
      uploadReceiptButton: 'button:has-text("Upload"), a[href="/upload"]',
      pointShopButton: 'button:has-text("Point Shop"), a[href="/pointShop"]',
      rewardsButton: 'button:has-text("Rewards")a[href="/reward"]',
      
      // Shop items/rewards
      shopItems: '[class*="shop-item"]',
      rewardCards: '[class*="reward"]',
      
      // Bottom navigation bar
      bottomBar: '[class*="bottom-bar"]',
      homeNavButton: 'a[href="/home"]',
      uploadNavButton: 'a[href="/upload"]',
      profileNavButton: 'a[href="/profile"]',
      
      // Campaign banners
      campaignBanner: '[class*="campaign"], [class*="banner"]',
      huatLongLongButton: 'a[href="/huatlonglong"]',
      membersDayButton: 'a[href="/members-day"]',
      
      // Profile section
      profileIcon: '[class*="profile-icon"]',
      settingsIcon: '[class*="settings"]',
      
      // Modals
      constructionModal: '.ant-modal:has-text("Construction")',
      membersDayModal: '.ant-modal:has-text("Members Day")',
    };
  }

  /**
   * Navigate to home page
   */
  async navigate() {
    await this.goto('/home');
  }

  /**
   * Check if home page is displayed
   * @returns {Promise<boolean>} True if home page is visible
   */
  async isHomePageDisplayed() {
    return await this.isVisible(this.selectors.homeContainer) ||
           await this.isVisible(this.selectors.bottomBar);
  }

  /**
   * Get points balance
   * @returns {Promise<string>} Points balance text
   */
  async getPointsBalance() {
    try {
      const pointsText = await this.getText(this.selectors.pointsValue);
      return pointsText;
    } catch {
      return '0';
    }
  }

  /**
   * Get current tier
   * @returns {Promise<string>} Current tier name
   */
  async getCurrentTier() {
    try {
      return await this.getText(this.selectors.tierBadge);
    } catch {
      return '';
    }
  }

  /**
   * Click upload receipt button
   */
  async clickUploadReceiptButton() {
    await this.click(this.selectors.uploadReceiptButton);
    await this.waitForNavigation();
  }

  /**
   * Click point shop button
   */
  async clickPointShopButton() {
    await this.click(this.selectors.pointShopButton);
    await this.waitForNavigation();
  }

  /**
   * Navigate to profile
   */
  async navigateToProfile() {
    await this.click(this.selectors.profileNavButton);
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
   * Check if bottom navigation bar is visible
   * @returns {Promise<boolean>} True if bottom bar is visible
   */
  async isBottomBarVisible() {
    return await this.isVisible(this.selectors.bottomBar);
  }

  /**
   * Get number of shop items displayed
   * @returns {Promise<number>} Count of shop items
   */
  async getShopItemsCount() {
    const items = await this.page.$$(this.selectors.shopItems);
    return items.length;
  }

  /**
   * Click on a shop item by index
   * @param {number} index - Index of the item (0-based)
   */
  async clickShopItem(index) {
    const items = await this.page.$$(this.selectors.shopItems);
    if (items[index]) {
      await items[index].click();
      await this.waitForNavigation();
    }
  }

  /**
   * Click tier card to view tier details
   */
  async clickTierCard() {
    await this.click(this.selectors.tierCard);
    await this.waitForNavigation();
  }

  /**
   * Check if welcome text is displayed
   * @returns {Promise<boolean>} True if welcome text is visible
   */
  async isWelcomeTextDisplayed() {
    return await this.isVisible(this.selectors.welcomeText);
  }

  /**
   * Navigate to Huat Long Long campaign
   */
  async navigateToHuatLongLong() {
    if (await this.isVisible(this.selectors.huatLongLongButton)) {
      await this.click(this.selectors.huatLongLongButton);
      await this.waitForNavigation();
    }
  }

  /**
   * Navigate to Members Day
   */
  async navigateToMembersDay() {
    if (await this.isVisible(this.selectors.membersDayButton)) {
      await this.click(this.selectors.membersDayButton);
      await this.waitForNavigation();
    }
  }

  /**
   * Verify user is authenticated
   * @returns {Promise<boolean>} True if user token exists
   */
  async isUserAuthenticated() {
    const token = await this.getLocalStorage('user-token');
    return token !== null && token !== '';
  }

  /**
   * Check if construction modal is displayed
   * @returns {Promise<boolean>} True if modal is visible
   */
  async isConstructionModalDisplayed() {
    return await this.isVisible(this.selectors.constructionModal);
  }
}

module.exports = HomePage;
