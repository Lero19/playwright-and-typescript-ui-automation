import { Given, Then, When } from '@cucumber/cucumber';
import type { AegisWorld } from '../../src/core/World.js';
import { environment } from '../../src/config/environment.js';
import { OrderStore } from '../../src/pages/order-stores.js';
import { billingFor, testCard } from '../../src/pages/commerce.data.js';
import { commerceContext } from '../../src/pages/commerce-context.js';
import { commercePages } from '../../src/pages/commerce.page.js';

const orderStore = new OrderStore();

async function addProductFromSearch(
  world: AegisWorld,
  searchTerm: string,
  productName: string
): Promise<void> {
  await world.searchPage.search(searchTerm);
  const product = await commercePages(world).catalog.addToCart(productName);
  commerceContext(world).cart.push({ name: product.name, unitPrice: product.unitPrice, qty: 1 });
}

async function completeCheckoutForCountry(world: AegisWorld, country: string): Promise<void> {
  const details = { ...billingFor(country), email: environment.email };
  const pages = commercePages(world);
  await pages.checkout.completeCheckout(country, details, testCard());

  const context = commerceContext(world);
  context.country = country;
  context.paymentMethod = pages.checkout.paymentMethod;
  const orderTotal = pages.checkout.orderTotals?.total ?? 0;
  context.orderTotal = orderTotal > 0 ? orderTotal : context.subtotal;
}

Then('the search results should include {string}', async function(this: AegisWorld, productName: string) {
  await commercePages(this).catalog.expectSearchResultContains(productName);
});

Given('I log in using the configured customer account', async function(this: AegisWorld) {
  if (!environment.email || !environment.password) {
    throw new Error('Set TEST_USER_EMAIL and TEST_USER_PASSWORD to a registered Demo Web Shop account in .env.');
  }

  await this.loginPage.openFromHeader();
  await this.loginPage.login(environment.email, environment.password);
  await this.loginPage.expectLoggedInAs(environment.email);
});

When('I add {string} to the shopping cart', async function(this: AegisWorld, productName: string) {
  const product = await commercePages(this).catalog.addToCart(productName);
  commerceContext(this).cart.push({ name: product.name, unitPrice: product.unitPrice, qty: 1 });
});

When(
  'I add {string} to my cart from the {string} search',
  async function(this: AegisWorld, productName: string, searchTerm: string) {
    await addProductFromSearch(this, searchTerm, productName);
  }
);

When('I add a laptop and a smartphone to my cart', async function(this: AegisWorld) {
  await addProductFromSearch(this, 'laptop', '14.1-inch Laptop');
  await addProductFromSearch(this, 'smartphone', 'Smartphone');
});

When(
  'I change the quantity of {string} to {int}',
  async function(this: AegisWorld, productName: string, quantity: number) {
    const item = commerceContext(this).cart.find((line) => line.name === productName);
    if (!item) throw new Error(`No cart entry was recorded for "${productName}".`);

    const pages = commercePages(this);
    await pages.cart.openCart();
    await pages.cart.updateQuantity(productName, quantity);
    item.qty = quantity;
  }
);

When('I open the {string} category from the header', async function(this: AegisWorld, category: string) {
  await commercePages(this).navigation.openTopLevel(category);
});

Then('the {string} category page should be displayed', async function(this: AegisWorld, category: string) {
  await commercePages(this).navigation.expectCategoryPage(category);
});

Then('my cart should contain {string}', async function(this: AegisWorld, productName: string) {
  const item = commerceContext(this).cart.find((line) => line.name === productName);
  if (!item) throw new Error(`No cart entry was recorded for "${productName}".`);
  const pages = commercePages(this);
  await pages.cart.openCart();
  await pages.cart.expectLine(productName, item.unitPrice, item.qty);
  await pages.catalog.expectCartBadge(item.qty);
});

Then('my cart should contain both products', async function(this: AegisWorld) {
  const items = commerceContext(this).cart;
  const pages = commercePages(this);
  await pages.cart.openCart();
  await pages.cart.expectLineCount(items.length);
  for (const item of items) {
    await pages.cart.expectLine(item.name, item.unitPrice, item.qty);
  }
  await pages.catalog.expectCartBadge(items.reduce((total, item) => total + item.qty, 0));
});

Then(
  'the shopping cart should contain {int} unit of {string}',
  async function(this: AegisWorld, quantity: number, productName: string) {
    const item = commerceContext(this).cart.find((line) => line.name === productName);
    if (!item) throw new Error(`No recorded cart item named "${productName}" was added in this scenario.`);

    await commercePages(this).cart.expectLine(productName, item.unitPrice, quantity);
    await commercePages(this).catalog.expectCartBadge(quantity);
  }
);

Then(
  'the shopping cart should contain {int} distinct products',
  async function(this: AegisWorld, count: number) {
    const context = commerceContext(this);
    await commercePages(this).cart.expectLineCount(count);
    for (const item of context.cart) {
      await commercePages(this).cart.expectLine(item.name, item.unitPrice, item.qty);
    }
    await commercePages(this).catalog.expectCartBadge(
      context.cart.reduce((quantity, item) => quantity + item.qty, 0)
    );
  }
);

When('I clear the shopping cart', async function(this: AegisWorld) {
  await commercePages(this).cart.clearAll();
  commerceContext(this).cart = [];
});

Then('the shopping cart should be empty', async function(this: AegisWorld) {
  await commercePages(this).cart.expectEmpty();
  await commercePages(this).catalog.expectCartBadge(0);
});

When('I accept the terms and continue to checkout', async function(this: AegisWorld) {
  await commercePages(this).cart.acceptTermsAndCheckout();
});

When('I complete checkout in {string}', async function(this: AegisWorld, country: string) {
  await completeCheckoutForCountry(this, country);
});

When(
  'I complete checkout using the {string} billing profile',
  async function(this: AegisWorld, country: string) {
    const pages = commercePages(this);
    const cart = commerceContext(this).cart;
    await pages.cart.openCart();
    for (const item of cart) {
      await pages.cart.expectLine(item.name, item.unitPrice, item.qty);
    }
    await pages.cart.acceptTermsAndCheckout();
    await completeCheckoutForCountry(this, country);
  }
);

Then('the order should be confirmed', async function(this: AegisWorld) {
  const pages = commercePages(this);
  await pages.confirmation.expectSuccess();
  const orderNumber = await pages.confirmation.readOrderNumber();
  const context = commerceContext(this);
  const order = {
    orderNumber,
    products: context.cart.map((line) => line.name),
    total: context.orderTotal,
    paymentMethod: context.paymentMethod,
    country: context.country,
    placedAt: new Date().toISOString()
  };

  context.order = order;
  await orderStore.save(order);
});

Then('the cart should be empty after the order', async function(this: AegisWorld) {
  await commercePages(this).cart.openCart();
  await commercePages(this).cart.expectEmpty();
  await commercePages(this).catalog.expectCartBadge(0);
});
