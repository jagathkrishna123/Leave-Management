import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Database Connection
import connectDB from "./config/db.js";

// Route Files
import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import leaveRoutes from "./routes/leaveRoutes.js";

// Configure dotenv
dotenv.config()

// Create Express App
const app = express()

// Port
const PORT = process.env.PORT || 4000

// Middleware

// Allows your React frontend to access backend.
app.use(cors())

// Accept JSON data
app.use(express.json())

// Test Route
app.get("/", (req, res) => {res.send("Server is running")})

/*
====================================
ROUTES
====================================
*/

// Authentication Routes
app.use("/api/auth",authRoutes)

// Employee Routes
app.use("/api/employees",employeeRoutes)

// Leave Routes
app.use("/api/leaves",leaveRoutes)

// Connect MongoDB
connectDB()

// Start Server
app.listen(PORT, () => {console.log(`Server running on port ${PORT}`)})