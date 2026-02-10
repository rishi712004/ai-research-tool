import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import uploadRoute from "./routes/upload.js";

dotenv.config();

const app = express();
app.use(cors({
  origin: "*",
  methods: ["GET","POST"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

app.use("/api/upload", uploadRoute);

app.get("/", (req, res) => res.send("AI Research Tool Running"));

app.listen(process.env.PORT, () =>
  console.log("Server running on", process.env.PORT)
);
