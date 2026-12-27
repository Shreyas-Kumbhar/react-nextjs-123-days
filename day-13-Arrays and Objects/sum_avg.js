const marks = [82, 74, 90, 68, 86];
let sum = 0;
for (const mark of marks) {
  sum = sum + mark;
}
const average = sum / marks.length;
console.log("Sum:", sum);
console.log("Average:", average);

// VERIFIED OUTPUT
// Sum: 400 Average: 80
