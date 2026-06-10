import express from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getCategoryBySlug,
  updateCategory,
} from "../controllers/category.controller.js";

const CategoryRouter = express.Router();

// Routes
CategoryRouter.post("/create", createCategory);
CategoryRouter.get("/", getAllCategories);
CategoryRouter.get("/slug/:slug", getCategoryBySlug);
CategoryRouter.put("/:id", updateCategory);
CategoryRouter.delete("/:id", deleteCategory);

export default CategoryRouter;
