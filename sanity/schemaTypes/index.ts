import { type SchemaTypeDefinition } from 'sanity'
import product from './ProductsSchema'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product],
}
