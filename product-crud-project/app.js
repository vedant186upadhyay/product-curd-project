const express = require("express");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(express.json());

// Connect database
connectDB();

// Routes
app.use("/products", productRoutes);

// Root route
app.get("/", (req,res)=>{
    res.send("Product CRUD API is running");
});

const PORT = 3000;

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});