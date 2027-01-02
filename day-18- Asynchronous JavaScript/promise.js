const myPromise = new Promise((resolve, reject) => {
  resolve("Operation is done");
});
console.log(myPromise);

const myPromise1 = new Promise((resolve, reject) => {
  reject("Something went wrong");
});

console.log(myPromise1);
