import jwt from "jsonwebtoken";

const JWT_SECRET = "secretCoder"; // ⚠️ más adelante mover a .env

// 🎫 Generar token con los datos del usuario
export const generateToken = (user) => {
  return jwt.sign({ user }, JWT_SECRET, { expiresIn: "1h" }); 
  // expira en 1 hora
};
