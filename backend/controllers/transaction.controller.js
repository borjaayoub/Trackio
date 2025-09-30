import { stat } from "fs";
import Transaction from "../models/transactions.js";

export const getTransactions = async (req, res) => {
  try {
    
    const limit = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 1;
    const search = req.query.search || null;
    const status = req.query.status || null;
    const startDate = req.query.startDate || null;
    const endDate = req.query.endDate || null;
    const query = { userId : req.user.id };

    if (search) {
      query.$or = [
        {text: {$regex: search, $options: "i"}},
        {category: {$regex: search, $options: "i"}}
      ];
    }
    if (status && (status === "income" || status === "expense")) { query.type = status; }
    if (startDate) { query.date = { ...query.date, $gte: new Date(startDate)} };
    if (endDate) { query.date = { ...query.date, $lte: new Date(endDate)}};

    const skip = (page - 1) * limit;
    const total = await Transaction.countDocuments(query);
    const transactions = await Transaction.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ date: -1 });

    res.status(200).json({
      transactions,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addTransaction = async (req, res) => {
  try {
    const { text, amount, type, category } = req.body;

    const transaction = await Transaction.create({
      userId: req.user.id,
      text,
      amount,
      type,
      category,
    });

    res
      .status(200)
      .json({ message: "Transaction added succefully", transaction });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
