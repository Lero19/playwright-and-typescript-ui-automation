import { Given, When, Then } from '@cucumber/cucumber';
import type { AegisWorld } from '../core/World.js';


Given('I open the Demo Web Shop', async function(this:AegisWorld) {
  await this.homePage.navigate();
});

Then('the store home page should be displayed', async function(this:AegisWorld) {
  await this.getPage().locator('.header').waitFor({state:'visible'});
});

When('I open the login page', async function(this:AegisWorld) {
  await this.loginPage.openFromHeader();
});

Then('the login form should be visible', async function(this:AegisWorld) {
  await this.getPage().getByLabel('Email',{exact:true}).waitFor({state:'visible'});
  await this.getPage().getByLabel('Password',{exact:true}).waitFor({state:'visible'});
});

When('I open the registration page', async function(this:AegisWorld) {
  await this.homePage.clickRegister();
});

Then('the registration form should be visible', async function(this:AegisWorld) {
  await this.getPage().getByLabel('First name',{exact:true}).waitFor({state:'visible'});
});

When('I search for {string}', async function(this:AegisWorld,term:string) {
  await this.searchPage.search(term);
});

Then('search results should be displayed', async function(this:AegisWorld) {
  await this.getPage().locator('.search-results').waitFor({state:'visible'});
});
When('I open the shopping cart', async function(this:AegisWorld) {
  await this.cartPage.openCart();
});
Then('the shopping cart page should be displayed', async function(this:AegisWorld) {
  await this.getPage().locator('body').getByText(/shopping cart/i).first().waitFor({state:'visible'});
});
When('I open checkout', async function(this:AegisWorld) {
  await this.checkoutPage.openCheckout();
});
Then('a checkout or sign-in page should be displayed', async function(this:AegisWorld) {
  await this.getPage().locator('body').getByText(/checkout|login|sign in/i).first().waitFor({state:'visible'});
});
