import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db/connect-db.js";
import usersRoute from "./routes/users.routes.js";
import TransactionRoute from "./routes/transactions.routes.js";
import cookieParser from "cookie-parser";

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(
  cors({
    credentials: true,
    origin: process.env.FRONTEND_URL, 
  })
);
app.use(cookieParser());

// app.use("/", (req, res) => {
//   res.send("Hello from the Expense Tracker API");
// });

app.use("/api/users", usersRoute);
app.use("/api/transactions", TransactionRoute);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
