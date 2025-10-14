/**
 * Cart Page Object Model
 * 
 * Represents the shopping cart page.
 * Maps to: src/pages/Cart.js
 * 
 * TC015 Test Cases Covered:
 * - TC040: Cart page display
 * - TC041: View cart items
 * - TC042: Update item quantities
 * - TC043: Remove items from cart
 * - TC044: Checkout process
 */

const BasePage = require('../utils/base-page');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    
    // Selectors
    this.selectors = {
      // Main container
      cartContainer: '#cart-page',
      
      // Header
      cartHeader: 'text=/Cart|Shopping Cart/i',
      backButton: 'img[src*="arrow"], button:has-text("Back")',
      
      // Cart items
      cartItems: '[class*="cart-item"]',
      itemCheckbox: 'input[type="checkbox"]',
      itemImage: '[class*="item-image"]',
      itemName: '[class*="item-name"]',
      itemPoints: '[class*="item-points"]',
      itemQuantity: '[class*="quantity"]',
      
      // Quantity controls
      incrementButton: 'button:has-text("+")',
      decrementButton: 'button:has-text("-")',
      quantityInput: 'input[type="number"]',
      
      // Item actions
      removeButton: 'button:has-text("Remove"), img[src*="delete"], img[src*="trash"]',
      
      // Select all
      selectAllCheckbox: 'input[type="checkbox"]:has-text("Select All")',
      selectAllLabel: 'text=/Select All/i',
      
      // Summary
      subtotalLabel: 'text=/Subtotal/i',
      subtotalValue: '[class*="subtotal"]',
      discountLabel: 'text=/Discount/i',
      discountValue: '[class*="discount"]',
      totalLabel: 'text=/Total/i',
      totalValue: '[class*="total"]',
      pointsSpent: 'text=/Points Spent/i',
      
      // Checkout
      checkoutButton: 'button:has-text("Checkout"), button:has-text("Proceed")',
      
      // Empty cart
      emptyCartMessage: 'text=/empty|no items/i',
      emptyCartImage: 'img[src*="empty"]',
      continueShoppingButton: 'button:has-text("Continue Shopping"), a[href="/pointShop"]',
      
      // Modals
      removeConfirmModal: '.ant-modal:has-text("Remove"), .ant-modal:has-text("Delete")',
      confirmButton: '.ant-modal button:has-text("Yes"), .ant-modal button:has-text("Confirm")',
      cancelButton: '.ant-modal button:has-text("No"), .ant-modal button:has-text("Cancel")',
      successModal: '.ant-modal:has-text("Success")',
      errorModal: '.ant-modal:has-text("Error")',
      insufficientPointsModal: '.ant-modal:has-text("Insufficient")',
      
      // Address section
      deliveryAddress: '[class*="address"]',
      changeAddressButton: 'button:has-text("Change Address"), button:has-text("Select Address")',
      addAddressButton: 'button:has-text("Add Address"), a[href="/add/address"]',
      
      // Bottom navigation
      bottomBar: '[class*="bottom-bar"]',
    };
  }

  /**
   * Navigate to cart page
   */
  async navigate() {
    await this.goto('/cart');
  }

  /**
   * Check if cart page is displayed
   * @returns {Promise<boolean>} True if cart page is visible
   */
  async isCartPageDisplayed() {
    return await this.isVisible(this.selectors.cartContainer) ||
           await this.isVisible(this.selectors.cartHeader);
  }

  /**
   * Get number of cart items
   * @returns {Promise<number>} Count of cart items
   */
  async getCartItemsCount() {
    const items = await this.page.$$(this.selectors.cartItems);
    return items.length;
  }

  /**
   * Check if cart is empty
   * @returns {Promise<boolean>} True if cart is empty
   */
  async isCartEmpty() {
    return await this.isVisible(this.selectors.emptyCartMessage);
  }

  /**
   * Select item by index
   * @param {number} index - Index of the item (0-based)
   */
  async selectItem(index) {
    const checkboxes = await this.page.$$(this.selectors.itemCheckbox);
    if (checkboxes[index]) {
      await checkboxes[index].check();
    }
  }

  /**
   * Deselect item by index
   * @param {number} index - Index of the item (0-based)
   */
  async deselectItem(index) {
    const checkboxes = await this.page.$$(this.selectors.itemCheckbox);
    if (checkboxes[index]) {
      await checkboxes[index].uncheck();
    }
  }

  /**
   * Select all items
   */
  async selectAllItems() {
    await this.page.check(this.selectors.selectAllCheckbox);
  }

  /**
   * Deselect all items
   */
  async deselectAllItems() {
    await this.page.uncheck(this.selectors.selectAllCheckbox);
  }

  /**
   * Increment item quantity
   * @param {number} index - Index of the item
   */
  async incrementItemQuantity(index) {
    const buttons = await this.page.$$(this.selectors.incrementButton);
    if (buttons[index]) {
      await buttons[index].click();
      await this.wait(500);
    }
  }

  /**
   * Decrement item quantity
   * @param {number} index - Index of the item
   */
  async decrementItemQuantity(index) {
    const buttons = await this.page.$$(this.selectors.decrementButton);
    if (buttons[index]) {
      await buttons[index].click();
      await this.wait(500);
    }
  }

  /**
   * Set item quantity
   * @param {number} index - Index of the item
   * @param {number} quantity - Quantity to set
   */
  async setItemQuantity(index, quantity) {
    const inputs = await this.page.$$(this.selectors.quantityInput);
    if (inputs[index]) {
      await inputs[index].fill(quantity.toString());
    }
  }

  /**
   * Remove item from cart
   * @param {number} index - Index of the item
   */
  async removeItem(index) {
    const removeButtons = await this.page.$$(this.selectors.removeButton);
    if (removeButtons[index]) {
      await removeButtons[index].click();
      await this.wait(500);
    }
  }

  /**
   * Confirm item removal
   */
  async confirmRemoval() {
    await this.click(this.selectors.confirmButton);
    await this.wait(500);
  }

  /**
   * Cancel item removal
   */
  async cancelRemoval() {
    await this.click(this.selectors.cancelButton);
  }

  /**
   * Check if remove confirmation modal is displayed
   * @returns {Promise<boolean>} True if modal is visible
   */
  async isRemoveConfirmModalDisplayed() {
    return await this.isVisible(this.selectors.removeConfirmModal);
  }

  /**
   * Get subtotal value
   * @returns {Promise<string>} Subtotal points
   */
  async getSubtotal() {
    try {
      return await this.getText(this.selectors.subtotalValue);
    } catch {
      return '0';
    }
  }

  /**
   * Get total value
   * @returns {Promise<string>} Total points
   */
  async getTotal() {
    try {
      return await this.getText(this.selectors.totalValue);
    } catch {
      return '0';
    }
  }

  /**
   * Get discount value
   * @returns {Promise<string>} Discount points
   */
  async getDiscount() {
    try {
      return await this.getText(this.selectors.discountValue);
    } catch {
      return '0';
    }
  }

  /**
   * Click checkout button
   */
  async clickCheckoutButton() {
    await this.click(this.selectors.checkoutButton);
  }

  /**
   * Check if checkout button is enabled
   * @returns {Promise<boolean>} True if button is enabled
   */
  async isCheckoutButtonEnabled() {
    const button = await this.page.$(this.selectors.checkoutButton);
    if (!button) return false;
    const isDisabled = await button.getAttribute('disabled');
    return isDisabled === null;
  }

  /**
   * Change delivery address
   */
  async changeAddress() {
    await this.click(this.selectors.changeAddressButton);
    await this.waitForNavigation();
  }

  /**
   * Add new delivery address
   */
  async addAddress() {
    await this.click(this.selectors.addAddressButton);
    await this.waitForNavigation();
  }

  /**
   * Continue shopping (from empty cart)
   */
  async continueShopping() {
    await this.click(this.selectors.continueShoppingButton);
    await this.waitForNavigation();
  }

  /**
   * Check if success modal is displayed
   * @returns {Promise<boolean>} True if modal is visible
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
   * Get item name by index
   * @param {number} index - Index of the item
   * @returns {Promise<string>} Item name
   */
  async getItemName(index) {
    const items = await this.page.$$(this.selectors.itemName);
    if (items[index]) {
      return await items[index].textContent();
    }
    return '';
  }

  /**
   * Get item points by index
   * @param {number} index - Index of the item
   * @returns {Promise<string>} Item points
   */
  async getItemPoints(index) {
    const items = await this.page.$$(this.selectors.itemPoints);
    if (items[index]) {
      return await items[index].textContent();
    }
    return '0';
  }

  /**
   * Click back button
   */
  async clickBackButton() {
    await this.click(this.selectors.backButton);
    await this.waitForNavigation();
  }

  /**
   * Proceed with checkout
   */
  async proceedCheckout() {
    await this.clickCheckoutButton();
    await this.waitForNavigation();
  }
}

module.exports = CartPage;
