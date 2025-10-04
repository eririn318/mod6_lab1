//inside MediaDeviceInfo.ts
import Stack from '../models/stack';
// /Users/mac13/Desktop/2025-rtt-54/Mod6/inventory-tracker/src/models/stack.ts


const stack= new Stack<string>();

stack.push('Apple');
stack.push('Pinapple');
stack.push('Grapes');
stack.push('Mango');

//stack.arr.shift(); can not change because it is private

const removedFruit = stack.pop();
console.log(removedFruit);

const topItem = stack.peek();
console.log(topItem);

console.log(stack);