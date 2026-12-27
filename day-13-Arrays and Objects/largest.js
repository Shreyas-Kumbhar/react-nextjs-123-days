const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
let largest;
for (const n of numbers) {
  if (n > largest) {
    largest = n;
  }
}
console.log(largest);
