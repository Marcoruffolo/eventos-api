import connectDB, { disconnectDB } from "../config/db.js";
import { getUserByEmail } from "../services/user.service.js";
import { seedEvents } from "../services/event.service.js";
import { sampleEvents } from "./data/sampleEvents.js";

const email = process.env.ADMIN_EMAIL;

if (!email) {
    console.error("falta ADMIN_EMAIL en el .env");
    process.exit(1);
}

await connectDB();

try {
    const organizer = await getUserByEmail(email);
    if (!organizer) {
        throw new Error(`no existe el usuario ${email}, corré primero npm run seed:admin`);
    }
    const events = await seedEvents(organizer._id, sampleEvents);
    console.log(`${events.length} eventos de muestra cargados a nombre de ${organizer.email}`);
} catch(error) {
    console.error(error.message);
    process.exitCode = 1
} finally {
    await disconnectDB();
}
