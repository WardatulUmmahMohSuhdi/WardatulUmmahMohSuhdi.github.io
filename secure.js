const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const crypto = require("crypto");

const app = express();

app.use(express.json());

// Generate RSA keys for local simulation
const { publicKey, privateKey } =
    crypto.generateKeyPairSync("rsa", {
        modulusLength: 2048
    });

// Trusted origins for local testing
const allowedOrigins = [
    "http://localhost:5500",
    "http://127.0.0.1:5500"
];

// Secure CORS configuration
app.use(cors({
    origin: function (origin, callback) {

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(null, false);
    },

    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false
}));

// Secure JWT authentication
function authenticateToken(req, res, next) {

    const header = req.headers.authorization;

    if (!header?.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    const token = header.slice(7);

    try {

        const verified = jwt.verify(token, publicKey, {
            algorithms: ["RS256"],
            issuer: "fincore-auth",
            audience: "fincore-api"
        });

        if (!Number.isFinite(verified.exp) ||
            typeof verified.sub !== "string" ||
            !verified.sub) {
            return res.status(401).json({
                message: "Invalid token claims"
            });
        }

        req.user = verified;
        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

// Generate a legitimate dummy user token
app.get("/api/demo/token", (req, res) => {

    const token = jwt.sign(
        { role: "user" },
        privateKey,
        {
            algorithm: "RS256",
            subject: "FC1001",
            issuer: "fincore-auth",
            audience: "fincore-api",
            expiresIn: "15m"
        }
    );

    res.setHeader("Cache-Control", "no-store");

    res.json({ token });
});

// Homepage
app.get("/", (req, res) => {
    res.json({
        system: "FinCore Enterprise",
        flaw: "Broken JWT and Permissive CORS",
        mode: "Secure Simulation"
    });
});

// Protected JWT endpoint
app.get("/api/demo/jwt",
    authenticateToken,
    (req, res) => {

        res.json({
            mode: "Secure Simulation",
            signatureVerified: true,
            verifiedClaims: req.user
        });
    }
);

// Dummy data for CORS testing
app.get("/api/demo/cors", (req, res) => {
    res.json({
        account: "DEMO-FC1001",
        balance: 5000,
        currency: "MYR",
        dataType: "Dummy test data"
    });
});

// Start secure server
app.listen(3001, "127.0.0.1", () => {

    console.log("================================");
    console.log("FinCore Secure API Gateway");
    console.log("Server: http://127.0.0.1:3001");
    console.log("JWT Algorithm: RS256");
    console.log("CORS: Strict Origin Allowlist");
    console.log("Status: Running");
    console.log("================================");
});