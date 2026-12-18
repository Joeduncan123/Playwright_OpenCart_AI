export class Helper {
  static convertPriceToNumber(price: string): number {
    const value = price.replace(/[^0-9.]/g, "");
    return Number(value);
  }

  static getProductDetails() {
    return {
      productName: "MacBook",
      productQuantity: "1",
      totalPrice: "$602.00",
    };
  }

  static getLoginDetails() {
    return {
      email: "pavanol@xyz.com",
      password: "test@123",
    };
  }
}
