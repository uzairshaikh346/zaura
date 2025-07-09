# Stripe Payment Integration Setup Guide

This guide will help you set up Stripe payment processing for your LUXE ecommerce application.

## Prerequisites

1. A Stripe account (sign up at https://stripe.com)
2. Node.js and npm installed
3. Next.js application running

## Step 1: Get Your Stripe Keys

1. Log in to your Stripe Dashboard
2. Navigate to **Developers** > **API keys**
3. Copy your **Publishable key** and **Secret key**
4. For webhooks, go to **Developers** > **Webhooks** and create a new endpoint

## Step 2: Environment Variables

Update your `.env.local` file with your Stripe keys:

```env
# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

**Important:** 
- Use test keys for development (they start with `pk_test_` and `sk_test_`)
- Use live keys for production (they start with `pk_live_` and `sk_live_`)
- Never commit your secret keys to version control

## Step 3: Webhook Setup (Recommended)

1. In your Stripe Dashboard, go to **Developers** > **Webhooks**
2. Click **Add endpoint**
3. Set the endpoint URL to: `https://yourdomain.com/api/webhooks/stripe`
4. Select the following events:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `charge.dispute.created`
5. Copy the webhook signing secret and add it to your `.env.local`

## Step 4: Test the Integration

### Test Cards

Use these test card numbers in development:

- **Successful payment:** 4242 4242 4242 4242
- **Declined payment:** 4000 0000 0000 0002
- **Requires authentication:** 4000 0025 0000 3155

### Test Flow

1. Add items to cart
2. Go to checkout
3. Fill in shipping information
4. Use a test card number
5. Complete the payment
6. Verify the order confirmation page

## Step 5: Going Live

1. Complete your Stripe account setup
2. Replace test keys with live keys in production environment
3. Update webhook endpoint to production URL
4. Test with real payment methods in a staging environment first

## Features Included

### ✅ Implemented
- Payment Intent creation
- Secure card processing with Stripe Elements
- Order confirmation handling
- Webhook support for payment events
- Error handling and user feedback
- Mobile-responsive payment forms

### 🔄 Recommended Additions
- Order management system
- Email confirmations
- Inventory management
- Refund processing
- Subscription support (if needed)
- Multi-currency support

## Security Best Practices

1. **Never expose secret keys** - Only use publishable keys on the client side
2. **Validate webhooks** - Always verify webhook signatures
3. **Use HTTPS** - Ensure all payment pages use SSL
4. **PCI Compliance** - Stripe handles PCI compliance when using Stripe Elements
5. **Validate server-side** - Always validate payment amounts on your server

## Troubleshooting

### Common Issues

1. **"No such payment_intent" error**
   - Check that your secret key is correct
   - Ensure the payment intent ID is valid

2. **Webhook signature verification failed**
   - Verify your webhook secret is correct
   - Check that the endpoint URL is accessible

3. **Payment form not loading**
   - Check that your publishable key is correct
   - Ensure Stripe.js is loaded properly

### Debug Mode

Add this to your environment for detailed logging:
```env
STRIPE_LOG_LEVEL=debug
```

## Support

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Support](https://support.stripe.com)
- [Next.js Stripe Integration Guide](https://stripe.com/docs/payments/quickstart?lang=node)

## API Endpoints

- `POST /api/create-payment-intent` - Creates a payment intent
- `POST /api/confirm-payment` - Confirms payment status
- `POST /api/webhooks/stripe` - Handles Stripe webhooks

## File Structure

```
├── app/
│   ├── api/
│   │   ├── create-payment-intent/route.ts
│   │   ├── confirm-payment/route.ts
│   │   └── webhooks/stripe/route.ts
│   ├── checkout/page.tsx (updated)
│   └── order-confirmation/page.tsx (updated)
├── components/
│   └── StripeCheckoutForm.tsx
├── lib/
│   └── stripe.ts
└── types/index.ts (updated)
```