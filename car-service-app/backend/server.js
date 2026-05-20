import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import DB_connection from "./config/db.js";
import serviceRoutes from "./routes/serviceRoutes.js";
dotenv.config();

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

DB_connection();

app.use("/api/services", serviceRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});