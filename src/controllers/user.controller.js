import {
  updateProfileService,
  getProfileService,
  updatePasswordService,
  createProductService,
  deleteProductService,
} from "../services/user.service.js";

export const getProfile = async (req, res) => {
  const userId = req.user.userId;

  const user = await getProfileService(userId);

  return res.status(200).json({
    success: true,
    data: user,
  });
};

export const updateProfile = async (req, res) => {
  const userId = req.user.userId;
  const data = req.body;

  const user = await updateProfileService(userId, data);

  return res.status(200).json({
    success: true,
    data: user,
  });
};

export const updatePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const userId = req.user.userId;

  const user = await updatePasswordService(userId, oldPassword, newPassword);

  return res.status(200).json({
    success: true,
    message: "Password changed successfully",
  });
};

export const createProduct = async (req, res) => {
  const data = req.body;
  const userId = req.user.userId;

  const product = await createProductService(data, userId);

  return res.status(201).json({
    success: true,
    message: "Product created successfully",
    data: product,
  });
};

export const getAllProducts = async (req, res) => {
  const products = await getAllProductsService();

  return res.status(200).json({
    success: true,
    data: products,
  });
};

export const getSingleProducts = async (req, res) => {
  const productId = req.params.id;

  const product = await getSingleProductService(productId);

  return res.status(200).json({
    success: true,
    data: product,
  });
};

export const updateProduct = async (req, res) => {
  const productId = req.params.id;
  const updatedData = req.body;

  const product = await updateProductService(productId, updatedData);

  return res.status(200).json({
    success: true,
    message: "Product updated successfully",
    data: product,
  });
};

export const deleteProduct = async (req, res) => {
  const productId = req.params.id;

  const product = await deleteProductService(productId);

  return res.status(200).json({
    success: true,
    message: "Product deleted successfully",
    data: product,
  });
};