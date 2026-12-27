// function functionName(param1, param2) {
// // code to execute
// return result; // optional; returns undefined if omitted
// }

function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Aarav"));
// Expected Output: Hello, Aarav!

function calculateTotal(price, quantity) {
  return price * quantity;
}
console.log(calculateTotal(100, 3)); // Expected Output: 300
console.log(calculateTotal(100)); // Expected Output: NaN (100 * undefined)
console.log(calculateTotal(100, 3, 9)); // Expected Output: 300 (extra arg ignored)
