const nums = [1, 2, 3, 4, 5];
const even = nums.filter((n) => n % 2 == 0);
console.log(even);

const user = [
  {
    name: "A",
    dept: "IT",
    verified: true,
  },
  { name: "B", dept: "IT", verified: false },
];
const filt = user.filter((u) => u.dept === "IT" && u.verified);
console(filt);

const str = ["a", "b", "c", "d"];
const str2 = "e";
const filtered = str.filter((s) =>
  s.toLowerCase().includes(str2).toLowerCase(),
);
console.log(filtered);
