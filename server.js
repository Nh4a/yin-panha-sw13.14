const express = require("express");
const app = express();
app.use(express.json());
const studentRouter = require("./routes/studentRoute");

const PORT = 3000;

//access root project
app.get("/", (req, res) => {
  res.send("NodeJS server is starting...");
});

app.set(express.static);

app.use("/student", studentRouter);

// Startup server nodeJS
app.listen(PORT, () => {
  console.log("Server is running on port \n" + "\thttp://localhost:" + PORT);
});

module.exports = app;

// require("dotenv").config();
// app.use(express.urlencoded({ extended: true }));

// app.use(express.static("public"));
