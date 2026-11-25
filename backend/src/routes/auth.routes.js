//se import Express
import express from "express";

//se crea una instancia de Router
const router = express.Router();

//se definen las rutas en el router:

//POST /auth/login recibe las credenciales de usuario en el cuerpo (body) de la petición y devuelve el Bearer token
// si son válidas o un error de autenticación en caso contrario.

router.post("/login", (req, res) => {
  res.status(201).json(req.body)
});

export default router;
