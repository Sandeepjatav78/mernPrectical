// npm i


const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    message: "File uploaded successfully",
    file: req.file.filename
  });
});

app.use("/uploads", express.static("uploads"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});




// Test in postman only

// POST http://localhost:3000/upload
// Body → form-data
// Key: image
// Value: select image file


// To see the image
// http://localhost:3000/uploads/FILE_NAME
