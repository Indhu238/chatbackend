import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
console.log("JWT_SECRET loaded value:", process.env.JWT_SECRET);

const JWT_SECRET = process.env.JWT_SECRET as string;

export const generateToken = (user: any) => {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from .env");
  }
  return jwt.sign({ user }, JWT_SECRET, { expiresIn: "15d" });
};
