import { round2 } from './money.js';

export interface CartLine {
  name: string;
  unitPrice: number;
  qty: number;
}

export interface PlacedOrder {
  orderNumber: string;
  products: string[];
  total: number;
  paymentMethod: string;
  country: string;
  placedAt: string;
}

/**
 * Scenario-scoped state for the purchase journey.
 * Lives in a WeakMap keyed by the Cucumber world, so it is created fresh for every
 * scenario, is garbage collected with it, and needs no changes to your World class.
 */
export class CommerceContext {
  cart: CartLine[] = [];
  country = '';
  paymentMethod = '';
  paymentFee = 0;
  orderTotal = 0;
  order?: PlacedOrder;

  get subtotal(): number {
    return round2(this.cart.reduce((sum, line) => sum + line.unitPrice * line.qty, 0));
  }
}

const contexts = new WeakMap<object, CommerceContext>();

export function commerceContext(world: object): CommerceContext {
  let context = contexts.get(world);
  if (!context) {
    context = new CommerceContext();
    contexts.set(world, context);
  }
  return context;
}