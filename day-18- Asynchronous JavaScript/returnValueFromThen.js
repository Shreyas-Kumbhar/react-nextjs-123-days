const p = Promise.resolve(10);
p.then((result) => {
  console.log("Original Value : ", result);
}).then((result) => {
  result = result * 2;
  console.log("Updated value : ", result);
});
