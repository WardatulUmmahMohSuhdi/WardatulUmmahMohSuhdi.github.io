
const express = require("express");
const pool = require("../../backend/db");

const router = express.Router();

// =====================================
// VULNERABLE AUTHENTICATION CHECK
// =====================================

function authenticateUser(req, res, next) {
    if (!req.session || !req.session.user) {
        return res.status(401).json({
            status: "error",
            message: "Please login first"
        });
    }

    next();
}

router.use(authenticateUser);


// =====================================
// VULNERABLE P2P MONEY TRANSFER
// =====================================

router.post("/transfer", async (req, res) => {

    const client = await pool.connect();
    let transactionStarted = false;

    try {

        const userId = req.session.user.id;

        const {
            sender_account_id,
            recipient_account_id,
            amount
        } = req.body;

        // Validate account IDs
        if (
            !Number.isInteger(sender_account_id) ||
            !Number.isInteger(recipient_account_id) ||
            sender_account_id <= 0 ||
            recipient_account_id <= 0
        ) {
            return res.status(400).json({
                status: "error",
                message: "Invalid account ID"
            });
        }

        const transferAmount = Number(amount);

        // Validate transfer amount
        if (
            !Number.isFinite(transferAmount) ||
            transferAmount <= 0 ||
            !/^\d+(\.\d{1,2})?$/.test(String(amount))
        ) {
            return res.status(400).json({
                status: "error",
                message: "Invalid transfer amount"
            });
        }

        if (sender_account_id === recipient_account_id) {
            return res.status(400).json({
                status: "error",
                message: "Cannot transfer to the same account"
            });
        }

        await client.query("BEGIN");
        transactionStarted = true;

        // Retrieve both accounts
        const accountResult = await client.query(
            `SELECT id, user_id, balance, currency
             FROM accounts
             WHERE id = ANY($1::int[])
             ORDER BY id
             FOR UPDATE`,
            [[sender_account_id, recipient_account_id]]
        );

        const sender = accountResult.rows.find(
            account => account.id === sender_account_id
        );

        const recipient = accountResult.rows.find(
            account => account.id === recipient_account_id
        );

        if (!sender || !recipient) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(404).json({
                status: "error",
                message: "Account not found"
            });
        }

        // VULNERABILITY:
        // No verification that sender.user_id === userId.
        // An authenticated user can submit another user's
        // sender_account_id.

        if (sender.currency !== recipient.currency) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(400).json({
                status: "error",
                message: "Account currencies do not match"
            });
        }

        if (Number(sender.balance) < transferAmount) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(400).json({
                status: "error",
                message: "Insufficient account balance"
            });
        }

        // Deduct from sender account
        await client.query(
            `UPDATE accounts
             SET balance = balance - $1
             WHERE id = $2`,
            [transferAmount, sender_account_id]
        );

        // Credit recipient account
        await client.query(
            `UPDATE accounts
             SET balance = balance + $1
             WHERE id = $2`,
            [transferAmount, recipient_account_id]
        );

        // Record transaction
        const result = await client.query(
            `INSERT INTO transactions
                (sender_account_id, recipient_account_id, amount, status)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                sender_account_id,
                recipient_account_id,
                transferAmount,
                "completed"
            ]
        );

        await client.query("COMMIT");
        transactionStarted = false;

        res.status(201).json({
            status: "success",
            message: "Money transferred successfully",
            vulnerability: "IDOR",
            transaction: result.rows[0]
        });

    } catch (error) {

        if (transactionStarted) {
            await client.query("ROLLBACK");
        }

        console.error("Vulnerable transfer error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Money transfer failed"
        });

    } finally {
        client.release();
    }
});

module.exports = router;
