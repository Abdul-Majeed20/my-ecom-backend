import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";

export const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1]; // Bearer <token>
  if (!token) return res.status(403).send("❌ No token provided");

  jwt.verify(token, "MY_SECRET_KEY", (err, decoded) => {
    if (err) return res.status(401).send("❌ Invalid token");
    req.user = { id: new ObjectId(decoded.id), email: decoded.email };
    next();
  });
};
