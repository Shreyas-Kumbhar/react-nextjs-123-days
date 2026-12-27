const users = [
  { id: 1, name: "Aarav", active: true },
  { id: 2, name: "Meera", active: false },
];
users[0].name; // "Aarav"
for (const u of users) {
  console.log(u.name);
}
