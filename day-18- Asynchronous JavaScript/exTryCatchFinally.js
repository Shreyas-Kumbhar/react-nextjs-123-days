try {
  console.log("Opening connection");

  throw new Error("Connection failed");
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Closing connection");
}
