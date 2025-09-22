const express = require("express");

const app = express();

// app.use("/user", (req, res) => {
//   res.send("HAHAHAHAHAHHAAHAHAHA");
// });

// This will ony handle GET call to /user
app.get("/user/:userId/:name/:password", (req, res) => {
  console.log(req.params);
  res.send({ firstName: "Pratik", lastName: "Agale" });
});

app.post("/user", (req, res) => {
  console.log("Save Data to the database");
  res.send("Data Successfully saved to the database!");
});

app.delete("/user", (req, res) => {
  res.send("Deleted Successfully");
});

// this will match all the HTTP method API calls to /test
app.use("/home/2", (req, res) => {
  res.send("Hello From the Server Home No. 2.");
});

app.use("/home", (req, res) => {
  res.send("Hello From the Server Home");
});

app.use("/test", (req, res) => {
  res.send("Hello From the Server");
});

// app.use("/", (req, res) => {
//   res.send("Hello From the Dashboard India ");
// });

app.listen(7777, () => {
  console.log("Server is Successfully Listening on port 7777");
});
