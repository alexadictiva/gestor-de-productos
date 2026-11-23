//se import Express
import express from "express";

import {
  getAllProductsController,
  getProductByFilterController,
  createNewProductController,
  deleteProductController,
} from "./../controllers/products.controller.js";

//se crea una instancia de Router
const router = express.Router();

//se definen las rutas en el router:

//GET /api/products devuelve todos los productos.
router.get("/", getAllProductsController);

//GET /api/products/:id devuelve el producto con el ID indicado.
router.get("/:id", getProductByFilterController);

// POST /api/products/create recibe en el cuerpo (body) de la petición la información sobre el nuevo
// producto para ser guardado en el servicio de datos en la nube.
router.post("/", createNewProductController);

// DELETE /api/products/:id elimina el producto con el ID indicado.
router.delete("/:id", deleteProductController);

export default router;
