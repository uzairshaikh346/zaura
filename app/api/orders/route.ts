// app/api/orders/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { sanityServerClient, client } from '@/sanity/lib/client';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customer, items, subtotal, shipping, total, paymentMethod, status } = body;

    // Generate unique order number
    const orderNumber = `ZAU-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Create order document in Sanity
    const order = await sanityServerClient.create({
      _type: 'order',
      orderNumber,
      customer: {
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phone: customer.phone,
        address: {
          street: customer.address.street,
          city: customer.address.city,
          state: customer.address.state,
          zipCode: customer.address.zipCode,
          country: customer.address.country
        }
      },
      items: items.map((item: any) => ({
        _key: Math.random().toString(36).substr(2, 9),
        _type: 'orderItem',
        product: {
          _type: 'reference',
          _ref: item.productId
        },
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
        image: item.image
      })),
      subtotal,
      shipping,
      total,
      paymentMethod,
      status: status || 'Pending',
      orderDate: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      orderId: order._id,
      orderNumber: orderNumber,
      message: 'Order placed successfully'
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to create order'
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const orderId = searchParams.get('orderId');

    if (orderId) {
      // Get single order
      const order = await client.fetch(
        `*[_type == "order" && _id == $orderId][0]{
          _id,
          orderNumber,
          customer,
          items[]{
            _key,
            productName,
            quantity,
            price,
            image,
            "product": product->{_id, name, image}
          },
          subtotal,
          shipping,
          total,
          paymentMethod,
          status,
          orderDate
        }`,
        { orderId }
      );

      if (!order) {
        return NextResponse.json({
          success: false,
          error: 'Order not found'
        }, { status: 404 });
      }

      return NextResponse.json({
        success: true,
        data: order
      });
    } else {
      // Get all orders
      const orders = await client.fetch(
        `*[_type == "order"] | order(orderDate desc){
          _id,
          orderNumber,
          "customerName": customer.firstName + " " + customer.lastName,
          customer,
          items,
          total,
          status,
          orderDate
        }`
      );

      return NextResponse.json({
        success: true,
        data: orders
      });
    }
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch orders'
    }, { status: 500 });
  }
}

// PUT - Update order status
export async function PUT(request: NextRequest) {
  try {
    const orderId = request.nextUrl.pathname.split('/').pop();
    const body = await request.json();
    const { status } = body;

    if (!orderId || !status) {
      return NextResponse.json({
        success: false,
        error: 'Order ID and status are required'
      }, { status: 400 });
    }

    // Update order status in Sanity
    const updatedOrder = await client
      .patch(orderId)
      .set({ status })
      .commit();

    return NextResponse.json({
      success: true,
      data: updatedOrder,
      message: 'Order status updated successfully'
    });
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to update order'
    }, { status: 500 });
  }
}