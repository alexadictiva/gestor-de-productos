import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";

const __dirname = import.meta.dirname;

const dataPath = path.join(__dirname, "./../data/products.json");

// Método para obtener todos los productos
export function getAllProductsModel() {
  const data = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(data);
}

// Método para filtrar productos por id
export function getProductByFilterModel(productId) {
  const data = fs.readFileSync(dataPath, "utf-8");
  const coincidencia = data.filter((product) => {
    return product.id == productId;
  });

  return coincidencia;
}

//Método para crear un nuevo producto y alterar el archivo .json
export function createNewProductModel(
  nombre,
  categoria,
  precio,
  stock,
  descripcion,
) {
  const todosLosProductos = getAllProductsModel();
  todosLosProductos.push({
    id: randomUUID(),
    nombre,
    categoria,
    precio,
    stock,
    descripcion,
  });

  fs.writeFileSync(dataPath, JSON.stringify(getAllProductsModel, null, 2));
}

//Método para eliminar un producto de la data
export function deleteProductModel(productId) {
  const data = fs.readFileSync(dataPath, "utf-8");
  const productosRestantes = data.filter((product) => {
    return product.id != productId;
  });

  return productosRestantes;
}
