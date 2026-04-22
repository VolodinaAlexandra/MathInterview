import express from "express";
import {
  ChangePassword,
  sendVerification,
  confirmEmail,
} from "../controllers/accountController.js";
import { authenticateToken } from "../middleware/authenticate.js";

export const accountRouter = express.Router();
accountRouter.post("/change-password", authenticateToken, ChangePassword);
accountRouter.get("/send-verification", authenticateToken, sendVerification);
accountRouter.get("/confirm-email", authenticateToken, confirmEmail);
