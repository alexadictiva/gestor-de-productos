import * as productsModel from "./../models/products.model.js";

export const getAllProductsService = async () => {
  return await productsModel.getAllProductsModel();
};

export const getProductByFilterService = async(id) => {
  return await productsModel.getProductByFilterModel(id);
};

export const getProductByNameService = async(nombre) => {
  return await productsModel.getProductByNameModel(nombre);
};

export const getProductByCategoryService = async(categoria) => {
  console.log(productsModel.getProductByCategoryModel(categoria));
  return await productsModel.getProductByCategoryModel(categoria);
};

export const createNewProductService = async (
  nombre,
  categoria,
  precio,
  stock,
  descripcion,
) => {
  return await productsModel.createNewProductModel(
    nombre,
    categoria,
    precio,
    stock,
    descripcion,
  );
};

export const updateProductService = async (
  id,
  nombre,
  categoria,
  precio,
  stock,
  descripcion,
) => {
  return await productsModel.updateProductModel(
    id,
    nombre,
    categoria,
    precio,
    stock,
    descripcion,
  );
};

export const deleteProductService = async (id) => {
  return await productsModel.deleteProductModel(id);
};
