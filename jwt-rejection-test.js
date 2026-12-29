const secureURL = "http://127.0.0.1:3001";

async function testJWT() {

    const response = await fetch(
        `${secureURL}/api/demo/token`
    );

    const { token } = await response.json();

    const tests = [
        {
            name: "Valid JWT",
            token: token
        },
        {
            name: "Missing JWT",
            token: null
        },
        {
            name: "Malformed JWT",
            token: "invalid.token.example"
        },
        {
            name: "Invalid Signature",
            token: token.split(".").slice(0, 2).join(".")
                   + ".invalidsignature"
        }
    ];

    console.log("=== FINCORE JWT REJECTION TEST ===");

    for (const test of tests) {

        const headers = {};

        if (test.token) {
            headers.Authorization = `Bearer ${test.token}`;
        }

        const result = await fetch(
            `${secureURL}/api/demo/jwt`,
            { headers }
        );

        const data = await result.json();

        console.log("\nTest:", test.name);
        console.log("HTTP Status:", result.status);
        console.log(
            "Result:",
            result.ok ? "ACCEPTED" : "REJECTED"
        );
        console.log(
            "Message:",
            data.message || "JWT successfully verified"
        );
    }
}

testJWT().catch(console.error);