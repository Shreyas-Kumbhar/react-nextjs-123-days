const user = {
  name: "Shreyas",

  profile: {
    skills: {
      primary: "Java",
      secondary: "JavaScript",
    },
  },
};

console.log(user.profile?.skills?.primary);

console.log(user.profile?.skills?.secondary);

// Output:
// Java
// JavaScript
