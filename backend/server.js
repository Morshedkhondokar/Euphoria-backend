import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import AuthRouter from "./routes/auth.routes.js";
import ProductRouter from "./routes/product.routes.js";
import CategoryRouter from "./routes/category.routes.js";


dotenv.config();

const PORT = process.env.PORT || 8000;

const app = express();
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api', AuthRouter);
app.use('/api/product', ProductRouter)
app.use('/api/categories', CategoryRouter)


// connect to database and start server
const start = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

};
start();
