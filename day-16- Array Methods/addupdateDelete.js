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
