import {
  getProfile,
  updateProfile,
  updatePassword,
  createProduct,
  getAllProducts,
  getSingleProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/user.controller.js";

import express from "express";
import authUser from "../middlewares/authenticate.middleware.js";
import { changePasswordValidation } from "../validators/auth.validator.js";
import validate from "../middlewares/validate.middleware.js";
import { productValidator } from "../validators/product.validator.js";
import authorizeUser from '../middlewares/authorize.middleware.js'

const router = express.Router();

router.get("/profile", authUser, getProfile);

router.patch("/update-profile", authUser, updateProfile);

router.patch("/update-password", changePasswordValidation, validate, authUser, updatePassword);

router.post("/create-product", authUser, authorizeUser('admin', 'manager'), productValidator, validate, createProduct)

router.get("/products", getAllProducts)

router.get("/product/:id", getSingleProducts)

router.patch("/update-product/:id",authUser, authorizeUser('admin', 'manager'), validate, updateProduct)

router.delete("/products/:id",authUser, authorizeUser('admin', 'manager'), validate, deleteProduct)

export default router;
