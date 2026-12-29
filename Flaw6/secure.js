const express = require("express");
const pool = require("./db");

const app = express();

app.use(express.json());

// Secure transfer endpoint
app.post("/api/v2/transfer", async (req, res) => {
    const { senderId, receiverId, amount } = req.body;

    // Step 1: Validate input
    if (
        !Number.isInteger(senderId) ||
        !Number.isInteger(receiverId) ||
        senderId <= 0 ||
        receiverId <= 0 ||
        senderId === receiverId ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {
        return res.status(400).json({
            message: "Invalid transfer details"
        });
    }

    let client;

    try {
        // Step 2: Get database connection
        client = await pool.connect();

        // Step 3: Start database transaction
        await client.query("BEGIN");

        // Step 4: Lock both wallet records
        const result = await client.query(
            `SELECT user_id, balance
             FROM wallets
             WHERE user_id = ANY($1::int[])
             ORDER BY user_id
             FOR UPDATE`,
            [[senderId, receiverId]]
        );

        // Step 5: Check whether both accounts exist
        if (result.rows.length !== 2) {
            await client.query("ROLLBACK");

            return res.status(404).json({
                message: "Sender or receiver account not found"
            });
        }

        // Step 6: Check sender's balance
        const sender = result.rows.find(
            wallet => wallet.user_id === senderId
        );

        if (Number(sender.balance) < amount) {
            await client.query("ROLLBACK");

            return res.status(400).json({
                message: "Insufficient balance"
            });
        }

        // Step 7: Deduct money from sender
        await client.query(
            `UPDATE wallets
             SET balance = balance - $1
             WHERE user_id = $2`,
            [amount, senderId]
        );

        // Step 8: Add money to receiver
        await client.query(
            `UPDATE wallets
             SET balance = balance + $1
             WHERE user_id = $2`,
            [amount, receiverId]
        );

        // Step 9: Commit transaction
        await client.query("COMMIT");

        res.json({
            message: "Transfer successful",
            amount: amount
        });

    } catch (error) {
        if (client) {
            await client.query("ROLLBACK").catch(() => {});
        }

        console.error("Transfer error:", error);

        res.status(500).json({
            message: "Internal server error"
        });

    } finally {
        // Step 10: Release database connection
        if (client) {
            client.release();
        }
    }
});

// Start server
app.listen(3000, () => {
    console.log("FinCore Secure API running on port 3000");
});
