const arr = ["Backend Engineer", "Kolhapur"];
const [name = "Shreyas", role, location] = arr;
console.log(`Name: ${name} Role: ${role} Location: ${location}`);

let primary = "MySQL";
let backup = "PostgreSQL";

// Swap without a temp variable
[primary, backup] = [backup, primary];
console.log(`Primary: ${primary}, Backup: ${backup}`);

// Unpacking a tuple-like return value
const getMinMax = (nums) => [Math.min(...nums), Math.max(...nums)];
const [minVal, maxVal] = getMinMax([42, 7, 19, 88]);
console.log(`Min: ${minVal}, Max: ${maxVal}`);
