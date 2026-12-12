const vulnerableURL = "http://127.0.0.1:3000";
const secureURL = "http://127.0.0.1:3001";

async function testAPI() {

    // Obtain a legitimate dummy JWT
    const tokenResponse = await fetch(
        `${secureURL}/api/demo/token`
    );

    const { token } = await tokenResponse.json();

    console.log("=== FINCORE JWT SECURITY TEST ===");

    for (const [name, url] of [
        ["Vulnerable", vulnerableURL],
        ["Secure", secureURL]
    ]) {
        const response = await fetch(
            `${url}/api/demo/jwt`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        console.log(`\n${name} Gateway`);
        console.log("HTTP Status:", response.status);
        console.log("Signature Verified:", data.signatureVerified);
    }

    console.log("\n=== FINCORE CORS SECURITY TEST ===");

    const origins = [
        "http://localhost:5500",
        "http://untrusted.example"
    ];

    for (const origin of origins) {

        console.log("\nTesting Origin:", origin);

        for (const [name, url] of [
            ["Vulnerable", vulnerableURL],
            ["Secure", secureURL]
        ]) {

            const response = await fetch(
                `${url}/api/demo/cors`,
                {
                    headers: { Origin: origin }
                }
            );

            console.log(`\n${name} Gateway`);

            console.log(
                "Allow-Origin:",
                response.headers.get(
                    "access-control-allow-origin"
                ) || "Not granted"
            );

            console.log(
                "Allow-Credentials:",
                response.headers.get(
                    "access-control-allow-credentials"
                ) || "Not enabled"
            );
        }
    }
}

testAPI().catch(console.error);