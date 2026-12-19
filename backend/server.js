require("dotenv").config({ path: __dirname + "/.env" });
console.log("MongoDB URI loaded:", Boolean(process.env.MONGODB_URI));
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const eventRoutes = require("./routes/eventRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
console.log("EVENTS ROUTES FILE LOADED");

const app = express();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log("REQUEST RECEIVED:", req.method, req.url);
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/test", (req, res) => {
  console.log("TEST ROUTE RECEIVED");
  res.send("Test route is working!");
});
app.get("/admin-test", (req, res) => {
  res.send("Admin test is working!");
});
app.get("/", (req, res) => {
  res.send("CampusConnect Backend is Running Successfully!");
});


const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log("SERVER FILE UPDATED");
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });