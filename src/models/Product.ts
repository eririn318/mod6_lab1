export default class Product{
    sku:string;
    name: string;
    price: number;
   
 
  
constructor(sku:string, name: string, price: number) {
    this.name = name;
    this.price = price;
    this.sku = sku;


    }

  // a method that returns a formatted string with the product’s details.
  displayDetails(): string {
    return `[SKU: ${this.sku}, Product Name: ${this.name}, Costs $${this.price}`;
  } 
  
  //a method that calculates the final price of the product with tax.
  getPriceWithTax(): number {
    return this.price
  }

}
