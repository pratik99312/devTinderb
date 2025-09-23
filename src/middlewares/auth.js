const adminAuth = (req, res, next) => {
  console.log("Admin Auth is getting CHecked!!");
  const token = "xyz";
  const isAdminAuthoirized = token === "xyz";
  if (!isAdminAuthoirized) {
    res.status(401).send("Unauthorized Request");
  } else {
    next();
  }
};

const userAuth = (req, res, next) => {
  console.log("USer auth is getting checked!!");
  const token = "xysdz";
  const isAdminAuthoirized = token === "xyz";
  if (!isAdminAuthoirized) {
    res.status(401).send("Unauthorized request");
  } else {
    next();
  }
};

module.exports = {
  adminAuth,
  userAuth,
};
