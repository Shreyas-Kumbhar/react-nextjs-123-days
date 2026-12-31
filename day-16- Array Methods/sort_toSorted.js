// Mutates original:
array.sort((a, b) => a - b);

// Does NOT mutate original (returns new array):
const sorted = array.toSorted((a, b) => a - b);
