const express = require("express");
const app = express();
const memberRoutes = require("./routes/member.route.js");

app.use(express.json());

const authRoutes = require("./routes/auth.route.js");

app.use("/api/auth", authRoutes);

module.exports = app;

app.use("/api/members", memberRoutes);