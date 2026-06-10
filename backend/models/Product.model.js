import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },

    description: { type: String, required: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number },

    images: [{ url: String, public_id: String }],

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      name: String,
    },
    variants: [
      {
        color: { type: String, required: true },
        colorHex: { type: String },
        size: { type: String, required: true },
        stock: { type: Number, required: true, default: 0 },
      },
    ],
    gender: [
      {
        type: String,
        enum: ["Men", "Women", "Kids"],
      },
    ],

    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },

    isFeatured: { type: Boolean, default: false },
    tags: [String],
  },
  { timestamps: true },
);

const Product = mongoose.model("Product", productSchema);

export default Product;
