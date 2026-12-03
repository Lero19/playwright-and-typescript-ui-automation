import type { AegisWorld } from '../core/World.js';
import { NavigationPage } from './navigation.page.js';
import { CatalogPage } from './catalog.page.js';
import { CartPage } from './cart.page.js';
import { CheckoutPage } from './checkout.page.js';
import { OrderConfirmationPage } from './order.confirmation.page.js';

export interface CommercePages {
  navigation: NavigationPage;
  catalog: CatalogPage;
  cart: CartPage;
  checkout: CheckoutPage;
  confirmation: OrderConfirmationPage;
}

const cache = new WeakMap<object, CommercePages>();

/**
 * Builds the commerce page objects on demand and memoises them per scenario,
 * so you do not have to touch AegisWorld to register five new properties.
 * Once you are happy, you can move these onto the world.
 */
export function commercePages(world: AegisWorld): CommercePages {
  let pages = cache.get(world);
  if (!pages) {
    const page = world.getPage();
    pages = {
      navigation: new NavigationPage(page),
      catalog: new CatalogPage(page),
      cart: new CartPage(page),
      checkout: new CheckoutPage(page),
      confirmation: new OrderConfirmationPage(page)
    };
    cache.set(world, pages);
  }
  return pages;
}
