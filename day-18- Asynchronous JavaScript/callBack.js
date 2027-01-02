function greet(name, callback) {
  console.log(`Hello ${name}`);
  callback();
}

function display() {
  console.log("Have a good day!");
}
greet("Shreyas", display);
