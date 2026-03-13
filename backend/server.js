const express = require("express");
const color = require("colors");
const dotenv = require("dotenv").config();
const connectDB = require("./config/db");
const {errorHandler} = require("./middleware/errorMiddleware");
const cors = require("cors");

connectDB();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());

app.use(express.json());
app.use("/api/movimientos", require("./routes/gastosRoutes"));
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});