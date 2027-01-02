const login = new Promise((resolve, reject) => {
  const success = false;
  if (success) {
    resolve("Login successful");
  } else {
    reject("Invalid Credentials");
  }
});
login
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log("Error", error);
  });
