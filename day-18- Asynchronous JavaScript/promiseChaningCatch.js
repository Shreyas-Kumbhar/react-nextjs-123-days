Promise.resolve(100)

  .then((amount) => {
    console.log("Amount:", amount);

    if (amount < 500) {
      throw new Error("Minimum amount is 500");
    }

    return amount;
  })

  .then((amount) => {
    console.log("Payment accepted:", amount);
  })

  .catch((error) => {
    console.log("Error:", error.message);
  })

  .finally(() => {
    console.log("Payment process finished");
  });
