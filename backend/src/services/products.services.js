import * as productsModel from "./../models/products.model.js";

export const getAllProductsService = () => {
  return productsModel.getAllProductsModel();
};

export const getProductByFilterService = (id) => {
  return productsModel.getProductByFilterModel(id);
};

export const createNewProductService = (
  nombre,
  categoria,
  precio,
  stock,
  descripcion,
) => {
  return productsModel.createNewProductModel(
    nombre,
    categoria,
    precio,
    stock,
    descripcion,
  );
};

export const deleteProductService = (id) => {
  return productsModel.deleteProductModel(id);
};
