const express = require("express");

const app = express();

app.get("/getUserData", (req, res) => {
  try {
   
    // Logic of DB call and get user Data
    throw new Error("segh;JNG");
    res.send("User Data Sent")
  } catch (error) {
    res.status(500).send("Some Error contact support team");
  }
});

app.use("/", (err, req, res, next) => {
  if (err) {
    // log your errors
    res.status(500).send("Some Error contact team");
  }
});

app.listen(7777, () => {
  console.log("Server is Successfully Listening on port 7777");
});
