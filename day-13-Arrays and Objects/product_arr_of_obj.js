const products = [
  { name: "Mouse", price: 450 },
  { name: "Keyboard", price: 1200 },
  { name: "Notebook", price: 180 },
  { name: "Headphones", price: 1850 },
  { name: "Lamp", price: 750 },
];
for (const product of products) {
  if (product.price > 500) {
    console.log(product.name + " - ₹" + product.price);
  }
}

// VERIFIED OUTPUT
// Keyboard - ₹1200 Headphones - ₹1850 Lamp - ₹750
