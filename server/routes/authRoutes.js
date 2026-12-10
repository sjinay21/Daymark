import express from "express";
import * as authController from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import loginLimiter from "../middleware/loginLimiter.js";
import {
  validateRegister,
  validateLogin,
  validateUpdateProfile,
  validateUpdatePassword,
} from "../middleware/validateAuth.js";

const router = express.Router();

router.post("/register", validateRegister, authController.register);
router.post("/login", loginLimiter, validateLogin, authController.login);
router.post("/logout", authController.logout);
router.get("/me", authMiddleware, authController.getCurrentUser);
router.put("/profile", authMiddleware, validateUpdateProfile, authController.updateProfile);
router.put("/password", authMiddleware, validateUpdatePassword, authController.updatePassword);

export default router;
