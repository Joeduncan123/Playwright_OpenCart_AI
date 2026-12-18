import { Locator, Page } from "@playwright/test";

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly pageHeading: Locator;
  private readonly cartRows: Locator;
  private readonly cartTotalRow: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.pageHeading = page.getByRole("heading", { name: /shopping cart/i });
    this.cartRows = page.getByRole("row");
    this.cartTotalRow = page.getByRole("row").filter({ hasText: /\bTotal\b/ }).last();
  }

  /**
   * Checks whether the shopping cart page is displayed.
   * @returns Promise<boolean> - true if the cart page is visible
   */
  async isCartPageExists(): Promise<boolean> {
    return this.pageHeading.isVisible();
  }

  /**
   * Finds the cart row for a product.
   * @param productName - Name of the product
   * @returns Promise<Locator> - Matching cart row
   */
  private getProductRow(productName: string): Locator {
    return this.cartRows.filter({ hasText: productName }).first();
  }

  /**
   * Checks whether the requested product is in the cart.
   * @param productName - Name of the product
   * @returns Promise<boolean> - true if the product row is visible
   */
  async isProductInCart(productName: string): Promise<boolean> {
    return this.getProductRow(productName).isVisible();
  }

  /**
   * Reads the quantity shown for a cart product.
   * @param productName - Name of the product
   * @returns Promise<string> - Cart quantity
   */
  async getProductQuantity(productName: string): Promise<string> {
   // return this.getProductRow(productName).locator('input[name="quantity"]').inputValue();
      return this.getProductRow(productName).locator('//input[contains(@name, "quantity")]').inputValue();
  }

  /**
   * Reads the unit price shown for a cart product.
   * @param productName - Name of the product
   * @returns Promise<string> - Product unit price
   */
  async getProductUnitPrice(productName: string): Promise<string> {
    return this.getProductRow(productName).getByRole("cell").nth(-2).innerText();
  }

  /**
   * Reads the line total shown for a cart product.
   * @param productName - Name of the product
   * @returns Promise<string> - Product line total
   */
  async getProductLineTotal(productName: string): Promise<string> {
    return this.getProductRow(productName).getByRole("cell").last().innerText();
  }

  /**
   * Reads the cart total summary row.
   * @returns Promise<string> - Cart total row text
   */
  async getCartTotalText(): Promise<string> {
    return this.cartTotalRow.innerText();
  }
}
