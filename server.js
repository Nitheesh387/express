const express = require("express");
const app = express();
const loginRoute = require("./routes/login");

app.use(express.json());
app.use(express.static("public"));

app.use("/api", loginRoute);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
