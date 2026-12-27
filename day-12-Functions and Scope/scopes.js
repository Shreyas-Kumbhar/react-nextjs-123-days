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
