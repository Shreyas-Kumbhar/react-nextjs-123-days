const promise1 = Promise.resolve("User data");

const promise2 = Promise.resolve("Order data");

const promise3 = Promise.resolve("Payment data");

Promise.all([promise1, promise2, promise3]).then((results) => {
  console.log(results);
});
