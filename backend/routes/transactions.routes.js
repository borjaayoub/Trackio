import express from "express";
import { addTransaction, getTransactions } from "../controllers/transaction.controller.js";
import { authenticate } from "../middleware/user.auth.js";

const router = express.Router();

// Mounted in server/index.js as '/api/transactions' so use root here
router.get("/", authenticate, getTransactions);
router.post("/", authenticate, addTransaction);

export default router;