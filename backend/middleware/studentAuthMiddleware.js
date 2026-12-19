const jwt = require("jsonwebtoken");

const studentAuthMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. Student token required."
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (decoded.role !== "student") {
      return res.status(403).json({
        message: "Access denied. Students only."
      });
    }

    req.student = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired student token."
    });
  }
};

module.exports = studentAuthMiddleware;