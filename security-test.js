const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const secret = crypto.randomBytes(32);

const payload = {
    userId: "FC1001",
    role: "user"
};

const token = jwt.sign(payload, secret, {
    algorithm: "HS256",
    expiresIn: "15m"
});

console.log("=== FINCORE JWT TEST ===");

console.log("\nGenerated JWT:");
console.log(token);

console.log("\nDecoded JWT:");
console.log(jwt.decode(token));

console.log("\nVerified JWT:");
console.log(jwt.verify(token, secret, {
    algorithms: ["HS256"]
}));

console.log("\n=== INVALID SIGNATURE TEST ===");

const incorrectKey = crypto.randomBytes(32);

try {
    jwt.verify(token, incorrectKey, {
        algorithms: ["HS256"]
    });

    console.log("Access granted");

} catch (error) {
    console.log("Access denied");
    console.log("Reason:", error.message);
}

console.log("\n=== BROKEN JWT TEST ===");

// Decode the existing test token
const unverifiedClaims = jwt.decode(token);

console.log("Decoded user:", unverifiedClaims.userId);
console.log("Decoded role:", unverifiedClaims.role);

// Decoding does not establish authenticity
console.log("Signature verified: NO");

console.log("\n=== SECURE JWT TEST ===");

try {
    const verifiedClaims = jwt.verify(token, secret, {
        algorithms: ["HS256"]
    });

    console.log("Verified user:", verifiedClaims.userId);
    console.log("Verified role:", verifiedClaims.role);
    console.log("Signature verified: YES");

} catch (error) {
    console.log("Access denied:", error.message);
}