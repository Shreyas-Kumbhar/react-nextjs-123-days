// Copying and Merging Arrays
const backend = ["Java", "Spring Boot"];
const frontend = ["HTML", "CSS", "JavaScript"];
const fullStack = [...backend, ...frontend, "React"];
console.log(backend);
console.log(fullStack);

//Copying and Merging Objects
const obj = {
  id: 1,
  name: "Shreyas",
  role: "Backend Engineer",
};
const obj2 = {
  email: "kumbharshreyas07gmail.com",
  phone: 9356465107,
};
const merge = { ...obj, ...obj2, salary: 700000 };
console.log(obj);
console.log(obj2);
console.log(merge);

//shallow copy changes
const original = {
  name: "Shreyas",
  address: { city: "Pune", pin: 411001 },
};

const shallowCopy = { ...original };

// Top-level change: SAFE (original is unchanged)
shallowCopy.name = "Amit";

// Nested change: DANGER! Mutates original too because address is shared!
shallowCopy.address.city = "Bangalore";

console.log(original.name, original.address.city);
console.log(shallowCopy.name, shallowCopy.address.city);
