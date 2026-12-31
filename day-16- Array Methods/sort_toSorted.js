// Mutates original:
array.sort((a, b) => a - b);

// Does NOT mutate original (returns new array):
const sorted = array.toSorted((a, b) => a - b);

const arr = [1, 23, 3, 1221, 55, 6, 90, 22, 45, 4];
const ascending = arr.toSorted((a, b) => a - b);
const descending = arr.toSorted((a, b) => b - a);
