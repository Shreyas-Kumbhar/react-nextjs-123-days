try {
  // Code that might fail
} catch (error) {
  // Handle error
} finally {
  // Cleanup code
}

try {
  console.log("Start");

  throw new Error("Something went wrong");

  console.log("End");
} catch (error) {
  console.log("Error:", error.message);
}

console.log("Program continues");
