function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data received");
    }, 2000);
  });
}

async function displayData() {
  console.log("Fetching data...");

  const result = await getData();

  console.log(result);
}

displayData();

console.log("Other work");
