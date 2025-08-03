import bodyParser from "body-parser";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import router from "./routes/subscriptions.route";

const PORT = process.env.PORT || 8000;
const MONGODB_URL = process.env.MONGODB_URL as string;

dotenv.config();
const app = express();

app.use(bodyParser.json());
app.use(cors());

mongoose
  .connect(MONGODB_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use("/api/subscriptions", router);
