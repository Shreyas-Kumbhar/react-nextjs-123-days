function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("User received");
    }, 2000);
  });
}

function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Products received");
    }, 3000);
  });
}

function getOrders() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Orders received");
    }, 1000);
  });
}

async function loadDashboard() {
  console.time("Total time");

  const results = await Promise.all([getUser(), getProducts(), getOrders()]);

  console.log(results);

  console.timeEnd("Total time");
}

loadDashboard();
