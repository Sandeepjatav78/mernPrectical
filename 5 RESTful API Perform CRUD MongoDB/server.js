// npm i

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://sandeep:787878@cluster0.idbjdud.mongodb.net")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


const studentSchema = new mongoose.Schema({
  name: String,
  age: Number
});

const Student = mongoose.model("Student", studentSchema);



app.post("/students", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send(student);
});

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.send(students);
});


app.get("/students/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.send(student);
});

app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.send(student);
});

app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send({ message: "Student deleted" });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});


// node server.js

// Use Thunder client in vs or postman to send or get data 


// POST http://localhost:3000/students
// Body (JSON):
// {
//   "name": "Rahul",
//   "age": 22
// }


// GET http://localhost:3000/students


// PUT http://localhost:3000/students/id_here


// by using id
// DELETE http://localhost:3000/students/id_here

