const globalVar = "everywhere"; // Global scope
function demo() {
  const funcVar = "only in demo"; // Function scope
  if (true) {
    const blockVar = "only in if"; // Block scope
  }
}

const appName = "SpringTracker";
function printApp() {
  console.log(appName);
}
printApp(); // Expected Output: SpringTracker

if (true) {
  let modern = "inside block";
  var legacy = "leaks out!";
}
console.log(legacy); // Expected Output: leaks out!
// console.log(modern); // ReferenceError: modern is not defined

const count = 10;
function testShadow() {
  const count = 20; // shadows global count
  if (true) {
    const count = 30; // shadows function count
    console.log("Inside if:", count); // Expected Output: Inside if: 30
  }
  console.log("Inside function:", count); // Expected Output: Inside
  //sfunction: 20
}
testShadow();
console.log("Global:", count); // Expected Output: Global: 10
