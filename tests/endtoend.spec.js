import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { HomePage } from '../Pages/HomePage';
import { CartPage } from '../Pages/CartPage';
import { productName } from './testData';

test('user can add a product to the cart', async ({ page }) => {
  const { DEMOBLAZE_USERNAME, DEMOBLAZE_PASSWORD } = process.env;

  if (!DEMOBLAZE_USERNAME || !DEMOBLAZE_PASSWORD) {
    throw new Error('Set DEMOBLAZE_USERNAME and DEMOBLAZE_PASSWORD in .env.');
  }

  const login = new LoginPage(page)
  await login.gotoLoginPage()
  await login.login(DEMOBLAZE_USERNAME, DEMOBLAZE_PASSWORD)
  await page.waitForTimeout(3000)

  const home = new HomePage(page)
  await home.addProductToCart(productName)
  await page.waitForTimeout(3000)
  await home.gotoCart()
  
  const cart = new CartPage(page)
  await page.waitForTimeout(3000)
  const status = await cart.checkProductInCart(productName);
  expect(status).toBe(true);

});