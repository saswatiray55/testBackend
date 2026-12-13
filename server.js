
const express = require("express");

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("My Node.js backend is running!");
});

// Hello API
app.get("/hello", (req, res) => {
    res.json({
        message: "Hello! My Node.js backend is running."
    });
});

// User API
app.get("/user", (req, res) => {
    res.json({
        id: 1,
        name: "Saswati",
        role: "Software Engineer"
    });
});

// Port configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

// POST API - Receive user data
app.post("/api/user", (req, res) => {
    const { name, email, age } = req.body;

    res.status(201).json({
        message: "User data received successfully!",
        user: {
            name: name,
            email: email,
            age: age
        }
    });
});