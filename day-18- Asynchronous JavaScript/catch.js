const promise = Promise.reject("Request failed");

promise.catch((error) => {
  console.log(error);
});
