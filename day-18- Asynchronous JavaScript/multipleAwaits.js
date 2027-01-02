function firstTask() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("First task completed");
    }, 1000);
  });
}

function secondTask() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Second task completed");
    }, 1000);
  });
}

async function executeTasks() {
  const first = await firstTask();

  console.log(first);

  const second = await secondTask();

  console.log(second);
}

executeTasks();

console.log("Main program continues");

// Output:
// Main program continues
// First task completed
// Second task completed
