// src/controllers/auth.controller.js
import { loginService } from "../services/auth.service.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Debes enviar email y password" });
    }

    const token = await loginService(email, password);

    if (!token) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    res.status(200).json({ token });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al iniciar sesión", error: error.message });
  }
};
