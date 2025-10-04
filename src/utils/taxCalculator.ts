import Product  from '../models/Product';
// Note: We only need to import the base class Product for type hinting and
// to access the getPriceWithTax() method, leveraging polymorphism.


export default function calculateTax(product: Product): number {
  return product.getPriceWithTax();
}