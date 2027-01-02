const myPromise = new Promise((resolve, reject) => {
  console.log("Processing...");

  setTimeout(() => {
    resolve("Data received successfully");
  }, 2000);
});

console.log("Request sent");

myPromise.then((result) => {
  console.log(result);
});
