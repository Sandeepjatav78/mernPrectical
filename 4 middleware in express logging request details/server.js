// npm i 


const express = require("express");
const app = express();


const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
  next();
};


app.use(logger);


app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/about", (req, res) => {
  res.send("About Page");
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});


// node server.js

// Then go to http://localhost:3000/
// it show the request time on terminal 