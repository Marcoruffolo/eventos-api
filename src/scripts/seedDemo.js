import connectDB, { disconnectDB } from "../config/db.js";
import { ensureDemoUser } from "../services/user.service.js";

const DEMO_PASSWORD = "Demo1234"

const demoAccounts = [
    { first_name: "Usuario", last_name: "Demo", email: "usuario.demo@example.com", password: DEMO_PASSWORD, role: "user" },
    { first_name: "Organizador", last_name: "Demo", email: "organizador.demo@example.com", password: DEMO_PASSWORD, role: "organizer" }
]

await connectDB();

try {
    for (const account of demoAccounts) {
        const user = await ensureDemoUser(account);
        console.log(user.email, user.role);
    }
} catch(error) {
    console.error(error.message);
    process.exitCode = 1
} finally {
    await disconnectDB();
}
