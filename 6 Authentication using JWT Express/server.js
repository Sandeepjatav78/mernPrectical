// npm i



const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

const SECRET_KEY = "mysecretkey";

app.post("/login", (req, res) => {
  const { username, password } = req.body;


  if (username === "admin" && password === "1234") {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ token });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ message: "Token required" });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });

    req.user = decoded;
    next();
  });
};


app.get("/profile", verifyToken, (req, res) => {
  res.json({ message: "Welcome", user: req.user });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});



// Test it 

// POST http://localhost:3000/login
// Body:
// {
//   "username": "admin",
//   "password": "1234"
// }


// upper request give you token then use it in below one

// GET http://localhost:3000/profile
// Headers:
// authorization: TOKEN_HERE



