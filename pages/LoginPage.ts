import { Locator, Page } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;
  // Locators
  private readonly txtEmail: Locator;
  private readonly txtPassword: Locator;
  private readonly btnLogin: Locator;
  private readonly myAccountHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    // Initialize locators with CSS selectors
    this.txtEmail = page.getByLabel(/e-?mail address/i);
    this.txtPassword = page.getByLabel("Password", { exact: true });
    this.btnLogin = page.getByRole("button", { name: "Login", exact: true });
    //this.myAccountHeading = page.getByRole("heading", { level: 1, name: "My Account", exact: true });
    this.myAccountHeading = page.locator('//div[@id="content"]/h2[text()="My Account"]');
  }

  /**
   * Signs in with customer credentials.
   * @param email - Customer email address
   * @param password - Customer password
   */
  async login(email: string, password: string): Promise<void> {
    await this.txtEmail.fill(email);
    await this.txtPassword.fill(password);
    await this.btnLogin.click();
    await this.page.waitForURL(/route=account\/account/i);
  }

  /**
   * Checks whether the authenticated account dashboard is displayed.
   * @returns Promise<boolean> - true if login succeeded
   */
  async isLoginSuccessful(): Promise<boolean> {
    await this.myAccountHeading.waitFor({ state: "visible" }).catch(() => undefined);
    return this.myAccountHeading.isVisible();
  }
}
