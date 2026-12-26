const userInput = "";
const displayName = userInput || "Guest"; // Returns first truthy value
const isLoggedIn = true;
const badge = isLoggedIn && "Pro Member"; // Returns last value if all truthy
console.log(displayName);
console.log(badge);
console.log(!isLoggedIn);

// Guest
// Pro Member
// false
