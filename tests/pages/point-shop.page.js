/**
 * Point Shop Page Object Model
 * 
 * Represents the point shop/rewards page.
 * Maps to: src/pages/PointShop.js
 * 
 * TC015 Test Cases Covered:
 * - TC030: Point shop page display
 * - TC031: Browse rewards and products
 * - TC032: View reward details
 * - TC033: Add items to cart
 * - TC034: Points validation and insufficient points handling
 */

const BasePage = require('../utils/base-page');

class PointShopPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      shopContainer: '#point-shop-page',
      
      // Header
      shopHeader: 'text=/Point Shop|Rewards/i',
      backButton: 'img[src*="arrow"], button:has-text("Back")',
      cartIcon: 'img[src*="cart"], a[href="/cart"]',
      cartBadge: '[class*="cart-badge"]',
      
      // Points display
      pointsBalance: 'text=/Available Points|points/i',
      pointsValue: '[class*="points"]',
      coinIcon: 'img[src*="coin"]',
      
      // Filters and categories
      categoryTabs: '[class*="category"]',
      allTab: 'button:has-text("All")',
      voucherTab: 'button:has-text("Voucher")',
      productTab: 'button:has-text("Product")',
      
      // Shop items
      shopItems: '[class*="shop-item"]',
      rewardCards: '[class*="reward-card"]',
      itemImage: '[class*="item-image"]',
      itemName: '[class*="item-name"]',
      itemPoints: '[class*="item-points"]',
      
      // Item actions
      viewButton: 'button:has-text("View"), button:has-text("Details")',
      redeemButton: 'button:has-text("Redeem")',
      addToCartButton: 'button:has-text("Add to Cart")',
      
      // Out of stock
      outOfStockBadge: 'text=/Out of Stock/i',
      outOfStockImage: 'img[src*="outOfStock"]',
      
      // Reward details modal
      rewardModal: '.ant-modal',
      rewardImage: '.ant-modal img',
      rewardTitle: '.ant-modal h3, .ant-modal [class*="title"]',
      rewardDescription: '.ant-modal p, .ant-modal [class*="description"]',
      rewardPoints: '.ant-modal text=/points/i',
      quantitySelector: '.ant-modal input[type="number"]',
      incrementButton: '.ant-modal button:has-text("+")',
      decrementButton: '.ant-modal button:has-text("-")',
      modalRedeemButton: '.ant-modal button:has-text("Redeem")',
      modalCloseButton: '.ant-modal button.ant-modal-close',
      termsLink: '.ant-modal text=/Terms/i',
      
      // Success/Error modals
      successModal: '.ant-modal:has-text("Success")',
      errorModal: '.ant-modal:has-text("Error"), .ant-modal:has-text("Insufficient")',
      insufficientPointsModal: '.ant-modal:has-text("Insufficient Points")',
      
      // Voucher details
      voucherCode: '[class*="voucher-code"]',
      copyButton: 'button:has-text("Copy"), img[src*="copy"]',
      expiryDate: 'text=/Expires/i',
      
      // Bottom navigation
      bottomBar: '[class*="bottom-bar"]',
    };
  }

  /**
   * Navigate to point shop page
   */
  async navigate() {
    await this.goto('/pointShop');
  }

  /**
   * Check if point shop page is displayed
   * @returns {Promise<boolean>} True if point shop page is visible
   */
  async isPointShopPageDisplayed() {
    return await this.isVisible(this.selectors.shopContainer) ||
           await this.isVisible(this.selectors.shopHeader);
  }

  /**
   * Get available points balance
   * @returns {Promise<string>} Points balance
   */
  async getPointsBalance() {
    try {
      return await this.getText(this.selectors.pointsValue);
    } catch {
      return '0';
    }
  }

  /**
   * Click category tab
   * @param {string} category - Category name (All, Voucher, Product)
   */
  async clickCategoryTab(category) {
    switch (category.toLowerCase()) {
      case 'all':
        await this.click(this.selectors.allTab);
        break;
      case 'voucher':
        await this.click(this.selectors.voucherTab);
        break;
      case 'product':
        await this.click(this.selectors.productTab);
        break;
    }
    await this.wait(500);
  }

  /**
   * Get number of shop items displayed
   * @returns {Promise<number>} Count of items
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
      await this.wait(500);
    }
  }

  /**
   * Click view/details button for an item
   * @param {number} index - Index of the item (0-based)
   */
  async clickViewButton(index) {
    const viewButtons = await this.page.$$(this.selectors.viewButton);
    if (viewButtons[index]) {
      await viewButtons[index].click();
      await this.wait(500);
    }
  }

  /**
   * Click redeem button in modal
   */
  async clickRedeemButton() {
    await this.click(this.selectors.modalRedeemButton);
  }

  /**
   * Add item to cart
   * @param {number} index - Index of the item
   */
  async addItemToCart(index) {
    const addButtons = await this.page.$$(this.selectors.addToCartButton);
    if (addButtons[index]) {
      await addButtons[index].click();
      await this.wait(500);
    }
  }

  /**
   * Set quantity in reward modal
   * @param {number} quantity - Quantity to set
   */
  async setQuantity(quantity) {
    await this.fill(this.selectors.quantitySelector, quantity.toString());
  }

  /**
   * Increment quantity
   */
  async incrementQuantity() {
    await this.click(this.selectors.incrementButton);
  }

  /**
   * Decrement quantity
   */
  async decrementQuantity() {
    await this.click(this.selectors.decrementButton);
  }

  /**
   * Check if reward modal is displayed
   * @returns {Promise<boolean>} True if modal is visible
   */
  async isRewardModalDisplayed() {
    return await this.isVisible(this.selectors.rewardModal);
  }

  /**
   * Close reward modal
   */
  async closeRewardModal() {
    await this.click(this.selectors.modalCloseButton);
  }

  /**
   * Check if success modal is displayed
   * @returns {Promise<boolean>} True if success modal is visible
   */
  async isSuccessModalDisplayed() {
    return await this.isVisible(this.selectors.successModal);
  }

  /**
   * Check if insufficient points modal is displayed
   * @returns {Promise<boolean>} True if modal is visible
   */
  async isInsufficientPointsModalDisplayed() {
    return await this.isVisible(this.selectors.insufficientPointsModal);
  }

  /**
   * Navigate to cart
   */
  async navigateToCart() {
    await this.click(this.selectors.cartIcon);
    await this.waitForNavigation();
  }

  /**
   * Get cart badge count
   * @returns {Promise<number>} Cart item count
   */
  async getCartBadgeCount() {
    try {
      const badgeText = await this.getText(this.selectors.cartBadge);
      return parseInt(badgeText, 10);
    } catch {
      return 0;
    }
  }

  /**
   * Check if item is out of stock
   * @param {number} index - Index of the item
   * @returns {Promise<boolean>} True if out of stock
   */
  async isItemOutOfStock(index) {
    const items = await this.page.$$(this.selectors.shopItems);
    if (items[index]) {
      const outOfStock = await items[index].$(this.selectors.outOfStockBadge);
      return outOfStock !== null;
    }
    return false;
  }

  /**
   * Get reward title from modal
   * @returns {Promise<string>} Reward title
   */
  async getRewardTitle() {
    return await this.getText(this.selectors.rewardTitle);
  }

  /**
   * Get reward points from modal
   * @returns {Promise<string>} Reward points
   */
  async getRewardPoints() {
    return await this.getText(this.selectors.rewardPoints);
  }

  /**
   * Click terms and conditions link
   */
  async clickTermsLink() {
    await this.click(this.selectors.termsLink);
  }

  /**
   * Copy voucher code
   */
  async copyVoucherCode() {
    await this.click(this.selectors.copyButton);
  }

  /**
   * Get voucher code
   * @returns {Promise<string>} Voucher code
   */
  async getVoucherCode() {
    try {
      return await this.getText(this.selectors.voucherCode);
    } catch {
      return '';
    }
  }

  /**
   * Click back button
   */
  async clickBackButton() {
    await this.click(this.selectors.backButton);
    await this.waitForNavigation();
  }
}

module.exports = PointShopPage;
