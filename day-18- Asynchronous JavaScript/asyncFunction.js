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

async function getUser() {
  return {
    id: 101,
    name: "Shreyas",
    role: "Java Developer",
  };
}

getUser().then((user) => {
  console.log(user.name);
  console.log(user.role);
});
