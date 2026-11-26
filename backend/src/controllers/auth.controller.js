import { validarUserService } from "./../services/auth.service.js";

export const validarUserController = (req, res) => {
  const { user, password } = req.body;
  const resultado = validarUserService(user, password);

  if (
    typeof user !== "string" ||
    user.trim() === "" ||
    typeof password !== "string" ||
    password.trim() === ""
  ) {
    return res.status(401).json({ error: 401, message: "Alguno de los campos es invalido." });
  }

  if (!resultado) {
    return res
      .status(400)
      .json({ error: "400", message: "Usuario y/o contraseña inválida" });
  } else {
    return res.status(200).json({ message: "Acceso permitido" });
  }
};
