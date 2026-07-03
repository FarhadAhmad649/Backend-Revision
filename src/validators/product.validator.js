import { body } from "express-validator";

export const productValidator = [
    body('name').notEmpty().trim().withMessage("Poduct name required"),
    body('description').notEmpty().trim().withMessage("Description is required"),
    body('price').notEmpty().withMessage("Price should not be empty"),
    body('stock').notEmpty().withMessage("Stock should be available"),
    body('category').notEmpty().withMessage("Choose a category"),
    body('brand').notEmpty().trim().withMessage("Choose a brand"),
]