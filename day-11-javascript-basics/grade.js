const marks = 82;
if (marks < 0 || marks > 100) {
  console.log("Invalid marks");
} else if (marks >= 75) {
  console.log("Distinction");
} else if (marks >= 40) {
  console.log("Pass");
} else {
  console.log("Fail");
}
