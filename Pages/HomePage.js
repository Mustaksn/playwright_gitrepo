
export class HomePage {

  constructor(page) {
    this.page = page;

    this.productList = '#tbodyid div.card h4 a';
    this.addToCartbtn = 'a[onclick*="addToCart"]';
    this.cart = '#cartur';
  }

  async addProductToCart(productName) {

    // Select the requested product
    const product = this.page.locator(this.productList)
      .filter({ hasText: productName });

    await product.waitFor({ state: 'visible' });
    await product.click();

    // Handle JavaScript alert
    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });

    // Add product to cart
    await this.page.locator(this.addToCartbtn).click();
  }

  async gotoCart() {
    await this.page.locator(this.cart).click();

    // Wait until cart table is visible
    await this.page.locator('#tbodyid').waitFor({
      state: 'visible'
    });
  }
}
