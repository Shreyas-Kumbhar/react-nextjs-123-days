function calculate(callback) {
  console.log("Calculating...");

  setTimeout(() => {
    callback();
  }, 2000);
}

calculate(() => {
  console.log("Calculation finished");
});

console.log("End");
