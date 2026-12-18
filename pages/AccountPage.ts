import { Locator, Page } from "@playwright/test";

export class AccountPage {
  // Locators
  private readonly btnMyAccount: Locator;
  private readonly lnkLogout: Locator;
  private readonly logoutHeading: Locator;
  private readonly btnContinue: Locator;

  constructor(page: Page) {
    // Initialize locators with CSS selectors
    //this.btnMyAccount = page.getByRole("button", { name: /my account/i });
    this.btnMyAccount = page.locator('//a[@title="My Account"]//span[text()="My Account"]');
    this.lnkLogout = page.getByRole("link", { name: "Logout", exact: true });
    this.logoutHeading = page.getByRole("heading", { name: /account logout/i });
    this.btnContinue = page.getByRole("link", { name: "Continue", exact: true });
  }

  /**
   * Logs out the current customer.
   * @returns Promise<void>
   */
  async logout(): Promise<void> {
    await this.btnMyAccount.click();
    await this.lnkLogout.first().click();
  }

  /**
   * Checks whether the logout confirmation is displayed.
   * @returns Promise<boolean> - true if logout succeeded
   */
  async isLogoutSuccessful(): Promise<boolean> {
    return this.logoutHeading.isVisible();
  }

  /**
   * Returns to the storefront after logout.
   */
  async continueToHome(): Promise<void> {
    await this.btnContinue.click();
  }
}
