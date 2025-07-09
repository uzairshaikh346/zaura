import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe-server';
import { CartItem } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { items, customerInfo } = await request.json();
    const typedItems = items as CartItem[];

    // Calculate the total amount
    const calculateOrderAmount = (items: CartItem[]) => {
      const subtotal = items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      const shipping = subtotal > 100 ? 0 : 10;
      const tax = subtotal * 0.08;
      return Math.round((subtotal + shipping + tax) * 100); // Convert to cents
    };

    const amount = calculateOrderAmount(typedItems);

    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        customerEmail: customerInfo.email,
        customerName: `${customerInfo.firstName} ${customerInfo.lastName}`,
        orderItems: JSON.stringify(typedItems.map((item) => ({
          id: item.product._id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          size: item.selectedSize,
          color: item.selectedColor,
        }))),
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    return NextResponse.json(
      { error: 'Failed to create payment intent' },
      { status: 500 }
    );
  }
}