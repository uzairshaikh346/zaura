import { NextRequest, NextResponse } from 'next/server';
import { sanityServerClient } from '@/sanity/lib/client';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json({
        success: false,
        error: 'Status is required'
      }, { status: 400 });
    }

    // Update order status in Sanity
    const updatedOrder = await sanityServerClient
      .patch(params.id)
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