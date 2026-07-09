module.exports = {
  URLS: {
    BASE: 'https://www.saucedemo.com',
    INVENTORY: '/inventory.html',
    CART: '/cart.html',
    CHECKOUT_STEP_ONE: '/checkout-step-one.html',
    CHECKOUT_STEP_TWO: '/checkout-step-two.html',
    CHECKOUT_COMPLETE: '/checkout-complete.html',
  },

  MESSAGES: {
    LOCKED_USER_ERROR: 'Epic sadface: Sorry, this user has been locked out.',
    INVALID_CREDENTIALS_ERROR:
      'Epic sadface: Username and password do not match any user in this service',
    USERNAME_REQUIRED_ERROR: 'Epic sadface: Username is required',
    PASSWORD_REQUIRED_ERROR: 'Epic sadface: Password is required',
    ORDER_COMPLETE_HEADER: 'Thank you for your order!',
    ORDER_COMPLETE_TEXT:
      'Your order has been dispatched, and will arrive just as fast as the shipping method you selected!',
  },

  TIMEOUTS: {
    SHORT: 3000,
    MEDIUM: 5000,
    LONG: 10000,
  },
};
