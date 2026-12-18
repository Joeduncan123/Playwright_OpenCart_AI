import { Locator, Page } from "@playwright/test";

export type CustomerRegistrationData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  telephone: string;
};

export class RegisterPage {
  // Locators
  private readonly txtFirstName: Locator;
  private readonly txtLastName: Locator;
  private readonly txtEmail: Locator;
  private readonly txtPassword: Locator;
  private readonly chkPrivacyPolicy: Locator;
  private readonly btnContinue: Locator;
  private readonly accountCreatedHeading: Locator;
  private readonly txtTelephone: Locator;
  private readonly txtConfirmPassword: Locator;

  constructor(page: Page) {
    // Initialize locators with CSS selectors
    this.txtFirstName = page.getByLabel("First Name");
    this.txtLastName = page.getByLabel("Last Name");
    this.txtEmail = page.getByLabel(/e-?mail/i);
    this.txtTelephone = page.getByLabel("Telephone");
    this.txtPassword = page.getByLabel("Password", { exact: true });
    this.txtConfirmPassword = page.getByLabel("Password Confirm", { exact: true });
    this.chkPrivacyPolicy = page.locator('input[name="agree"]');
    this.btnContinue = page.getByRole("button", { name: "Continue", exact: true });
    this.accountCreatedHeading = page.getByRole("heading", {
      name: /your account has been created/i,
    });
  }

  /**
   * Completes and submits the customer registration form.
   * @param customer - Customer details to register
   */
  async completeRegistration(customer: CustomerRegistrationData): Promise<void> {
    await this.txtFirstName.fill(customer.firstName);
    await this.txtLastName.fill(customer.lastName);
    await this.txtEmail.fill(customer.email);
    await this.txtTelephone.fill(customer.telephone);
    await this.txtPassword.fill(customer.password);
    await this.txtConfirmPassword.fill(customer.password);
    await this.chkPrivacyPolicy.check();
    await this.btnContinue.click();
  }

  /**
   * Checks whether the account-created confirmation is displayed.
   * @returns Promise<boolean> - true if registration succeeded
   */
  async isRegistrationSuccessful(): Promise<boolean> {
    await this.accountCreatedHeading.waitFor({ state: "visible" }).catch(() => undefined);
    return this.accountCreatedHeading.isVisible();
  }
}
