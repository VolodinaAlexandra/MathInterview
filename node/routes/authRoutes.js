import express from "express";
import {
  register,
  login,
  sendResetPasswordEmail,
  resetPassword,
} from "../controllers/authController.js";

export const authRouter = express.Router();
authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/forgot-password", sendResetPasswordEmail);
authRouter.post("/reset-password", resetPassword);
