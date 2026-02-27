require("dotenv").config();   // must be first line

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/connection");

const app = express();

// Connect Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/expenses", require("./routes/expenseRoutes"));

// Start Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});