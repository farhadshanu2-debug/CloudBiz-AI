
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to CloudBiz-AI Backend!",
    status: "Running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "CloudBiz-AI"
  });
});

app.listen(PORT, () => {
  console.log(`CloudBiz-AI server running on port ${PORT}`);
});
