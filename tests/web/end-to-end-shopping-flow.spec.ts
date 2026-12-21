import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { Helper } from "../../utils/helper";

/**
 * Test Case: End-to-end customer shopping flow
 *
 * Tags: @master @sanity @regression @web @end-to-end
 *
 * Steps:
 * 1) Register a new customer and verify account creation
 * 2) Log out and re-authenticate with the new credentials
 * 3) Search for MacBook and add one unit to the cart
 * 4) Validate the product, quantity, price, total, and page errors
 */
test(
  "End-to-End Shopping Flow @master @sanity @regression @web @end-to-end @e2e",
  async ({ page, homePage, registerPage, loginPage, accountPage, productPage, cartPage }) => {

    const customer = {
      firstName: RandomDataUtil.getFirstName(),
      lastName: RandomDataUtil.getLastName(),
      email: `e2e-${Date.now()}@example.com`,
      password: "Test@123456",
      telephone: `555-1234`
    };
    const { productName, productQuantity, totalPrice } = Helper.getProductDetails();
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await test.step("1) Open the storefront and register a unique customer", async () => {
      expect(await homePage.isHomePageExists()).toBeTruthy();
      await homePage.openRegistration();
      await registerPage.completeRegistration(customer);
      expect(await registerPage.isRegistrationSuccessful()).toBeTruthy();
    });

    await test.step("2) Log out of the newly created account", async () => {
      await accountPage.logout();
      expect(await accountPage.isLogoutSuccessful()).toBeTruthy();
      await accountPage.continueToHome();
      expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step("3) Log in again with the new customer credentials", async () => {
      await homePage.openLogin();
      await loginPage.login(customer.email, customer.password);
      expect(await loginPage.isLoginSuccessful()).toBeTruthy();
    });

    await test.step("4) Search for MacBook and open its product details", async () => {
      await homePage.searchProduct(productName);
      await homePage.openProduct(productName);
      expect(await productPage.isProductDisplayed(productName)).toBeTruthy();
      expect(Helper.convertPriceToNumber(await productPage.getProductPrice())).toBe(
        Helper.convertPriceToNumber(totalPrice),
      );
    });

    await test.step("5) Add one MacBook to the shopping cart", async () => {
      await productPage.setQuantity(Number(productQuantity));
      await productPage.addToCart();
      await productPage.waitForProductAdded();
      expect(await productPage.isProductAdded()).toBeTruthy();
      await productPage.openShoppingCart();
    });

    await test.step("6) Validate the cart product, quantity, price, and total", async () => {
      expect(await cartPage.isCartPageExists()).toBeTruthy();
      expect(await cartPage.isProductInCart(productName)).toBeTruthy();
      expect(await cartPage.getProductQuantity(productName)).toBe(productQuantity);
      expect(
        Helper.convertPriceToNumber(await cartPage.getProductUnitPrice(productName)),
      ).toBe(Helper.convertPriceToNumber(totalPrice));
      expect(
        Helper.convertPriceToNumber(await cartPage.getProductLineTotal(productName)),
      ).toBe(Helper.convertPriceToNumber(totalPrice));
      expect(await cartPage.getCartTotalText()).toContain(totalPrice);
    });

    await test.step("7) Confirm the journey produced no browser page errors", async () => {
      expect(pageErrors).toEqual([]);
    });

    console.log("✅ End-to-end shopping flow completed successfully.");
  },
);
