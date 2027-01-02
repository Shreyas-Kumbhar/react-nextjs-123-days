const p = new Promise((resolve, reject) => {
  resolve("Done");
});
p.then((result) => console.log(result));
