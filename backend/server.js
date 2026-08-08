const cors = require("cors");
require("dotenv").config();

const express = require("express");
const app = express();

const connectDB = require("./config/db");

const testRoute = require("./routes/testRoute");
const sosRoute = require("./routes/sosRoute");
const safePointRoute = require("./routes/safePointRoute");
const responderRoute = require("./routes/responderRoute");
const dashboardRoute = require("./routes/dashboardRoute");
const alertRoute = require("./routes/alertRoute");
const historyRoute = require("./routes/historyRoute");
const assignResponderRoute = require("./routes/assignResponderRoute");
const emergencyContactRoute = require("./routes/emergencyContactRoute");

// Connect DB
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api", testRoute);
app.use("/api", sosRoute);
app.use("/api", safePointRoute);
app.use("/api", responderRoute);
app.use("/api", dashboardRoute);
app.use("/api", alertRoute);
app.use("/api", historyRoute);
app.use("/api", assignResponderRoute);
app.use("/api", emergencyContactRoute);

// Root Route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});