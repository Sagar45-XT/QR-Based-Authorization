require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoute = require("./src/routes/authRoute");
const roomRoute = require("./src/routes/roomRoute");
const adminRoute = require("./src/routes/adminRoute");
const accessRoute = require("./src/routes/accessRoute");

const connectDB = require("./src/config/db");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/auth", authRoute);
app.use("/room", roomRoute);
app.use("/admin", adminRoute);
app.use("/access", accessRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});