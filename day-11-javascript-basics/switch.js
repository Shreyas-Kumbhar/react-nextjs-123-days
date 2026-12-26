const role = "ADMIN";
switch (role) {
  case "ADMIN":
    console.log("Full access");
    break;
  case "USER":
    console.log("Read/Write own data");
    break;
  default:
    console.log("Guest access");
}
