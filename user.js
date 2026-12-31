require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");
const userRouter = require("./routes/user.route");

const PORT = process.env.PORT ?? 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/user", userRouter);
app.get("/", (req, res) => {
  res.render(path.join(__dirname, "public", "index.htmll"));
});

// app.listen(PORT, () => {
//   console.log(`http://localhost:${PORT}`);
// });

module.exports = app;
