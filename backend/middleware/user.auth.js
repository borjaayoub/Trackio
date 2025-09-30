import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    const bearerToken = auth?.startsWith('Bearer ') ? auth.split(' ')[1] : null;
    const token = bearerToken || req.cookies?.token;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized, no token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized , invalid token", error: error.message });
  }
};
