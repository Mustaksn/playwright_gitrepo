
import { test, expect } from '@playwright/test';

import { LoginPage } from '../Pages/LoginPage.js';
import { HomePage } from '../Pages/HomePage.js';
import { CartPage } from '../Pages/CartPage.js';

import { productName } from './testData.js';

test('user can add a product to the cart', async ({ page }) => {

  const {
    DEMOBLAZE_USERNAME,
    DEMOBLAZE_PASSWORD
  } = process.env;

  if (!DEMOBLAZE_USERNAME || !DEMOBLAZE_PASSWORD) {
    throw new Error(
      'Set DEMOBLAZE_USERNAME and DEMOBLAZE_PASSWORD.'
    );
  }

  // Login
  const login = new LoginPage(page);

  await login.gotoLoginPage();

  await login.login(
    DEMOBLAZE_USERNAME,
    DEMOBLAZE_PASSWORD
  );

  // Add product to cart
  const home = new HomePage(page);

  await home.addProductToCart(productName);

  // Navigate to cart
  await home.gotoCart();

  // Verify product in cart
  const cart = new CartPage(page);

  const status = await cart.checkProductInCart(productName);

  expect(status).toBe(true);

});
