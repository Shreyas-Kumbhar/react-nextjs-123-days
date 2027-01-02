function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data loaded");
    }, 2000);
  });
}

async function displayData() {
  const result = await getData();

  console.log(result);
}

displayData();
