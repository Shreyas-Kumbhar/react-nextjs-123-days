console.log("Start");

setTimeout(() => {
  console.log("Inside timeout");
}, 2000);

console.log("End");

// Start
// End
// Inside timeout

console.log("Start");

setTimeout(() => {
  console.log("Task A");
}, 2000);

setTimeout(() => {
  console.log("Task B");
}, 1000);

console.log("End");

// Output:
// Start
// End
// Task B
// Task A
