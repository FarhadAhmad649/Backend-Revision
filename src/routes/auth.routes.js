import express from "express";
import { registerUser, loginUser, logoutUser, refreshToken } from "../controllers/auth.controller.js";
import { loginValidation, registerValidation } from "../validators/auth.validator.js";
import validate from "../middlewares/validate.middleware.js";


const router = express.Router();

router.post("/register", registerValidation, validate, registerUser);

router.post("/login", loginValidation, validate, loginUser);

// placeholder for refresh token route (implement refresh logic in controller when ready)
router.post("/refresh-token", refreshToken);

router.post("/logout", logoutUser);

export default router;
