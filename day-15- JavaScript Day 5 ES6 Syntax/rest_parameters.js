// 1. Rest parameters in a function definition
const fn = (first, ...restArgs) => {
  // restArgs is a real Array of all remaining arguments
};

// 2. Rest in array destructuring
const [head, ...tail] = [1, 2, 3, 4];

// 3. Rest in object destructuring
const { id, ...otherProps } = { id: 1, name: "A", role: "Dev" };

const rankings = ["Java", "Spring Boot", "Docker", "Kubernetes"];
const [topSkill, ...otherSkills] = rankings;

console.log("Top:", topSkill);
console.log("Others:", otherSkills);

// Top: Java
// Others: [ 'Spring Boot', 'Docker', 'Kubernetes' ]
