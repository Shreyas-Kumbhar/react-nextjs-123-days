const nums = [1, 2, 3, 4, 5, 6];
const evenSquares = nums.filter((n) => n % 2 === 0).map((n) => n * n);

console.log(evenSquares); // [4, 16, 36]

const students = [
  { name: "Zoya", score: 85 },
  { name: "Amit", score: 40 },
  { name: "Kiran", score: 92 },
];
const toppers = students
  .filter((s) => s.score >= 50)
  .toSorted((a, b) => b.score - a.score)
  .map((s) => s.name);

console.log(toppers); // ["Kiran", "Zoya"]
