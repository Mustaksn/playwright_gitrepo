
export class CartPage {

  constructor(page) {
    this.page = page;

    this.noOfProducts = '//tbody[@id="tbodyid"]/tr/td[2]';
  }

  async checkProductInCart(productName) {

    // Wait for cart table to load
    await this.page.locator('#tbodyid').waitFor({
      state: 'visible'
    });

    // Get all product names
    const productsInCart = await this.page.locator(this.noOfProducts).allTextContents();

    console.log('Products available in cart:', productsInCart);

    // Check whether expected product exists
    return productsInCart.some(
      product => product.trim() === productName.trim()
    );
  }
}
