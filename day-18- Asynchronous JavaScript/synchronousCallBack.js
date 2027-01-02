function calculate(callback) {
  console.log("Calculating...");

  callback();
}

calculate(() => {
  console.log("Calculation finished");
});

console.log("End");
