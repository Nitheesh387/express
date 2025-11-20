const express = require("express");
const app = express();

// to handle JSON data
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Express!");
});

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});