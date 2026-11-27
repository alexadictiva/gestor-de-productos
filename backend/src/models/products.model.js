import { randomUUID } from "crypto";

import { db } from "../data/data.js";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
const productsCollection = collection(db, "products");

// Método para obtener todos los productos
export async function getAllProductsModel() {
  try {
    const querySnapshot = await getDocs(productsCollection); //traeme una captura de los documentos de la coleccion de mi base de datos llamada "products"
    return querySnapshot.docs.map((doc) => {
      return { id: doc.id, ...doc.data() };
    });
  } catch (error) {
    console.error(`Error obteniendo la coleccion de PRODUCTS`, error);
    throw error;
  }
}

// Método para filtrar productos por id
export async function getProductByFilterModel(productId) {
  const docRef = doc(db, "products", productId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  } else {
    return null;
  }
}

// Método para filtrar productos por nombre
export async function getProductByNameModel(productName) {
  const productos = await getAllProductsModel();
  const busqueda = productName.trim().toLowerCase();

  return productos.filter((product) => {
    return product.nombre.toLowerCase().includes(busqueda);
  });
}

// Método para filtrar productos por categoria
export async function getProductByCategoryModel(productCategory) {
  const productos = await getAllProductsModel();
  const busqueda = productCategory.trim().toLowerCase();

  return productos.filter((product) => {
    return product.categoria.toLowerCase().includes(busqueda);
  });
}

//Método para crear un nuevo producto y alterar el archivo .json
export async function createNewProductModel(
  nombre,
  categoria,
  precio,
  stock,
  descripcion,
) {
  const new_product = { nombre, categoria, precio, stock, descripcion };
  const docRef = await addDoc(productsCollection, new_product);

  return {
    id: docRef.id,
    ...new_product,
  };
}

export async function updateProductModel(
  productId,
  nombre,
  categoria,
  precio,
  stock,
  descripcion,
) {

  const productos = await getAllProductsModel();  

  
  const productoRef = doc(productsCollection, productId);
  const cambios = {};
  
  if (nombre !== undefined) cambios.nombre = nombre;
  if (categoria !== undefined) cambios.categoria = categoria;
  if (precio !== undefined) cambios.precio = precio;
  if (stock !== undefined) cambios.stock = stock;
  if (descripcion !== undefined) cambios.descripcion = descripcion;
  
  await updateDoc(productoRef, cambios);
  
  const producto = productos.filter((product) => {
    return product.id == productId
  });

  return producto  
}

//Método para eliminar un producto de la data
export async function deleteProductModel(productId) {
  return await deleteDoc(doc(productsCollection, productId));
}
