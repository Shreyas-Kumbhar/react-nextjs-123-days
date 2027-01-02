function getData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error("Server error"));
    }, 2000);
  });
}

async function displayData() {
  try {
    const result = await getData();

    console.log(result);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

displayData();

console.log("Request started");
