
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./src/configs/db");

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

const studentRoutes = require("./src/routes/student.routes");
app.use("/api", studentRoutes);


app.get("/", (req, res) => {
    res.status(200).json({ message: "Server is Running" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);;
});