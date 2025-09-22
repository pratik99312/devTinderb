const express = require("express");

const app = express();

app.use("/", (req, res) => {
  res.send("Hello From the Dashboard India ");
});

app.use("/home", (req, res) => {
  res.send("Hello From the Server Home");
});

app.use("/test", (req, res) => {
  res.send("Hello From the Server");
});

app.listen(7777, () => {
  console.log("Server is Successfully Listening on port 7777");
});
