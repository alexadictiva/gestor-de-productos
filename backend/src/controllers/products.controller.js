import {
  getAllProductsService,
  getProductByFilterService,
  getProductByNameService,
  getProductByCategoryService,
  createNewProductService,
  updateProductService,
  deleteProductService,
} from "./../services/products.services.js";

export const getAllProductsController = (req, res) => {
  const nombre = req.query.nombre;

  if (nombre == undefined) {
    return res.status(200).json(getAllProductsService());
  }

  const resultados = getProductByNameService(nombre);

  if (resultados.length == 0) {
    return res.status(404).json({
      message: "No se encontraron productos con ese nombre",
    });
  }

  return res.status(200).json(resultados);
};

export const getProductByCategoryController = (req, res) => {
  const productCategory = req.params.categoria;
  const product = getProductByCategoryService(productCategory);

  //console.log("product", product);

  if (product) {
    //si el servicio a traves del find encuentra un elemento devuelve el objeto del producto
    res.status(200).json(product);
  } else {
    //si el servicio a traves del find NO encuentra un elemento devuelve undefined
    res.status(404).json({
      error: "404 error",
      message: "Categoria de producto no encontrado",
    });
  }
};

export const getProductByFilterController = (req, res) => {
  const productId = req.params.id;
  const product = getProductByFilterService(productId);

  if (product) {
    //si el servicio a traves del find encuentra un elemento devuelve el objeto del producto
    res.status(200).json(product);
  } else {
    //si el servicio a traves del find NO encuentra un elemento devuelve undefined
    res.status(404).json({
      error: "404 error",
      message: "ID Producto no encontrado",
    });
  }
};

export const createNewProductController = (req, res) => {
  //capturo la informacion q viene en el body y la desestructuro
  const { nombre, categoria, precio, stock, descripcion } = req.body;

  //trato la data para ver si está bien y sanitizarla
  if (nombre.trim() == "") {
    return res.status(400).json({
      error: "400",
      message: "El nombre del producto no puede estar vacio.",
    });
  }

  if (categoria.trim() == "") {
    return res.status(400).json({
      error: "400",
      message: "La categoría no puede estar vacia.",
    });
  }

  if (descripcion.trim() == "") {
    return res.status(400).json({
      error: "400",
      message: "La descripción del producto es obligatoria.",
    });
  }

  if (precio <= 0) {
    return res.status(400).json({
      error: "400",
      message: "El precio no puede ser 0 ni menor a 0.",
    });
  }

  if (stock < 0) {
    return res.status(400).json({
      error: "400",
      message: "El stock no puede ser menor a 0.",
    });
  }

  //si todo está bien, devuelvo la respuesta exitosa
  return res
    .status(201)
    .json(
      createNewProductService(nombre, categoria, precio, stock, descripcion),
    );
};

export const updateProductController = (req, res) => {
  const id = req.params.id;
  const { nombre, categoria, precio, stock, descripcion } = req.body;
  return res
    .status(201)
    .json(
      updateProductService(id, nombre, categoria, precio, stock, descripcion),
    );
};

export const deleteProductController = (req, res) => {
  const productId = req.params.id;

  if (productId) {
    res.status(200).json(deleteProductService(productId));
  }
};
