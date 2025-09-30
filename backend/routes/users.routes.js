import express from "express";
import { loginUser, registerUser, logoutUser, getUser } from "../controllers/user.controller.js";
import { authenticate } from "../middleware/user.auth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", authenticate, getUser);
router.post("/logout", logoutUser);

export default router;