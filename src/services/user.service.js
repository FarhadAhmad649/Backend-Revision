import bcrypt from "bcryptjs";
import User from "../modles/user.js";
import AppError from "../utils/AppError.js";
import Product from "../modles/product.js";
import Products from "../modles/product.js";

export const getProfileService = async (userId, data) => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new AppError("Not found", 404);
  }

  return user;
};

export const updateProfileService = async (userId) => {
  const allowedUpdates = ["name", "email"];
  const filteredData = {};

  Object.keys(data).forEach((key) => {
    if (allowedUpdates.includes(key)) {
      filteredData[key] = data[key];
    }
  });
  const updatedUser = await User.findByIdAndUpdate(userId, filteredData, {
    new: true,
  }).select("-password");

  if (!updatedUser) {
    throw new AppError("User not found", 404);
  }

  return updatedUser;
};

export const updatePasswordService = async (
  userId,
  oldPassword,
  newPassword,
) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const comparePass = await bcrypt.compare(oldPassword, user.password);

  if (!comparePass) {
    throw new AppError("Invalid Password", 401);
  }

  if (newPassword.length < 8) {
    throw new AppError("Password should at least 8 characters", 403);
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  user.password = hashedPassword;

  return user.save();
};

export const createProductService = async (data, userId) => {

  // const {name, description, price, stock, category, brand, images, createdBy, createdAt, updatedAt} = data

  const createdProduct = await Products.create({
    ...data, createdBy: userId
  })

  return createdProduct;
}

export const getAllProductsService = async () => {

  const products = await Products.find()

  return products;
}

export const getSingleProductService = async (productId) => {

  const product = await Products.findById(productId);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return product;
};

export const deleteProductService = async (productId) => {

  const product = await Products.findByIdAndDelete(productId)

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return product;
};
