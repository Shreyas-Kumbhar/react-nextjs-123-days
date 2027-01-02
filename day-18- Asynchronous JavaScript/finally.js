Promise.resolve("Success")
  .then((result) => {
    console.log(result);
  })
  .finally(() => {
    console.log("Operation finished");
  });
