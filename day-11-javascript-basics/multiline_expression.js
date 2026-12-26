const apiUrl = "https://api.example.com";
const query = `
 GET ${apiUrl}/users
 Accept: application/json
`;
console.log(query.trim());

// GET https://api.example.com/users
//  Accept: application/json
//no need of \n
