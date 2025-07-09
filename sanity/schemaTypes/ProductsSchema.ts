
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
      { title: 'Tops', value: 'Tops' },
      { title: 'Outerwear', value: 'Outerwear' },
      { title: 'Accessories', value: 'Accessories' },
      { title: 'Knitwear', value: 'Knitwear' },
      { title: 'Dresses', value: 'Dresses' },
      { title: 'Shoes', value: 'Shoes' },
      { title: 'Jewelry', value: 'Jewelry' },
      { title: 'Blazers', value: 'Blazers' },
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
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'sizes',
      title: 'Available Sizes',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'colors',
      title: 'Available Colors',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'rating',
      title: 'Rating',
      type: 'number',
      validation: ((Rule:any) => {Rule.min(0).max(5)}),
    },
    {
      name: 'reviewCount',
      title: 'Review Count',
      type: 'number',
    },
    {
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
    },
  ],
};

export default product;
