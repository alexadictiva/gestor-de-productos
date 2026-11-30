//se import Express
import express from "express";
import { authentication } from "./../middleware/authentication.js";

import {
  getAllProductsController,
  getProductByFilterController,
  getProductByCategoryController,
  createNewProductController,
  updateProductController,
  deleteProductController,
} from "./../controllers/products.controller.js";

//se crea una instancia de Router
const router = express.Router();

//se definen las rutas en el router:

//GET /api/products devuelve todos los productos.
router.get("/", getAllProductsController);

//GET /api/products/:id devuelve el producto con el ID indicado.
router.get("/:id", getProductByFilterController);

//GET /api/products/:id devuelve los productos por categoria
router.get("/categoria/:categoria", getProductByCategoryController)


// POST /api/products/create recibe en el cuerpo (body) de la petición la información sobre el nuevo
// producto para ser guardado en el servicio de datos en la nube.
router.post("/create", authentication, createNewProductController);

router.patch("/update/:id", authentication, updateProductController)

// DELETE /api/products/:id elimina el producto con el ID indicado.
router.delete("/:id", authentication, deleteProductController);

export default router;
