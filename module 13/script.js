// 1. Promise that resolves after 2 seconds or rejects based on a boolean flag
function fetchInternshipStatus(isSuccess) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isSuccess) {
        resolve("Status 200: MERN Stack Module 13 verified for Mathivana M A!");
      } else {
        reject(new Error("Status 500: Network timeout while verifying module."));
      }
    }, 2000);
  });
}

// 2. Async/await wrapper with try/catch error handling
async function checkStatus(flag) {
  console.log("Checking status...");
  try {
    const message = await fetchInternshipStatus(flag);
    console.log("Success:", message);
  } catch (error) {
    console.error("Caught Error:", error.message);
  }
}

// 3. Demonstrate Promise.all() running multiple async tasks concurrently
function simulateTask(taskName, delayMs) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`${taskName} completed in ${delayMs}ms`), delayMs);
  });
}

async function runAllTasks() {
  await checkStatus(true);
  await checkStatus(false);

  console.log("\nRunning concurrent tasks with Promise.all()...");
  const results = await Promise.all([
    simulateTask("Auth Service", 800),
    simulateTask("Database Sync", 1200),
    simulateTask("Cache Warmup", 500)
  ]);
  console.log("Promise.all() Results:", results);
}

runAllTasks();