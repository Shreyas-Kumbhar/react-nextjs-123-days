function greet($name = "Guest") {
  return `Hello ${name}`;
}

console.log(greet("Shreyas")); //Hello Shreyas
console.log(greet()); //Hello Guest
