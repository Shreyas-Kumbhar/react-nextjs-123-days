const cart = ["Book", "Pen"];
cart.push("Notebook");
console.log("After push:", cart);
const removedItem = cart.pop();
console.log("Removed:", removedItem);
console.log("After pop:", cart);

// EXPECTED OUTPUT
// After push: [ 'Book', 'Pen', 'Notebook' ] Removed: Notebook After pop: [ 'Book', 'Pen'
// ]
