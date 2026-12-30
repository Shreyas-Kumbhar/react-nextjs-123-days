const arr = {
  id: 1,
  info: {
    name: "Shreyas",
    role: "Backend Engineer",
    email: "backendshreyas@gmail.com",
    phone: 9356465107,
  },
  verified: true,
};

console.log(arr);

const {
  id: userId,
  info: { name, role, email, phone: contactNo = 9356465107 },
  verified,
} = arr;

console.log(userId, name, role, email, contactNo, verified);
