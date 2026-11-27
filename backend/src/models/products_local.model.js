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

// Método para filtrar productos por nombre
export function getProductByNameModel(productName) {
  const products = getAllProductsModel();

  //normalizo lo que quiero buscar
  const busqueda = productName.trim().toLowerCase();

  return products.filter((product) => {
    //devuelveme los productos q coincidan con la busqueda, tambien normalizado
    return product.nombre.toLowerCase().includes(busqueda);
  });
}

// Método para filtrar productos por categoria
export function getProductByCategoryModel(productCategory) {
  const products = getAllProductsModel();

  //normalizo lo que quiero buscar
  const busqueda = productCategory.trim().toLowerCase();

  return products.filter((product) => {
    //devuelveme los productos q coincidan con la busqueda, tambien normalizado
    return product.categoria.toLowerCase().includes(busqueda);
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

export function updateProductModel(
  productId,
  nombre,
  categoria,
  precio,
  stock,
  descripcion,
) {
  const products = getAllProductsModel();

  const aCambiar = products.map((product) => {
    if (product.id == productId) {
      return {
        ...product,
        nombre: nombre == undefined ? product.nombre : nombre, //si no llega un valor entonces dejo el q estaba
        categoria: categoria == undefined ? product.categoria : categoria,
        precio: precio == undefined ? product.precio : precio,
        stock: stock == undefined ? product.stock : stock,
        descripcion:
          descripcion == undefined ? product.descripcion : descripcion,
      };
    }
    return product;
  });

  fs.writeFileSync(dataPath, JSON.stringify(aCambiar, null, 2));
  return aCambiar;
}

//Método para eliminar un producto de la data
export function deleteProductModel(productId) {
  //re uso la funcion q me da todos los productos
  const products = getAllProductsModel();

  //devuelvo todos los productos menos el q es igual al id q pasé por param
  const productsUpdated = products.filter((product) => {
    return String(product.id) != productId;
  });

  const productoEliminated = products.filter((product) => {
    return String(product.id) == productId;
  });

  fs.writeFileSync(dataPath, JSON.stringify(productsUpdated, null, 2));

  return productoEliminated;
}
