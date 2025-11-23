const express = require("express");
const router = express.Router();

// Dummy login user
const user = {
  username: "admin",
  password: "1234"
};

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    return res.json({ message: "Login Successful!" });
  }

  res.status(400).json({ message: "Invalid Username or Password" });
});

module.exports = router;
