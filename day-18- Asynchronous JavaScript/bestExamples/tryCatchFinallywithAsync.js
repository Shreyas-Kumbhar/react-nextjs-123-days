function getUser() {
  return Promise.resolve({
    id: 101,
    name: "Shreyas",
  });
}

function getOrders() {
  return Promise.reject(new Error("Orders not found"));
}

async function showUserDetails() {
  try {
    const user = await getUser();

    console.log("User:", user.name);

    const orders = await getOrders();

    console.log("Orders:", orders);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Process completed");
  }
}

showUserDetails();
