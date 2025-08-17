const jwt = require("jsonwebtoken");

exports.verifySuperAdmin = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.superAdminId) {
      return res.status(403).json({ message: "Not a SuperAdmin token" });
    }
    req.superAdminId = decoded.superAdminId;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
