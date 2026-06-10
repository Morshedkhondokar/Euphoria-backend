import express from "express";
import {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  getProductsByCategorySlug,
} from "../controllers/product.controller.js";

const ProductRouter = express.Router();

// Create product
ProductRouter.post("/create", createProduct);

// Get all products
ProductRouter.get("/", getAllProducts);

// Search products by keyword (query param)
ProductRouter.get("/search", searchProducts);

// Get products by category slug
ProductRouter.get("/category/:slug", getProductsByCategorySlug);

// Get single product by ID
ProductRouter.get("/:id", getSingleProduct);

// Update product
ProductRouter.put("/:id", updateProduct);

// Delete product
ProductRouter.delete("/:id", deleteProduct);

export default ProductRouter;
