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
  const products = getAllProductsModel();

  return products.find((product) => {
    return String(product.id) == productId;
  });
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

  //el nuevo producto lo guardo en una variable para poder devolverlo en la respuesta si se creó bien
  const nuevoProducto = {
    id: randomUUID(),
    nombre,
    categoria,
    precio,
    stock,
    descripcion,
  };

  todosLosProductos.push(nuevoProducto);
  fs.writeFileSync(dataPath, JSON.stringify(todosLosProductos, null, 2));

  return nuevoProducto;
}

//Método para eliminar un producto de la data
export function deleteProductModel(productId) {
  const data = fs.readFileSync(dataPath, "utf-8");
  const productosRestantes = data.filter((product) => {
    return product.id != productId;
  });

  return productosRestantes;
}
