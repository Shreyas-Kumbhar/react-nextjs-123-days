promise
  .then((result) => {
    return nextOperation(result);
  })
  .then((result) => {
    return anotherOperation(result);
  })
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
