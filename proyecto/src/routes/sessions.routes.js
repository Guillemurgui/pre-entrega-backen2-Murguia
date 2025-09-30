import { Router } from "express";
import UserModel from "../models/User.js";
import { createHash, isValidPassword } from "../utils.js";
import { generateToken } from "../utils/jwt.js";
import passport from "passport";

const router = Router();

// 📝 Registro de usuario
router.post("/register", async (req, res) => {
  const { first_name, last_name, email, age, password } = req.body;

  try {
    // Verificar si ya existe el usuario
    const existUser = await UserModel.findOne({ email });
    if (existUser) return res.status(400).send({ error: "El usuario ya existe" });

    // Encriptar contraseña
    const hashedPassword = createHash(password);

    // Crear usuario nuevo
    const newUser = await UserModel.create({
      first_name,
      last_name,
      email,
      age,
      password: hashedPassword,
    });

    res.send({ status: "success", payload: newUser });
  } catch (error) {
    res.status(500).send({ error: "Error en registro", details: error.message });
  }
});

// 🔑 Login de usuario
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Buscar usuario
    const user = await UserModel.findOne({ email });
    if (!user) return res.status(404).send({ error: "Usuario no encontrado" });

    // Validar contraseña
    if (!isValidPassword(user, password))
      return res.status(401).send({ error: "Contraseña incorrecta" });

    // Generar token JWT
    const token = generateToken(user);

    res.send({ status: "success", token });
  } catch (error) {
    res.status(500).send({ error: "Error en login", details: error.message });
  }
});

// 👤 Ver usuario actual con JWT
router.get("/current",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    res.send({ status: "success", user: req.user });
  }
);

export default router;
