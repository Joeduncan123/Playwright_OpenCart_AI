import { Locator, Page } from "@playwright/test";

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly btnMyAccount: Locator;
  private readonly lnkRegister: Locator;
  private readonly lnkLogin: Locator;
  private readonly txtSearch: Locator;
  private readonly btnSearch: Locator;
  private readonly lnkShoppingCart: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    //this.btnMyAccount = page.getByRole("button", { name: /my account/i });
    this.btnMyAccount = page.locator('//a[@title="My Account"]//span[text()="My Account"]');
    this.lnkRegister = page.getByRole("link", { name: "Register", exact: true });
    this.lnkLogin = page.getByRole("link", { name: "Login", exact: true });
    this.txtSearch = page.getByRole("textbox", { name: /search/i });
    //this.btnSearch = page.locator('input[name="search"] + button[type="submit"]');
    this.btnSearch = page.locator('//div[@id="search"]//button');
    this.lnkShoppingCart = page.getByRole("link", { name: /shopping cart/i });
  }

  /**
   * Checks that the storefront search control is available.
   * @returns Promise<boolean> - true if the home page is displayed
   */
  async isHomePageExists(): Promise<boolean> {
    return this.txtSearch.isVisible();
  }

  /**
   * Opens the My Account menu.
   */
  async openMyAccountMenu(): Promise<void> {
    await this.btnMyAccount.click();
  }

  /**
   * Opens the customer registration page.
   * @returns Promise<void>
   */
  async openRegistration(): Promise<void> {
    await this.openMyAccountMenu();
    await this.lnkRegister.click();
  }

  /**
   * Opens the customer login page.
   * @returns Promise<void>
   */
  async openLogin(): Promise<void> {
    await this.openMyAccountMenu();
    await this.lnkLogin.click();
  }

  /**
   * Searches the product catalog.
   * @param productName - Product name to search for
   */
  async searchProduct(productName: string): Promise<void> {
    await this.txtSearch.fill(productName);
    await this.btnSearch.click();
    await this.page.waitForURL(/route=product\/search/i);
  }

  /**
   * Opens a product from the search results.
   * @param productName - Name of the product to open
   */
  async openProduct(productName: string): Promise<void> {
    await this.page
      .getByRole("link", { name: productName, exact: true })
      .first()
      .click();
  }

  /**
   * Opens the shopping cart.
   */
  async openShoppingCart(): Promise<void> {
    await this.lnkShoppingCart.click();
  }
}
