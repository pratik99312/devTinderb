const express = require("express");

const app = express();

app.use(
  "/user",
  (req, res, next) => {
    //Route Handler
    console.log("1st route handler");
    next();
    // res.send("Route handler 1");
  },
  (req, res, next) => {
    console.log("2st route handler");
    // res.send("Route handler 2");
    next();
  },
  (req, res, next) => {
    //Route Handler
    console.log("3rd route handler");
    next();
    // res.send("Route handler 1");
  },
  (req, res) => {
    console.log("4th route handler");
    res.send("Route handler 4");
  }
);

app.listen(7777, () => {
  console.log("Server is Successfully Listening on port 7777");
});
