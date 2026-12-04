import {
  getAllProducts as getAllProductsModel,
  getProductById as getProductByIdModel,
  createProduct as createProductModel,
  updateProduct as updateProductModel,
  deleteProduct as deleteProductModel,
} from "../models/product.model.js";

export const getAllProductsService = async () => {
  return await getAllProductsModel();
};

export const getProductByIdService = async (id) => {
  return await getProductByIdModel(id);
};

export const createProductService = async (data) => {
  const productData = {
    name: data.name?.trim(),
    category: data.category?.trim(),
    price: Number(data.price),
    stock: Number(data.stock),
  };

  return await createProductModel(productData);
};

export const updateProductService = async (id, data) => {
  const existing = await getProductByIdModel(id);
  if (!existing) return null;

  const updatedData = {};
  if (data.name !== undefined) updatedData.name = String(data.name).trim();
  if (data.category !== undefined)
    updatedData.category = String(data.category).trim();
  if (data.price !== undefined) updatedData.price = Number(data.price);
  if (data.stock !== undefined) updatedData.stock = Number(data.stock);

  return await updateProductModel(id, updatedData);
};

export const deleteProductService = async (id) => {
  return await deleteProductModel(id);
};
