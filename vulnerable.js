const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();

app.use(express.json());

// Insecure CORS configuration
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    next();
});

// FinCore simulation homepage
app.get("/", (req, res) => {
    res.json({
        system: "FinCore Enterprise",
        flaw: "Broken JWT and Permissive CORS",
        mode: "Vulnerable Simulation"
    });
});

// Local demonstration of unverified JWT decoding
app.get("/api/demo/jwt", (req, res) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Token required"
        });
    }

    const decoded = jwt.decode(token);

    if (!decoded) {
        return res.status(401).json({
            message: "Invalid token format"
        });
    }

    res.json({
        mode: "Vulnerable Simulation",
        signatureVerified: false,
        decodedClaims: decoded,
        warning: "Decoded claims must not be trusted"
    });
});

// Dummy financial data for CORS testing
app.get("/api/demo/cors", (req, res) => {
    res.json({
        account: "DEMO-FC1001",
        balance: 5000,
        currency: "MYR",
        dataType: "Dummy test data"
    });
});

app.listen(3000, "127.0.0.1", () => {
    console.log("================================");
    console.log("FinCore Vulnerable API Gateway");
    console.log("Server: http://127.0.0.1:3000");
    console.log("Status: Running");
    console.log("================================");
});