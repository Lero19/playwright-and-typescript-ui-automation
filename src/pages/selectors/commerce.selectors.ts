export const S = {
  nav: {
    topMenu: '.top-menu',
    sidebarCategories: '.block-category-navigation',
    pageTitle: '.page-title h1'
  },
  search: {
    input: '#small-searchterms',
    submit: 'input.search-box-button, input.search-button',
    resultTitles: '.product-title a'
  },
  catalog: {
    productItem: '.product-item',
    productTitle: '.product-title a',
    actualPrice: '.price.actual-price, .prices .price, .product-item .price',
    listAddToCart: 'input.product-box-add-to-cart-button, button.product-box-add-to-cart-button',
    detailAddToCart: 'input.add-to-cart-button, button.add-to-cart-button',
    successBar: '#bar-notification',
    closeBar: '#bar-notification .close',
    cartLink: '.header-links a.ico-cart',
    cartQty: '.header-links a.ico-cart .cart-qty'
  },
  cart: {
    row: '.cart-item-row',
    unitPrice: '.product-unit-price',
    qtyInput: '.qty-input',
    lineTotal: '.product-subtotal',
    removeCheckbox: '.remove-from-cart input[type="checkbox"]',
    update: 'input[name="updatecart"], #updatecart',
    emptyMessage: '.order-summary-content',
    country: '#CountryId',
    state: '#StateProvinceId',
    terms: '#termsofservice',
    checkout: '#checkout',
    guestCheckout: 'input.checkout-as-guest-button'
  },
  checkout: {
    steps: {
      billing: '#opc-billing',
      shipping: '#opc-shipping',
      shippingMethod: '#opc-shipping_method',
      paymentMethod: '#opc-payment_method',
      paymentInfo: '#opc-payment_info',
      confirmOrder: '#opc-confirm_order'
    },
    buttons: {
      billing: '#billing-buttons-container .new-address-next-step-button',
      shipping: '#shipping-buttons-container .new-address-next-step-button',
      shippingMethod: '#shipping-method-buttons-container .shipping-method-next-step-button',
      paymentMethod: '#payment-method-buttons-container .payment-method-next-step-button',
      paymentInfo: '#payment-info-buttons-container .payment-info-next-step-button',
      confirmOrder: '#confirm-order-buttons-container .confirm-order-next-step-button'
    },
    billingSavedAddress: '#billing-address-select',
    billing: {
      firstName: '#BillingNewAddress_FirstName',
      lastName: '#BillingNewAddress_LastName',
      email: '#BillingNewAddress_Email',
      country: '#BillingNewAddress_CountryId',
      state: '#BillingNewAddress_StateProvinceId',
      city: '#BillingNewAddress_City',
      address1: '#BillingNewAddress_Address1',
      address2: '#BillingNewAddress_Address2',
      zip: '#BillingNewAddress_ZipPostalCode',
      phone: '#BillingNewAddress_PhoneNumber'
    },
    shipToSameAddress: '#ShipToSameAddress',
    shippingSavedAddress: '#shipping-address-select',
    shipping: {
      firstName: '#ShippingNewAddress_FirstName',
      lastName: '#ShippingNewAddress_LastName',
      email: '#ShippingNewAddress_Email',
      country: '#ShippingNewAddress_CountryId',
      state: '#ShippingNewAddress_StateProvinceId',
      city: '#ShippingNewAddress_City',
      address1: '#ShippingNewAddress_Address1',
      address2: '#ShippingNewAddress_Address2',
      zip: '#ShippingNewAddress_ZipPostalCode',
      phone: '#ShippingNewAddress_PhoneNumber'
    },
    shippingOptions: 'input[name="shippingoption"]',
    paymentOptions: 'input[name="paymentmethod"]',
    card: {
      type: '#CreditCardType',
      holder: '#CardholderName',
      number: '#CardNumber',
      month: '#ExpireMonth',
      year: '#ExpireYear',
      code: '#CardCode'
    },
    totalRows: '.cart-total tr',
    totalValue: 'td:last-child'
  },
  completed: {
    title: '.order-completed .title',
    details: '.order-completed .details',
    detailsLink: '.order-completed .details a'
  }
} as const;
