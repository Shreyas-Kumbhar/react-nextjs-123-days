// Mutates original:
array.sort((a, b) => a - b);

// Does NOT mutate original (returns new array):
const sorted = array.toSorted((a, b) => a - b);

const arr = [1, 23, 3, 1221, 55, 6, 90, 22, 45, 4];
const ascending = arr.toSorted((a, b) => a - b);
const descending = arr.toSorted((a, b) => b - a);

const items = [
  { name: "Desk", price: 5000 },
  { name: "Chair", price: 1500 },
  { name: "Lamp", price: 800 },
];
const byPrice = items.toSorted((a, b) => a.price - b.price);

console.log(byPrice.map((i) => i.name)); // ["Lamp", "Chair", "Desk"]
