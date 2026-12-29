const express = require("express");
const pool = require("./db");

const app = express();

app.use(express.json());

// Vulnerable transfer endpoint
app.post("/api/v2/transfer", async (req, res) => {
    const { senderId, receiverId, amount } = req.body;

    try {
        // Step 1: Check sender's balance
        const result = await pool.query(
            "SELECT balance FROM wallets WHERE user_id = $1",
            [senderId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Sender account not found"
            });
        }

        const balance = Number(result.rows[0].balance);

        // Step 2: Check sufficient balance
        if (balance < amount) {
            return res.status(400).json({
                message: "Insufficient balance"
            });
        }

        // Step 3: Artificial delay for race condition demonstration
        await new Promise(resolve => setTimeout(resolve, 50));

        // Step 4: Deduct money from sender
        await pool.query(
            "UPDATE wallets SET balance = balance - $1 WHERE user_id = $2",
            [amount, senderId]
        );

        // Step 5: Add money to receiver
        await pool.query(
            "UPDATE wallets SET balance = balance + $1 WHERE user_id = $2",
            [amount, receiverId]
        );

        res.json({
            message: "Transfer successful",
            amount: amount
        });

    } catch (error) {
        console.error("Transfer error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// Start server
app.listen(3000, () => {
    console.log("FinCore Vulnerable API running on port 3000");
});
