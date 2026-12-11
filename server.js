// importing necesaary modules
require("dotenv").config();
const express= require("express");
const cors= require("cors");
const app= express();
const PORT= process.env.PORT || 3000;

app.use(cors());0
app.use(express.json());

app.get("/api/health", (req,res) => {
    res.status(200).json({
        status: "OK",
        message:"SIA <Zandrie Jose S. Autentico> Middleware Operational",
        timestamp: new Date().toISOString(),
    })
});

app.listen(PORT, () =>
    console.log(`<Zandrie Jose S. Autentico>'s Server running in Port ${PORT}`),
    );