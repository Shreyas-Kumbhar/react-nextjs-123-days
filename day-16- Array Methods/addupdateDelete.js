// Add
const added = [...arr, newItem];

// Update
const updated = arr.map((item) =>
  item.id === targetId ? { ...item, ...changes } : item,
);

// Delete
const deleted = arr.filter((item) => item.id !== targetId);

const obj = { id: 1, user: "A" };
const addExample = [...obj, { id: 2, user: "B" }];

const todos = [
  { id: 1, text: "Learn map", done: false },
  { id: 2, text: "Learn filter", done: false },
];
const updatedTodos = todos.map((t) => (t.id === 1 ? { ...t, done: true } : t));

console.log(todos[0].done); // false (unchanged)
console.log(updatedTodos[0].done); // true
const todos = [
  { id: 1, text: "Learn map", done: false },
  { id: 2, text: "Learn filter", done: false },
];
const updatedTodos = todos.map((t) => (t.id === 1 ? { ...t, done: true } : t));

console.log(todos[0].done); // false (unchanged)
console.log(updatedTodos[0].done); // true
