// src/services/auth.service.js
import jwt from "jsonwebtoken";

export const loginService = async (email, password) => {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (
    !email ||
    !password ||
    email !== adminEmail ||
    password !== adminPassword
  ) {
    return null;
  }

  const token = jwt.sign(
    { email: adminEmail, role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" },
  );

  return token;
};
