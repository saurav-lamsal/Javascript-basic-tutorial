// API --> Application Programming interface (Backend)
// Fetch API--> Returns a Promise--> Response--> .json()
//Methods--> GET, POST, PUT, DELETE

//Get excample
// const getUsers = async () => {
//   const response = fetch("url", {
//     method: "POST",
//     headers: "",
//     body: { name: "Saurav", email: "saurav@gmail" },
//   });
// };
const getUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  console.log(response, "res");

  const data = await response.json(); // converting it into json
  console.log(data, "data");
  data.map((item) => console.log(`Name: ${item.name}, Email: ${item.email}`));
}; 

//POST example
const createUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: { Content_Type: "application/json" },
    body: JSON.stringify({
      name: "Saurav Lamsal",
      email: "saurav@gmail.com",
    }),
  });
  const data = await response.json();
  console.log(data, "post data");
};

createUsers();
getUsers();
