exports.HomePage = class HomePage {

    constructor(page) {
      this.page = page;
      this.productList = '//*[@id="tbodyid"]/div/div/div/h4/a';
      this.addToCartbtn = '//a[normalize-space()="Add to cart"]';
      this.cart = '#cartur';
    }

    async addProductToCart(productName) {
        await this.page.locator(this.productList).filter({ hasText: productName }).click();
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });
        await this.page.locator(this.addToCartbtn).click();
    }

    async gotoCart() {
        await this.page.locator(this.cart).click();
    }
};