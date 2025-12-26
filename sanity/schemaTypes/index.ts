import { type SchemaTypeDefinition } from 'sanity'
import product, { order } from './ProductsSchema'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product,order],
}
