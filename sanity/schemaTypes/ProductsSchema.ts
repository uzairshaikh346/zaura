
const product = {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Product Name',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
    },
    {
      name: 'price',
      title: 'Price',
      type: 'number',
    },
    {
      name: 'originalPrice',
      title: 'Original Price',
      type: 'number',
    },
    {
      name: 'image',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'images',
      title: 'Gallery Images',
      type: 'array',
      of: [{ type: 'image' }],
    },
   {
  name: 'category',
  title: 'Category',
  type: 'string',
  options: {
  list: [
  { title: 'Rings', value: 'rings' },
  { title: 'Necklaces', value: 'necklaces' },
  { title: 'Earrings', value: 'earrings' },
  { title: 'Bracelets', value: 'bracelets' },
  { title: 'Bangles', value: 'bangles' },
  { title: 'Pendants', value: 'pendants' },
  { title: 'Anklets', value: 'anklets' },
  { title: 'Nose Pins', value: 'nose_pins' },
  { title: 'Brooches', value: 'brooches' },
  { title: 'Jewellery Sets', value: 'jewellery_sets' },
],

    layout: 'dropdown' // optional, 'radio' bhi use kar sakte ho
  }
},
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
    },
  ],
};

export default product;



// sanity/schemaTypes/order.ts

import { defineField, defineType } from 'sanity';

export const order = defineType({
  name: 'order',
  title: 'Orders',
  type: 'document',
  fields: [
    defineField({
      name: 'orderNumber',
      title: 'Order Number',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'customer',
      title: 'Customer Information',
      type: 'object',
      fields: [
        {
          name: 'firstName',
          title: 'First Name',
          type: 'string',
        },
        {
          name: 'lastName',
          title: 'Last Name',
          type: 'string',
        },
        {
          name: 'email',
          title: 'Email',
          type: 'string',
        },
        {
          name: 'phone',
          title: 'Phone',
          type: 'string',
        },
        {
          name: 'address',
          title: 'Address',
          type: 'object',
          fields: [
            { name: 'street', title: 'Street', type: 'string' },
            { name: 'city', title: 'City', type: 'string' },
            { name: 'state', title: 'State', type: 'string' },
            { name: 'zipCode', title: 'ZIP Code', type: 'string' },
            { name: 'country', title: 'Country', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'items',
      title: 'Order Items',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'orderItem',
          fields: [
            {
              name: 'product',
              title: 'Product',
              type: 'reference',
              to: [{ type: 'product' }],
            },
            {
              name: 'productName',
              title: 'Product Name',
              type: 'string',
            },
            {
              name: 'quantity',
              title: 'Quantity',
              type: 'number',
            },
            {
              name: 'price',
              title: 'Price',
              type: 'number',
            },
            {
              name: 'image',
              title: 'Product Image',
              type: 'string',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'subtotal',
      title: 'Subtotal',
      type: 'number',
    }),
    defineField({
      name: 'shipping',
      title: 'Shipping Cost',
      type: 'number',
    }),
    defineField({
      name: 'total',
      title: 'Total Amount',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'paymentMethod',
      title: 'Payment Method',
      type: 'string',
      options: {
        list: [
          { title: 'Cash on Delivery', value: 'Cash on Delivery' },
        ],
      },
    }),
    defineField({
      name: 'status',
      title: 'Order Status',
      type: 'string',
      options: {
        list: [
          { title: 'Pending', value: 'Pending' },
          { title: 'Confirmed', value: 'Confirmed' },
          { title: 'Processing', value: 'Processing' },
          { title: 'Shipped', value: 'Shipped' },
          { title: 'Delivered', value: 'Delivered' },
          { title: 'Cancelled', value: 'Cancelled' },
        ],
      },
      initialValue: 'Pending',
    }),
    defineField({
      name: 'orderDate',
      title: 'Order Date',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      orderNumber: 'orderNumber',
      customerName: 'customer.firstName',
      total: 'total',
      status: 'status',
    },
    prepare({ orderNumber, customerName, total, status }) {
      return {
        title: `${orderNumber} - ${customerName}`,
        subtitle: `Rs ${total.toLocaleString('en-IN')} - ${status}`,
      };
    },
  },
});


// Don't forget to add this to your sanity/schemaTypes/index.ts:
// import { order } from './order';
// export const schemaTypes = [product, order, ...];
