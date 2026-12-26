
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("ShopSmart Backend is Running!");
});

app.get("/api/test", (req, res) => {
    res.json({
        message: "ShopSmart API is working successfully!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`ShopSmart server running on port ${PORT}`);
});
