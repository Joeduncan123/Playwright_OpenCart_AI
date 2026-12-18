import { Locator, Page } from "@playwright/test";

export class ProductPage {
  // Locators
  private readonly productHeading: Locator;
  private readonly productPrice: Locator;
  private readonly txtQuantity: Locator;
  private readonly btnAddToCart: Locator;
  private readonly productAddedMessage: Locator;
  private readonly lnkShoppingCart: Locator;

  constructor(page: Page) {
    // Initialize locators with CSS selectors
    this.productHeading = page.getByRole("heading", { level: 1 });
    this.productPrice = page.getByText(/^\$\s?\d[\d,]*(?:\.\d{2})?$/).first();
    this.txtQuantity = page.locator('input[name="quantity"]');
    this.btnAddToCart = page.getByRole("button", { name: /add to cart/i });
    this.productAddedMessage = page.getByText(/you have added .* to your shopping cart/i);
    this.lnkShoppingCart = page.locator('a[href*="checkout/cart"]').first();
  }

  /**
   * Checks that the requested product details page is displayed.
   * @param productName - Expected product name
   * @returns Promise<boolean> - true if the product details are displayed
   */
  async isProductDisplayed(productName: string): Promise<boolean> {
    return (await this.productHeading.innerText()) === productName;
  }

  /**
   * Reads the displayed product price.
   * @returns Promise<string> - Product price text
   */
  async getProductPrice(): Promise<string> {
    return this.productPrice.innerText();
  }

  /**
   * Sets the product quantity.
   * @param quantity - Quantity to add to the cart
   */
  async setQuantity(quantity: number): Promise<void> {
    await this.txtQuantity.fill(String(quantity));
  }

  /**
   * Adds the product to the shopping cart.
   */
  async addToCart(): Promise<void> {
    await this.btnAddToCart.click();
  }

  /**
   * Checks whether the product-added confirmation is displayed.
   * @returns Promise<boolean> - true if the confirmation is visible
   */
  async isProductAdded(): Promise<boolean> {
    return this.productAddedMessage.isVisible();
  }

  /**
   * Waits for the product-added confirmation to appear.
   */
  async waitForProductAdded(): Promise<void> {
    await this.productAddedMessage.waitFor({ state: "visible" });
  }

  /**
   * Opens the shopping cart after adding a product.
   */
  async openShoppingCart(): Promise<void> {
    await this.lnkShoppingCart.click();
  }
}
