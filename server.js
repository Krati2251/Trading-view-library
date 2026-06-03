const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://localhost:3000"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Working Successfully");
});

app.get("/api/data", (req, res) => {
    res.json({
        status: true,
        message: "Frontend Connected with Backend"
    });
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});