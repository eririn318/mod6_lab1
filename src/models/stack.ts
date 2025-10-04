// function identity<T>(arg: T): T {
//     return arg;
//   }
  
//   console.log(identity<string>("Hello"));
//   console.log(identity<number>(42));
  
//   function print<type>(value: type): void{
//     if (typeof value ==='string') {
//       console.log(value.toUpperCase)
//     }else if(typeof value ==='number'){
//       console.log(value.toFixed(3))  }
//   }
  
//   print<string>("Hello World")
//   print<number>(12345)

// function getFirstElement<T>(arr: T[]): T {
//     return arr[0];
//   }
  
//   console.log(getFirstElement<number>([1, 2, 3, 4])); // Outputs 1
//   console.log(getFirstElement<string>(["a", "b", "c"])); // Outputs "a"
  
//   interface User {
//     username: string;
//     age: number;
//   }
  
//   const user1: User = {
//     username: 'abe',
//     age: 30
//   }
  
//   const user2: User = {
//     username: 'eriko',
//     age: 20
//   }
  
//   const user: User[] = [user1, user2];
//   const result = getFirstElement<User>(user);
//   console.log(`User::: ${result.username}`)
//   console.log(`User::: ${result.age}`);
  

//   //genetic 
// interface DataContainer<T> {
//     data: T; //annotate
//     getData: () => T; //annotate
//   }
  
//   //you do not repeat samethin like below
//   // interface stringDataContainer<T> {
//   //   data: string; 
//   //   getData: () => string; 
//   // }
  
//   // interface numberDataContainer<T> {
//   //   data: number; 
//   //   getData: () => number; 
//   // }
  
  
//   //annotate <T> -> <number>
//   const numberContainer: DataContainer<number> = {
//     data: 123,//data type of number
//     getData: function() {
//     return this.data;
//   }
//   };
  
//   //annotate<T> -> <string>
//   const stringContainer: DataContainer<string> = {
//     data: "TypeScript",//data type of string
//     getData: function() {
//     return this.data;
//   }
//   };
  
//   console.log(numberContainer.getData()); // Outputs 123
//   console.log(stringContainer.getData()); // Outputs "TypeScript"



//   class Box<T> {//you make object
//     content: T;//annotate property of content
  
  
  
//   constructor(content: T) {
//   this.content = content;//initialize roperty
//   }
  
//   getContent(): T {//return value of type T(generic) annotate
//   return this.content;
//   }
//   }
  
//   //pass value of string
//   const stringBox = new Box<string>("Hello, TypeScript!");
//   const numberBox = new Box<number>(100);
  
//   console.log(stringBox.getContent()); // Outputs "Hello, TypeScript!"
//   console.log(numberBox.getContent()); // Outputs 100

// interface HasName {
//     name: string;
//   }
  
//   interface HasPrice {
//   price: number;
//   }
  
//   //ProductWithDetails is an intersection type combining HasName and HasPrice.
//   //join this tyep into 1
//   type ProductWithDetails = HasName & HasPrice;
  
//   //so you do not need to re-declare
//   const product: ProductWithDetails = {//annotate
//   name: "Laptop",
//   price: 999.99
//   };
  
//   console.log(`${product.name} costs $${product.price}`);
 //----Unipn type-----
// function formatInput(input: string | number): string {//return type both string and "input.toFixed(2) is number"
//     if (typeof input === "number") {
//       return `Number: ${input.toFixed(2)}`;
//     } else {
//       return `String: ${input.toUpperCase()}`;
//     }
//   }
//   //input can be either a string or number, and the function handles each type differently.
  
//   console.log(formatInput(42.789)); // Outputs "Number: 42.79"
//   console.log(formatInput("hello")); // Outputs "String: HELLO"

//------Guard type------
// interface Car {
//     drive(): void;
//   }
  
//   interface Boat {
//   sail(): void;
//   }
  
//   function operateVehicle(vehicle: Car | Boat) {//vehicle can have Car type or Boat type
//   if ("drive" in vehicle) {
//   vehicle.drive();
//   } else {
//   vehicle.sail();
//   }
//   }
  
//   const myCar: Car = { drive: () => console.log("Driving the car!") };
//   const myBoat: Boat = { sail: () => console.log("Sailing the boat!") };
  
//   operateVehicle(myCar); // Outputs "Driving the car!"
//   operateVehicle(myBoat); // Outputs "Sailing the boat!"

export default class Stack <Type> {
    private arr: Type[] = [];//annotate

    constructor(){};
    //push should add an item of a generic type T to the stack.
    push(value: Type): void{//adding something to Stack
        this.arr.push(value);//new custom pushmethod, push value to arr
    }
    //pop should remove and return the item at the top of the stack.
    pop(): Type| undefined{//remove value, return the item,type
        return this.arr.pop();
    }

    //peek should return the item at the top of the stack without removing it.
    peek(): Type | undefined{
        return this.arr.at(-1);
    }
}

//[1,2,3,4]<- top of the stack
