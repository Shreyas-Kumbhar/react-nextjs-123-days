const allowedRoles = ["ADMIN", "USER", "MANAGER"];
const userRole = "ADMIN";
if (allowedRoles.includes(userRole)) {
  console.log("Access granted for", userRole);
} else {
  console.log("Access denied");
}
console.log("Includes GUEST?", allowedRoles.includes("GUEST"));
// EXPECTED OUTPUT
// Access granted for ADMIN Includes GUEST? false
