const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Server not responding");
  }, 2000);
});

promise.catch((error) => {
  console.log("Error:", error);
});

console.log("Request started");
