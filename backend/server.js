const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const db = require("./config/db.js");

app.use(cors({origin: "http://localhost:5173",credentials:true}));
app.use(express.json());
const cookieParser = require('cookie-parser');
app.use(cookieParser());
// Import routes
const menuRoutes = require("./routes/menuRoutes");
const customerRoutes = require("./routes/customerRoutes");
const orderRoutes = require("./routes/orderRoutes");
const billRoutes = require("./routes/billRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const subscriptionRoutes = require("./routes/subscriptionRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const wasteRoutes = require("./routes/wasteRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Use routes
app.use("/api/menu", menuRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/bill", billRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/subscription", subscriptionRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/waste", wasteRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/admin", adminRoutes)
app.listen(5000, () => console.log("Server running on port 5000"));
