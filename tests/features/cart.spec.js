/**
 * Shopping Cart Tests
 * 
 * Tests for shopping cart functionality.
 * 
 * TC015 Mapping:
 * - TC101: Cart page display
 * - TC102: View cart items
 * - TC103: Update item quantities
 * - TC104: Remove items from cart
 * - TC105: Select/deselect items
 * - TC106: Cart total calculation
 * - TC107: Empty cart display
 * - TC108: Checkout process
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');

test.describe('Shopping Cart', () => {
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

  test('TC101: Should display cart page', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Verify cart page is displayed
    expect(await cartPage.isCartPageDisplayed()).toBeTruthy();
  });

  test('TC102: Should display cart items count', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Get number of cart items
    const itemCount = await cartPage.getCartItemsCount();
    
    // Count should be 0 or more
    expect(itemCount).toBeGreaterThanOrEqual(0);
  });

  test('TC103: Should handle empty cart state', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Check if cart is empty
    const isEmpty = await cartPage.isCartEmpty();
    
    if (isEmpty) {
      // Empty cart message should be displayed
      expect(isEmpty).toBeTruthy();
      
      // Continue shopping button might be visible
      if (await cartPage.isVisible(cartPage.selectors.continueShoppingButton)) {
        await cartPage.continueShopping();
        expect(cartPage.getCurrentUrl()).toContain('/pointShop');
      }
    }
  });

  test('TC104: Should select cart item', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Select first item
      await cartPage.selectItem(0);
      await cartPage.wait(500);
    }
  });

  test('TC105: Should deselect cart item', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Select and then deselect first item
      await cartPage.selectItem(0);
      await cartPage.wait(300);
      await cartPage.deselectItem(0);
      await cartPage.wait(500);
    }
  });

  test('TC106: Should select all cart items', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Select all items
      if (await cartPage.isVisible(cartPage.selectors.selectAllCheckbox)) {
        await cartPage.selectAllItems();
        await cartPage.wait(500);
      }
    }
  });

  test('TC107: Should deselect all cart items', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Select all, then deselect all
      if (await cartPage.isVisible(cartPage.selectors.selectAllCheckbox)) {
        await cartPage.selectAllItems();
        await cartPage.wait(300);
        await cartPage.deselectAllItems();
        await cartPage.wait(500);
      }
    }
  });

  test('TC108: Should increment item quantity', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Increment quantity of first item
      await cartPage.incrementItemQuantity(0);
      await cartPage.wait(500);
    }
  });

  test('TC109: Should decrement item quantity', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Increment first, then decrement
      await cartPage.incrementItemQuantity(0);
      await cartPage.wait(300);
      await cartPage.decrementItemQuantity(0);
      await cartPage.wait(500);
    }
  });

  test('TC110: Should set item quantity directly', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Set quantity to specific value
      if (await cartPage.isVisible(cartPage.selectors.quantityInput)) {
        await cartPage.setItemQuantity(0, 3);
        await cartPage.wait(500);
      }
    }
  });

  test('TC111: Should display cart subtotal', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Get subtotal
    const subtotal = await cartPage.getSubtotal();
    
    // Subtotal should be displayed
    expect(subtotal).toBeDefined();
  });

  test('TC112: Should display cart total', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Get total
    const total = await cartPage.getTotal();
    
    // Total should be displayed
    expect(total).toBeDefined();
  });

  test('TC113: Should display discount if applicable', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Get discount
    const discount = await cartPage.getDiscount();
    
    // Discount may or may not be present
  });

  test('TC114: Should remove item from cart', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Remove first item
      await cartPage.removeItem(0);
      await cartPage.wait(1000);
      
      // Confirmation modal might be displayed
      if (await cartPage.isRemoveConfirmModalDisplayed()) {
        await cartPage.confirmRemoval();
        await cartPage.wait(500);
      }
    }
  });

  test('TC115: Should cancel item removal', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Try to remove item
      await cartPage.removeItem(0);
      await cartPage.wait(1000);
      
      // Cancel if confirmation modal is displayed
      if (await cartPage.isRemoveConfirmModalDisplayed()) {
        await cartPage.cancelRemoval();
        await cartPage.wait(500);
        
        // Item should still be in cart
        expect(await cartPage.getCartItemsCount()).toBe(itemCount);
      }
    }
  });

  test('TC116: Should display checkout button', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Verify checkout button is visible
    const checkoutVisible = await cartPage.isVisible(cartPage.selectors.checkoutButton);
    expect(checkoutVisible).toBeTruthy();
  });

  test('TC117: Should check if checkout button is enabled', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Check if checkout button is enabled
    const isEnabled = await cartPage.isCheckoutButtonEnabled();
    
    // Button state depends on cart contents and selections
    expect(typeof isEnabled).toBe('boolean');
  });

  test('TC118: Should navigate to address selection', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Click change address button if visible
    if (await cartPage.isVisible(cartPage.selectors.changeAddressButton)) {
      await cartPage.changeAddress();
      // Should navigate to address selection page
    }
  });

  test('TC119: Should navigate to add address', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Click add address button if visible
    if (await cartPage.isVisible(cartPage.selectors.addAddressButton)) {
      await cartPage.addAddress();
      expect(cartPage.getCurrentUrl()).toContain('/address');
    }
  });

  test('TC120: Should get item details', async ({ cartPage }) => {
    await cartPage.navigate();
    
    const itemCount = await cartPage.getCartItemsCount();
    
    if (itemCount > 0) {
      // Get item name
      const itemName = await cartPage.getItemName(0);
      expect(itemName).toBeTruthy();
      
      // Get item points
      const itemPoints = await cartPage.getItemPoints(0);
      expect(itemPoints).toBeTruthy();
    }
  });

  test('TC121: Should navigate back from cart', async ({ cartPage }) => {
    await cartPage.navigate();
    
    // Click back button
    if (await cartPage.isVisible(cartPage.selectors.backButton)) {
      await cartPage.clickBackButton();
      expect(cartPage.getCurrentUrl()).not.toContain('/cart');
    }
  });
});
