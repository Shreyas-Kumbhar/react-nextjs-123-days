const item = array.find((el) => condition);
const hasAny = array.some((el) => condition);
const allMatch = array.every((el) => condition);

const user = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
];
const findExample1 = user.find((user) => user.id === 1);
const findExample2 = user.find((user) => user.id === 10);

const order = [
  { oid: 1, status: "PENDING" },
  { oid: 2, status: "COMPLETED" },
];
const someExample = order.some((o) => o.status === "PENDING");
console.log(someExample);

const order1 = [
  { oid: 1, status: "PENDING" },
  { oid: 2, status: "COMPLETED" },
];
const everyExample = order.every((o) => o.status === "PENDING");
console.log(everyExample);
