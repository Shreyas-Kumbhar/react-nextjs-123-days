const user = {
  name: "Shreyas",
  age: 22,
  display() {
    console.log("Goated Human Being");
  },
};
console.log(user.name);
user.display();
console.log(user.age);
user.name = "SHREYAS";
user.age = 23;
console.log(user);

// Shreyas
// Goated Human Being
// 22
// { name: 'SHREYAS', age: 23, display: [Function: display] }
