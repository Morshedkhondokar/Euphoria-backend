import express from "express";
import { login, loginWithGoogle, logout, register } from "../controllers/auth.controller.js";

const AuthRouter = express.Router();


AuthRouter.post("/register", register);
AuthRouter.post("/login", login);
AuthRouter.post("/logout", logout)
AuthRouter.post('/google', loginWithGoogle)



export default AuthRouter;

