export interface BillingDetails {
  firstName: string;
  lastName: string;
  email: string;
  state: string;
  city: string;
  address1: string;
  address2?: string;
  zip: string;
  phone: string;
}

/**
 * Billing profiles keyed by the country name used in the feature file.
 * First name, last name and email are pre-filled by the shop for a signed-in customer.
 * To support another country in the Examples table, add one entry here.
 */
const billingProfiles: Record<string, BillingDetails> = {
  'United States': {
    firstName: 'Test',
    lastName: 'Customer',
    email: '',
    state: 'California',
    city: 'Los Angeles',
    address1: '1 Test Street',
    address2: 'Suite 100',
    zip: '90001',
    phone: '5555550100'
  },
  Canada: {
    firstName: 'Test',
    lastName: 'Customer',
    email: '',
    state: 'Ontario',
    city: 'Toronto',
    address1: '1 Test Street',
    zip: 'M5V 2T6',
    phone: '5555550100'
  }
};

export function billingFor(country: string): BillingDetails {
  const profile = billingProfiles[country];
  if (!profile) {
    throw new Error(
      `No billing profile for "${country}". Add one in src/pages/commerce.data.ts ` +
        `(known: ${Object.keys(billingProfiles).join(', ')}).`
    );
  }
  return profile;
}

export interface CardDetails {
  type: string;
  holder: string;
  number: string;
  month: string;
  year: string;
  code: string;
}

/** Well-known Visa test number (passes Luhn). Expiry is always next year, so it never goes stale. */
export function testCard(): CardDetails {
  return {
    type: 'Visa',
    holder: 'Test Customer',
    number: '4111111111111111',
    month: '12',
    year: String(new Date().getFullYear() + 1),
    code: '123'
  };
}

export const purchaseOrderNumber = (): string => `PO-${Date.now()}`;
