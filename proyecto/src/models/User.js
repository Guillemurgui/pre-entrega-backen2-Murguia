import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },   // Nombre
  last_name: { type: String, required: true },    // Apellido
  email: { type: String, required: true, unique: true }, // Email único
  age: { type: Number, required: true },
  password: { type: String, required: true },     // Contraseña encriptada
  cart: { type: mongoose.Schema.Types.ObjectId, ref: "Carts" }, // Relación con carrito
  role: { type: String, default: "user" }         // Por defecto todos son "user"
});

const UserModel = mongoose.model("Users", userSchema);

export default UserModel;
