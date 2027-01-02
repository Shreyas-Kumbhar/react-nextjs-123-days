function task1() {
  return Promise.resolve("Task 1 success");
}

function task2() {
  return Promise.reject(new Error("Task 2 failed"));
}

function task3() {
  return Promise.resolve("Task 3 success");
}

async function executeTasks() {
  try {
    const results = await Promise.all([task1(), task2(), task3()]);

    console.log(results);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

executeTasks();
