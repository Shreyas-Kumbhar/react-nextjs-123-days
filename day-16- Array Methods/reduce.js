const arr = [1, 2, 3, 4, 5];
const result = arr.reduce((total, n) => total + n, 0);
console.log(result);

const product = [
  {
    quantity: 2,
    price: 200,
  },
  {
    quantity: 1,
    price: 400,
  },
];

const total = product.reduce((bill, p) => bill + p.quantity * p.price, 0);
console.log(total);
