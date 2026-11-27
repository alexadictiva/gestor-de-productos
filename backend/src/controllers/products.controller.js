import {
  getAllProductsService,
  getProductByFilterService,
  getProductByNameService,
  getProductByCategoryService,
  createNewProductService,
  updateProductService,
  deleteProductService,
} from "./../services/products.services.js";

export const getAllProductsController = async (req, res) => {
  const nombre = req.query.nombre;

  if (nombre == undefined) {
    const productos = await getAllProductsService();
    return res.status(200).json(productos);
  }

  const resultados = await getProductByNameService(nombre);

  console.log(resultados);

  if (resultados.length == 0) {
    return res.status(404).json({
      message: "No se encontraron productos con ese nombre",
    });
  }

  return res.status(200).json(resultados);
};

export const getProductByCategoryController = async (req, res) => {
  const productCategory = req.params.categoria;
  const product = await getProductByCategoryService(productCategory);

  console.log(productCategory);

  if (product.length) {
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

export const getProductByFilterController = async (req, res) => {
  const productId = req.params.id;
  const product = await getProductByFilterService(productId);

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

export const createNewProductController = async (req, res) => {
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
  const nuevo_producto = await createNewProductService(
    nombre,
    categoria,
    precio,
    stock,
    descripcion,
  );
  return res
    .status(201)
    .json({ message: "Nuevo producto creado con éxito", nuevo_producto });
};

export const updateProductController = async (req, res) => {
  const id = req.params.id;
  const { nombre, categoria, precio, stock, descripcion } = req.body;

  const producto = await updateProductService(
    id,
    nombre,
    categoria,
    precio,
    stock,
    descripcion,
  );

  return res
    .status(200)
    .json({
      message: `Producto actualizado con éxito.`,
      producto,
    });
};

export const deleteProductController = async (req, res) => {
  const productId = req.params.id;
  const producto = await deleteProductService(productId);

  if (productId) {
    res
      .status(200)
      .json({
        message: `Producto eliminado de la base de datos.`
      });
  }
};
