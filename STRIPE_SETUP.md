# Stripe Payment Integration Setup

## Installation Status

✅ **Frontend Setup Complete:**
- Installed `@stripe/react-stripe-js` and `@stripe/js`
- Updated CartCheckout component with Stripe Elements
- Added Stripe card payment form
- Integrated both "Pay at Counter" and "Pay by Card" methods

✅ **Backend Setup Complete:**
- Installed `stripe/stripe-php` via Composer
- Created `StripeController` for payment intent creation
- Added Stripe configuration to `config/services.php`
- Added API route `/api/create-payment-intent`

## Environment Variables Required

Add the following to your `.env` file:

```env
STRIPE_PUBLIC_KEY=pk_test_your_public_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
VITE_STRIPE_PUBLIC_KEY=pk_test_your_public_key_here
```

## How to Get Stripe Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Sign in or create a Stripe account
3. Navigate to **Developers** > **API Keys**
4. Copy your **Publishable Key** (starts with `pk_`) and **Secret Key** (starts with `sk_`)
5. Use `pk_test_*` and `sk_test_*` keys for testing
6. Switch to live keys (`pk_live_*` and `sk_live_*`) for production

## Testing with Stripe Test Cards

Use these test card numbers while in test mode:

**Successful Payment:**
- Card Number: `4242 4242 4242 4242`
- Expiry: Any future date (e.g., 12/25)
- CVC: Any 3 digits (e.g., 123)

**Requires Authentication:**
- Card Number: `4000 0027 6000 3184`

**Declined Payment:**
- Card Number: `4000 0000 0000 0002`

**Invalid Card:**
- Card Number: `4000 0000 0000 0069`

## Features Implemented

### Pay at Counter
- Simple order submission with table number, email, phone, and special instructions
- No payment processing required

### Pay by Card
- Dynamic Stripe Card Element that appears when "Pay by Card" is selected
- Creates payment intent on backend
- Processes payment through Stripe
- Styled to match the application design
- Real-time error handling and feedback
- Secure card information handling (never stored on server)

## Payment Flow

1. User adds items to cart
2. User navigates to checkout
3. Fills in table number, email, and optional phone
4. Chooses payment method:
   - **Pay at Counter**: Submits order immediately, staff collects payment
   - **Pay by Card**: Shows Stripe card element
5. Enters card details
6. Confirms order
7. Card payment processed through Stripe
8. Order created with payment confirmation

## CSRF Protection

The API route `/api/create-payment-intent` requires CSRF token. The axios request should automatically include this from the `X-CSRF-TOKEN` header set in bootstrap.js.

## Security Notes

- Never expose STRIPE_SECRET_KEY in frontend code (it's only in .env)
- VITE_STRIPE_PUBLIC_KEY is used safely in frontend (it's meant to be public)
- All sensitive payment processing happens on the backend
- Card data is handled by Stripe, never sent through your server
- Always use HTTPS in production

## Next Steps

1. Add `.env` variables with your Stripe keys
2. Test with Stripe test card numbers above
3. Verify payment intents appear in Stripe Dashboard
4. Monitor webhook events (optional, for advanced features)
5. Switch to live keys when ready for production

## Troubleshooting

**"Invalid Stripe API Key"**
- Check that STRIPE_SECRET_KEY is correctly set in .env
- Ensure key starts with `sk_test_` or `sk_live_`

**"Could not find publishable key"**
- Check that VITE_STRIPE_PUBLIC_KEY is in .env
- Restart dev server after adding env variables

**Card element not showing**
- Ensure "Pay by Card" option is selected
- Check browser console for JavaScript errors

**Payment fails**
- Verify Stripe keys are correct
- Use Stripe test cards provided above
- Check Stripe Dashboard for error details

