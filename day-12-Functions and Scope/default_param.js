function greet($name = "Guest") {
  return `Hello ${name}`;
}

console.log(greet("Shreyas")); //Hello Shreyas
console.log(greet()); //Hello Guest

const calculatePrice = (price, taxRate = 0.18) => {
  return price + price * taxRate;
};
console.log(calculatePrice(100)); // Expected Output: 118
console.log(calculatePrice(100, 0.05)); // Expected Output: 105
