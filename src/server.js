require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// connect database
connectDB();

// ✅ Mount routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/reports", require("./routes/reports"));
app.use("/api/classify", require("./routes/classify"));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("MCP Backend (Sanjana) is running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
