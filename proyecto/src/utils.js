import bcrypt from "bcrypt";

//Encripta la contraseña antes de guardarla

export const createHash = (password) =>
  bcrypt.hashSync(password, bcrypt.genSaltSync(10));

//Verifica si la contraseña ingresada coincide con la guardada en DB

export const isValidPassword = (user, password) =>
  bcrypt.compareSync(password, user.password);
