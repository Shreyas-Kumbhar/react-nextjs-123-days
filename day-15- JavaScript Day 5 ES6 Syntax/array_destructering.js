const [first, second] = array; // Basic
const [a, , c] = array; // Skipping the 2nd item
const [x = 0, y = 0] = array; // Default values
[a, b] = [b, a]; // Swapping two variables

const techStack = ["Java", "Spring Boot", "PostgreSQL", "Docker"];

const [lang, framework] = techStack;
const [, , db, container] = techStack;

console.log(lang, framework);
console.log(db, container);

// Expected Output:

// Java Spring Boot
// PostgreSQL Docker
