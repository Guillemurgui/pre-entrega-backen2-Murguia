import express from "express";
import mongoose from "mongoose";
import sessionRoutes from "./routes/sessions.routes.js";
import passport from "passport";
import "./config/passport.config.js"; // estrategias de passport
import initializePassport from "./config/passport.config.js";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/api/sessions", sessionRoutes);

// Conexión a MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => {
    console.log("✅ Conectado a MongoDB");
    app.listen(8080, () => console.log("🚀 Server en puerto 8080"));
  })
  .catch((error) => console.log("❌ Error al conectar MongoDB:", error));

// Inicializar passport
initializePassport();
app.use(passport.initialize());
