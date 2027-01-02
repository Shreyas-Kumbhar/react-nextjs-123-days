const promise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("User fetched");
  }, 2000);
});

promise.then((result) => {
  console.log(result);
});

console.log("Waiting for user...");
