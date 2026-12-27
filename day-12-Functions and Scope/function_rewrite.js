const addArrow = (a, b) => a + b;
const subtractArrow = (a, b) => a - b;
const multiplyArrow = (a, b) => a * b;
const divideArrow = (a, b) => {
  if (b === 0) {
    return "Error: Cannot divide by zero";
  }
  return a / b;
};
