const express = require("express");
const cors = require("cors");
const fs = require("fs");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const mongoose = require("mongoose");
const User = require("./model/user.model");

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/studentdb")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// ADD USER TO MONGODB
app.post("/add-user-db", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = new User({ name, email, password });
    await user.save();
    console.log("User saved successfully");
    res.status(201).json({ message: "User added to MongoDB successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding user to MongoDB" });
  }
});

// VIEW USERS FROM MONGODB
app.get("/users-mongo", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

// EDIT USER IN MONGODB
app.put("/edit-user-mongo/:id", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const updateData = { name, email };
    if (password) updateData.password = password;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating user" });
  }
});

// DELETE USER FROM MONGODB
app.delete("/delete-user-mongo/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting user" });
  }
});

// ADD STUDENT
app.post("/add-student", upload.single("photo"), (req, res) => {
  const { idNumber, firstName, lastName, middleName, course, yearLevel } = req.body;
  const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

  const newStudent = {
    _id: uuidv4(),
    idNumber,
    firstName,
    lastName,
    middleName,
    course,
    yearLevel,
    photo: photoPath,
  };

  fs.readFile("studentsdata.json", "utf8", (err, data) => {
    let students = [];
    try { students = data ? JSON.parse(data) : []; } catch {}
    students.push(newStudent);

    fs.writeFile("studentsdata.json", JSON.stringify(students, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing file");
      res.status(201).json(newStudent);
    });
  });
});

// VIEW STUDENTS
app.get("/students", (req, res) => {
  fs.readFile("studentsdata.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");
    try {
      const students = data ? JSON.parse(data) : [];
      res.json(students);
    } catch {
      res.json([]);
    }
  });
});

// EDIT STUDENT
app.put("/edit-student/:id", upload.single("photo"), (req, res) => {
  const studentId = req.params.id;

  fs.readFile("studentsdata.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading students file");

    let students = [];
    try { students = data ? JSON.parse(data) : []; } catch { return res.status(500).send("Invalid JSON"); }

    const index = students.findIndex(s => s._id === studentId);
    if (index === -1) return res.status(404).send("Student not found");

    const { idNumber, firstName, lastName, middleName, course, yearLevel } = req.body;

    students[index] = {
      ...students[index],
      idNumber,
      firstName,
      lastName,
      middleName,
      course,
      yearLevel,
      ...(req.file && { photo: `/uploads/${req.file.filename}` }),
    };

    fs.writeFile("studentsdata.json", JSON.stringify(students, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing file");
      res.json(students[index]);
    });
  });
});

// DELETE STUDENT
app.delete("/delete-student/:id", (req, res) => {
  const studentId = req.params.id;

  fs.readFile("studentsdata.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");

    let students = [];
    try { students = data ? JSON.parse(data) : []; } catch { return res.status(500).send("Invalid JSON"); }

    const index = students.findIndex(s => s._id === studentId);
    if (index === -1) return res.status(404).send("Student not found");

    students.splice(index, 1);

    fs.writeFile("studentsdata.json", JSON.stringify(students, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing file");
      res.json({ message: "Deleted successfully" });
    });
  });
});

// ─── MISC ROUTES ──────────────────────────────────────────────────────────────

app.get("/", (req, res) => res.send("Hello, World!"));
app.get("/user/:name", (req, res) => res.send(`Welcome, ${req.params.name}!`));
app.get("/calculate/:num1/:num2", (req, res) => {
  const num1 = parseInt(req.params.num1);
  const num2 = parseInt(req.params.num2);
  res.send(`The sum of ${num1} and ${num2} is ${num1 + num2}`);
});
app.get("/search", (req, res) => {
  const query = req.query.q;
  if (!query) return res.send("Please provide a search query using ?q=your_query");
  res.send(`You searched for: ${query}`);
});

// ─── START SERVER ─────────────────────────────────────────────────────────────

const port = 1337;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});