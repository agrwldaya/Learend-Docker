import express from "express";
import pkg from "pg";
import cors from "cors";

const { Pool } = pkg;
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ PostgreSQL connection (works both in Docker and locally)
const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost", // use 'postgres' inside Docker
  database: process.env.DB_NAME || "myappdb",
  password: process.env.DB_PASSWORD || "root",
  port: process.env.DB_PORT || 5432,
});

// ✅ Ensure students table exists
const initializeDatabase = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS students (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        rollno VARCHAR(50) NOT NULL
      );
    `);
    console.log("✅ Students table is ready");
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
};

// ✅ Test connection and initialize DB
pool.connect()
  .then(() => {
    console.log("✅ Connected to PostgreSQL");
    initializeDatabase();
  })
  .catch(err => console.error("❌ Database connection error:", err));

// ➕ Add new student
app.post("/api/students", async (req, res) => {
  try {
    const { name, rollNo } = req.body;
    if (!name || !rollNo) {
      return res.status(400).json({ message: "Name and Roll No are required" });
    }

    const result = await pool.query(
      "INSERT INTO students (name, rollno) VALUES ($1, $2) RETURNING *",
      [name, rollNo]
    );

    res.status(201).json({
      message: "Student added successfully",
      student: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Insert error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// 📄 Get all students
app.get("/api/students", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM students ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Fetch error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// 🏠 Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Student Management API");
});

// 🚀 Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
x`x`