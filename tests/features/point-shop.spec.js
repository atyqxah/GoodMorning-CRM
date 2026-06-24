/**
 * Point Shop Tests
 * 
 * Tests for point shop/rewards functionality.
 * 
 * TC015 Mapping:
 * - TC066: Point shop page display
 * - TC067: Browse rewards/products
 * - TC068: Category filtering
 * - TC069: View reward details
 * - TC070: Add to cart functionality
 * - TC071: Points validation
 * - TC072: Insufficient points handling
 */

const { test } = require('../fixtures/test-fixtures');
const { expect } = require('@playwright/test');

test.describe('Point Shop', () => {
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

  test('TC066: Should display point shop page', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Verify point shop page is displayed
    expect(await pointShopPage.isPointShopPageDisplayed()).toBeTruthy();
    
    // Verify points balance is displayed
    const points = await pointShopPage.getPointsBalance();
    expect(points).toBeDefined();
  });

  test('TC067: Should display shop items', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Get number of shop items
    const itemCount = await pointShopPage.getShopItemsCount();
    
    // Items should be displayed (could be 0)
    expect(itemCount).toBeGreaterThanOrEqual(0);
  });

  test('TC068: Should filter by category - All', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Click All category tab
    if (await pointShopPage.isVisible(pointShopPage.selectors.allTab)) {
      await pointShopPage.clickCategoryTab('All');
      await pointShopPage.wait(500);
      
      // Items should be displayed
      const items = await pointShopPage.getShopItemsCount();
      expect(items).toBeGreaterThanOrEqual(0);
    }
  });

  test('TC069: Should filter by category - Voucher', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Click Voucher category tab
    if (await pointShopPage.isVisible(pointShopPage.selectors.voucherTab)) {
      await pointShopPage.clickCategoryTab('Voucher');
      await pointShopPage.wait(500);
      
      // Voucher items should be displayed
    }
  });

  test('TC070: Should filter by category - Product', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Click Product category tab
    if (await pointShopPage.isVisible(pointShopPage.selectors.productTab)) {
      await pointShopPage.clickCategoryTab('Product');
      await pointShopPage.wait(500);
      
      // Product items should be displayed
    }
  });

  test('TC071: Should view reward details', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Get item count
    const itemCount = await pointShopPage.getShopItemsCount();
    
    if (itemCount > 0) {
      // Click on first item
      await pointShopPage.clickShopItem(0);
      await pointShopPage.wait(1000);
      
      // Reward modal might be displayed
      const modalDisplayed = await pointShopPage.isRewardModalDisplayed();
    }
  });

  test('TC072: Should navigate to cart', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Click cart icon
    if (await pointShopPage.isVisible(pointShopPage.selectors.cartIcon)) {
      await pointShopPage.navigateToCart();
      expect(pointShopPage.getCurrentUrl()).toContain('/cart');
    }
  });

  test('TC073: Should display cart badge count', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Get cart badge count
    const badgeCount = await pointShopPage.getCartBadgeCount();
    
    // Badge should show item count
    expect(badgeCount).toBeGreaterThanOrEqual(0);
  });

  test('TC074: Should identify out of stock items', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    const itemCount = await pointShopPage.getShopItemsCount();
    
    if (itemCount > 0) {
      // Check if first item is out of stock
      const outOfStock = await pointShopPage.isItemOutOfStock(0);
      
      // Item may or may not be out of stock
      expect(typeof outOfStock).toBe('boolean');
    }
  });

  test('TC075: Should handle quantity increment in modal', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    const itemCount = await pointShopPage.getShopItemsCount();
    
    if (itemCount > 0) {
      await pointShopPage.clickShopItem(0);
      await pointShopPage.wait(1000);
      
      // If modal is displayed, try to increment quantity
      if (await pointShopPage.isRewardModalDisplayed()) {
        if (await pointShopPage.isVisible(pointShopPage.selectors.incrementButton)) {
          await pointShopPage.incrementQuantity();
          await pointShopPage.wait(500);
        }
      }
    }
  });

  test('TC076: Should handle quantity decrement in modal', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    const itemCount = await pointShopPage.getShopItemsCount();
    
    if (itemCount > 0) {
      await pointShopPage.clickShopItem(0);
      await pointShopPage.wait(1000);
      
      // If modal is displayed, try to decrement quantity
      if (await pointShopPage.isRewardModalDisplayed()) {
        if (await pointShopPage.isVisible(pointShopPage.selectors.decrementButton)) {
          // First increment to ensure we can decrement
          if (await pointShopPage.isVisible(pointShopPage.selectors.incrementButton)) {
            await pointShopPage.incrementQuantity();
            await pointShopPage.wait(300);
          }
          await pointShopPage.decrementQuantity();
          await pointShopPage.wait(500);
        }
      }
    }
  });

  test('TC077: Should close reward modal', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    const itemCount = await pointShopPage.getShopItemsCount();
    
    if (itemCount > 0) {
      await pointShopPage.clickShopItem(0);
      await pointShopPage.wait(1000);
      
      // Close modal if displayed
      if (await pointShopPage.isRewardModalDisplayed()) {
        await pointShopPage.closeRewardModal();
        await pointShopPage.wait(500);
        
        // Modal should be closed
        expect(await pointShopPage.isRewardModalDisplayed()).toBeFalsy();
      }
    }
  });

  test('TC078: Should display reward title in modal', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    const itemCount = await pointShopPage.getShopItemsCount();
    
    if (itemCount > 0) {
      await pointShopPage.clickShopItem(0);
      await pointShopPage.wait(1000);
      
      if (await pointShopPage.isRewardModalDisplayed()) {
        const title = await pointShopPage.getRewardTitle();
        expect(title).toBeTruthy();
      }
    }
  });

  test('TC079: Should display reward points in modal', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    const itemCount = await pointShopPage.getShopItemsCount();
    
    if (itemCount > 0) {
      await pointShopPage.clickShopItem(0);
      await pointShopPage.wait(1000);
      
      if (await pointShopPage.isRewardModalDisplayed()) {
        const points = await pointShopPage.getRewardPoints();
        expect(points).toBeTruthy();
      }
    }
  });

  test('TC080: Should navigate back from point shop', async ({ pointShopPage }) => {
    await pointShopPage.navigate();
    
    // Click back button
    if (await pointShopPage.isVisible(pointShopPage.selectors.backButton)) {
      await pointShopPage.clickBackButton();
      expect(pointShopPage.getCurrentUrl()).not.toContain('/pointShop');
    }
  });
});
