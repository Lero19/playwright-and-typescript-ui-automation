import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { S } from './selectors/commerce.selectors.js';
import { Logger } from '../observability/Logger.js';
import { parseMoney, round2 } from './money.js';
import type { BillingDetails, CardDetails } from './commerce.data.js';
import { LoggingUtils } from '../observability/LoggingUtils.js';

export type CheckoutStep = keyof typeof S.checkout.buttons;

export interface OrderTotals {
  subTotal: number;
  shipping: number;
  paymentFee: number;
  tax: number;
  total: number;
  /** Sum of every line that is not the total itself, used to verify the arithmetic. */
  sumOfParts: number;
}

/** One page checkout: billing -> shipping -> shipping method -> payment -> confirm. */
export class CheckoutPage extends BasePage {
  private readonly log = new Logger();
  paymentMethod = '';
  orderTotals?: OrderTotals;

  constructor(page: Page) {
    super(page);
  }

  /** Kept for common.steps.ts. */
  async openCheckout(): Promise<void> {
    await this.open('/onepagecheckout');
  }

  async expectOnCheckout(): Promise<void> {
    await expect(this.page).toHaveURL(/\/onepagecheckout/);
    await expect(this.page.locator(S.checkout.steps.billing)).toBeVisible();
  }

  private async advance(step: CheckoutStep): Promise<void> {
    const button = this.page.locator(S.checkout.buttons[step]);
    await expect(button, `"${step}" Continue button`).toBeVisible();
    this.log.info({ step }, 'Continuing checkout step');
    await button.click();
    // A step collapses once the shop accepts it; if validation fails the button stays and this times out.
    await expect(button).toBeHidden();
  }

  async fillBilling(country: string, details: BillingDetails): Promise<void> {
    await LoggingUtils.log('info', 'Entering billing address details for country: ' + country);
    await this.fillAddress(S.checkout.billingSavedAddress, S.checkout.billing, country, details);

    const sameAddress = this.page.locator(S.checkout.shipToSameAddress);
    if (await sameAddress.isVisible().catch(() => false) && !(await sameAddress.isChecked())) {
      await sameAddress.check();
    }

    await this.advance('billing');
  }

  /**
   * After billing the shop may show a shipping-address step (when "ship to the same address"
   * is off) and always shows the shipping-method step. Handle whichever appears.
   */
  async continueThroughShipping(country: string, details: BillingDetails): Promise<void> {
    const addressButton = this.page.locator(S.checkout.buttons.shipping).first();
    if (await addressButton.isVisible().catch(() => false)) {
      await this.fillAddress(
        S.checkout.shippingSavedAddress,
        S.checkout.shipping,
        country,
        details
      );
      await this.advance('shipping');
    }

    const methodButton = this.page.locator(S.checkout.buttons.shippingMethod).first();
    if (await methodButton.isVisible().catch(() => false)) {
      const options = this.page.locator(S.checkout.shippingOptions);
      if (await options.count()) {
        const checked = this.page.locator(`${S.checkout.shippingOptions}:checked`);
        if (!(await checked.count())) await options.first().check();
      }
      await this.advance('shippingMethod');
    }
  }

  async choosePaymentMethod(): Promise<void> {
    const options = this.page.locator(S.checkout.paymentOptions);
    await expect(options.first(), 'A payment method should be available').toBeVisible();

    const checked = this.page.locator(`${S.checkout.paymentOptions}:checked`);
    if (!(await checked.count())) await options.first().check();
    this.paymentMethod = (await checked.first().getAttribute('value')) ?? 'selected';
    await this.advance('paymentMethod');
  }

  async fillPaymentInformation(card: CardDetails): Promise<void> {
    const continueButton = this.page.locator(S.checkout.buttons.paymentInfo).first();
    if (!(await continueButton.isVisible().catch(() => false))) return;

    const cardNumber = this.page.locator(S.checkout.card.number);
    if (await cardNumber.isVisible().catch(() => false)) {
      const c = S.checkout.card;
      await this.page.locator(c.type).selectOption({ label: card.type });
      await this.page.locator(c.holder).fill(card.holder);
      await cardNumber.fill(card.number);
      await this.page.locator(c.month).selectOption(card.month);
      await this.page.locator(c.year).selectOption(card.year);
      await this.page.locator(c.code).fill(card.code);
    }

    await this.advance('paymentInfo');
  }

  async completeCheckout(country: string, details: BillingDetails, card: CardDetails): Promise<void> {
    await this.expectOnCheckout();
    await this.fillBilling(country, details);
    await this.continueThroughShipping(country, details);
    await this.choosePaymentMethod();
    await this.fillPaymentInformation(card);
    this.orderTotals = await this.readTotals();
    await this.advance('confirmOrder');
  }

  async readTotals(): Promise<OrderTotals> {
    const amountFor = async (label: RegExp): Promise<number> => {
      const rows = this.page.locator(S.checkout.totalRows);
      const row = rows.filter({ hasText: label }).first();
      if (!(await row.count())) return 0;
      return parseMoney(await row.locator(S.checkout.totalValue).innerText());
    };

    const subTotal = await amountFor(/sub.?total/i);
    const shipping = await amountFor(/shipping/i);
    const paymentFee = await amountFor(/payment method.*fee/i);
    const tax = await amountFor(/tax/i);
    const total = await amountFor(/order total/i);
    const sumOfParts = round2(subTotal + shipping + paymentFee + tax);
    return { subTotal, shipping, paymentFee, tax, total, sumOfParts };
  }

  private async fillAddress(
    savedAddressSelector: string,
    fields: AddressSelectors,
    country: string,
    details: BillingDetails
  ): Promise<void> {
    const saved = this.page.locator(savedAddressSelector);
    if (await saved.isVisible().catch(() => false)) {
      await saved.selectOption({ label: 'New Address' });
    }

    await this.page.locator(fields.firstName).fill(details.firstName);
    await this.page.locator(fields.lastName).fill(details.lastName);
    await this.page.locator(fields.email).fill(details.email);
    await this.page.locator(fields.country).selectOption({ label: country });

    const state = this.page.locator(fields.state);
    await state.locator('option', { hasText: details.state }).first().waitFor({ state: 'attached' });
    await state.selectOption({ label: details.state });

    await this.page.locator(fields.city).fill(details.city);
    await this.page.locator(fields.address1).fill(details.address1);
    const address2 = this.page.locator(fields.address2);
    if (details.address2 && await address2.isVisible().catch(() => false)) {
      await address2.fill(details.address2);
    }
    await this.page.locator(fields.zip).fill(details.zip);
    await this.page.locator(fields.phone).fill(details.phone);
  }
}

interface AddressSelectors {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  state: string;
  city: string;
  address1: string;
  address2: string;
  zip: string;
  phone: string;
}
