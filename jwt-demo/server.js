const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// dummy user (for demo)
const DUMMY_USER = {
  email: "jaswanth@gmail.com",
  password: "Admin@123",
  name: "Jaswanth",
};

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required" });
  }

  if (email !== DUMMY_USER.email || password !== DUMMY_USER.password) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const payload = { email: DUMMY_USER.email, name: DUMMY_USER.name };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({
    message: "Login successful",
    token,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
