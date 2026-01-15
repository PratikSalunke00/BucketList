import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send({
        message: "Welcome to the Bucketlist API!",
    });
});

app.get("/health", (req, res) => {
    res.send({
        status: "OK",
        message: "Server is healthy",
    });
});

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

const PORT = process.env.PORT ;

app.listen(PORT, () => {
    console.log(`Server is running on PORT:${PORT}`);
    connectDB();
});