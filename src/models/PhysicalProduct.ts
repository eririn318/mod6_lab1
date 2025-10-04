
import Product from "./Product";


export default class PhysicalProduct extends Product {
  weight: number;
  newTaxRate: number = 0.1

constructor(sku: string, name: string, price: number, weight: number) {
// super keyword is used in the constructor to call the parent class’s constructor.(Product.ts)
super(sku, name, price);
this.weight = weight;
}

get formattedWeight(): string{
    return `${this.weight.toFixed(2)} kg`
}

getPriceWithTax(): number {
    return this.price * (this.newTaxRate +1)
}

displayDetails(): string {
    return `${super.displayDetails()} | weight: ${this.formattedWeight}]`
}

}
