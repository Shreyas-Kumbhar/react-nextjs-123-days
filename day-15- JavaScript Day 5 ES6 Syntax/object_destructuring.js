// const { key1, key2 } = obj; // Basic
// const { key1: alias } = obj; // Renaming
// const { key1 = "default" } = obj; // Default value
// const { key1: alias = "default" } = obj; // Rename + Default
// const {
//   outer: { inner },
// } = obj; // Nested object
// const fn = ({ key1, key2 = 0 } = {}) => {}; // Function parameters

const arr = {
  name: "Shreyas",
  role: "Backend Engineering",
  location: "Kolhapur",
};
const { name, role: work, location = "Pune" } = arr;
console.log(name);
console.log(work);
console.log(location);
