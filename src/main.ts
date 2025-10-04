import Product from './models/Product'
import PhysicalProduct from './models/PhysicalProduct'
import DigitalProduct  from './models/DigitalProduct'
import calculateTax from './utils/taxCalculator'

const macPro = new PhysicalProduct('P001', 'macPro', 1450.00, 3.5);
const softWare = new DigitalProduct('D002', 'softWare', 299.99, 15.2);
//const base = new Product('D003', 'base', 199.99);

// Create an array of products, leveraging polymorphism (Product[] type)
const products: Product[] = [macPro, softWare /*base*/];
for (const product of products)//every item of products
{
   console.log (calculateTax(product))
}

//Loop through the products and display details and prices
products.forEach((product) => {

    // Polymorphism in action: displayDetails calls the correct method for each subclass
    console.log(`\nProduct Details ${product.displayDetails()}`);
    console.log(`\nBase Price (Pre-Tax): $${product.price.toFixed(2)}`);

    // Polymorphism in action: calculateTax calls the correct getPriceWithTax()
    const finalPrice = calculateTax(product);
    if (product instanceof PhysicalProduct){
        console.log('10% Tax Applied')
    }else if(product instanceof DigitalProduct) {
        console.log('No Tax Applied')
    }
    console.log(`Final Price: $${finalPrice.toFixed(2)}`);
  });
  
