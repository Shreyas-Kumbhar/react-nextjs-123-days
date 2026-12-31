//map: used to transform each element of array
//array size will be same as original

const arr = [1, 2, 3, 4, 5];
const doubled = arr.map((n) => n * 2);
console.log(arr);
console.log(double);

//equivalent code
const nums = [1, 2, 3, 4];
const doubledA = [];
for (let i = 0; i < nums.length; i++) {
  doubledA.push(nums[i] * 2);
}
console.log(doubledA); // [2, 4, 6, 8]

const user = [
  { name: "Shreyas", age: 22 },
  { name: "Siddhi", age: 20 },
];

const names = user.map((u) => u.name);
console.log(names);
