const port = 8080;
let activeUsers = 10;
activeUsers = 15;

const config = { env: "dev", port: 8080 };
config.env = "prod"; // Allowed! The reference didn't change, only a property.

console.log(port);
console.log(activeUsers);
console.log(config);
