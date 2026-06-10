import Category from "../models/Category.model.js";

// ========== PUBLIC ROUTES ==========
// GET /api/categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/categories/:slug
const getCategoryBySlug = async (req, res) => {
  try {
    const slug = req.params.slug;
    const category = await Category.findOne({ slug });
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========== ADMIN ROUTES ==========

// POST /api/categories - Admin create
const createCategory = async (req, res) => {
  try {
    const { name, slug } = req.body;
    if (!name || !slug) {
      return res.status(400).json({ message: "Name and slug required" });
    }
    const exists = await Category.findOne({ slug });
    if (exists) {
      return res.status(409).json({ message: "Slug already exists" });
    }
    const category = await Category.create({ name, slug });
    res.status(201).json({
      success: true,
      data: category,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/categories/:id - Admin update
const updateCategory = async (req, res) => {
  try {
    const { name, slug } = req.body;
    if (slug) {
      const exists = await Category.findOne({
        slug,
        _id: { $ne: req.params.id },
      });
      if (exists) {
        return res.status(409).json({ message: "Slug in use" });
      }
    }
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, slug },
      { new: true },
    );
    if (!category) {
      return res.status(404).json({ message: "Not found" });
    }
    res.status(200).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/categories/:id - Admin delete
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Not found" });
    }
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export {
  getAllCategories, // Public - Must
  getCategoryBySlug, // Public - Must
  createCategory, // Admin
  updateCategory, // Admin
  deleteCategory, // Admin
};
