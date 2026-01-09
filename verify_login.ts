
import { PrismaClient } from "@prisma/client";

async function verifyLogin() {
    try {
        const response = await fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password: "admin123" }),
        });

        const data = await response.json();
        console.log("Status Code:", response.status);
        console.log("Response Body:", data);

        if (response.ok && data.success) {
            console.log("✅ Login Verification Successful!");
        } else {
            console.error("❌ Login Verification Failed");
        }
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

verifyLogin();
