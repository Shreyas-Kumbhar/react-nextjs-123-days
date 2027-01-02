async function greet() {
  return "Hello Shreyas";
}

const result = greet();

console.log(result);

async function getNumber() {
  return 100;
}

getNumber().then((num) => {
  console.log(num);
});

console.log("Done");
