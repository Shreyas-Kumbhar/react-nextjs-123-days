for (const item of arrayName) {
  // Use item directly here
}

const arr = [1, 2, 3, 4, 5];
for (const i of arr) {
  console.log(i);
}

//summing
const numbers = [1, 2, 3, 4, 5];
let sum = 0;
for (const n of numbers) {
  sum += n;
}
console.log(sum);

// Filtering Values Into a New Array:
const scores = [45, 78, 92, 34, 60];
const passed = [];
for (const score of scores) {
  if (score >= 50) {
    passed.push(score);
  }
}
console.log("Passed scores:", passed);
// EXPECTED OUTPUT
// Passed scores: [ 78, 92, 60 ]
