import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/authRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// test route
app.get("/", (req, res) => {
  res.send("API is working");
});

app.use("/api/auth", authRouter);

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
