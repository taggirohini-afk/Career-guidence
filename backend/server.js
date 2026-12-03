
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Career Guidance Backend is Running!");
});

// Courses route
app.get("/courses", (req, res) => {
  res.json([
    { id: 1, name: "Web Development", duration: "6 Months" },
    { id: 2, name: "Data Science", duration: "8 Months" },
    { id: 3, name: "Artificial Intelligence", duration: "6 Months" }
  ]);
});

// Student Registration API
app.post("/register", async (req, res) => {
  try {
    const { name, email, phone, course } = req.body;

    if (!name || !email || !phone || !course) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    const result = await pool.query(
      `INSERT INTO students (name, email, phone, course)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, email, phone, course]
    );

    res.status(201).json({
      message: "Student registered successfully!",
      student: result.rows[0]
    });

  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      message: "Registration failed"
    });
  }
});


const PORT = 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("close", () => {
  console.log("Server was closed!");
});

server.on("error", (error) => {
  console.error("Server error:", error);
});
