const express = require("express");

const app = express();

const { adminAuth, userAuth } = require("./middlewares/auth");

// handle Auth Middleware for only GET requests GET, POST, ...requests
app.use("/admin", adminAuth);

app.get("/user/login", (req, res) => {
  res.send("User Logged in Successfully");
});

app.get("/user/data", userAuth, (req, res) => {
  res.send("User Data Sent");
});

app.get("/admin/getAllData", (req, res) => {
  // Logic of Checking if the request is authorised
  res.send("All Data Sent");
});

app.get("/admin/deleteUser", (req, res) => {
  res.send("Deleted a user");
});

app.listen(7777, () => {
  console.log("Server is Successfully Listening on port 7777");
});
