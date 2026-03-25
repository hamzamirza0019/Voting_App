const express = require("express");
const connectDB = require("./src/config/db");
const memberRoutes = require("./src/routes/member.routes");

const app = express();

// ✅ Middleware (IMPORTANT)
app.use(express.json());

// ✅ Connect DB
connectDB();

// ✅ Routes
app.use("/api/members", memberRoutes);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Server working");
});

// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});