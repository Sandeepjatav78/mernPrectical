// First do npm i in terminal


const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Home Page");
});

app.get("/about", (req, res) => {
  res.send("This is About Page");
});

app.get("/contact", (req, res) => {
  res.send("Contact us at support@example.com");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});


// To run type this in terminal
// node server.js


// Now Open 

// http://localhost:3000/
// http://localhost:3000/about
// http://localhost:3000/contact