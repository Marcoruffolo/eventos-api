import request from "supertest";
import app from "../../src/app.js";
import UserModel from "../../src/models/User.js";
import { connectTestDB, clearTestDB, closeTestDB } from "../setup/db.js";

beforeAll(async () => {
    await connectTestDB()
})

afterEach(async () => {
    await clearTestDB()
})

afterAll(async () => {
    await closeTestDB()
})

const loginAs = async (email, role = "user") => {
    const agent = request.agent(app)
    await agent.post("/api/sessions/register")
    .send({ first_name: "Test", last_name: "User", email, password: "Segura123" })
    if (role !== "user") {
        await UserModel.updateOne({ email }, { role })
    }
    await agent.post("/api/sessions/login").send({ email, password: "Segura123" })
    return agent
}

const futureDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()

const eventData = (overrides = {}) => ({
    title: "Evento de prueba",
    description: "Descripción",
    category: "Tech",
    date: futureDate,
    location: "Buenos Aires",
    capacity: 10,
    price: 0,
    ...overrides
})

test("JSON malformado devuelve 400 en vez de 500", async () => {
    const res = await request(app)
    .post("/api/sessions/login")
    .set("Content-Type", "application/json")
    .send('{"email": "a@a.com", "password": ')
    expect(res.status).toBe(400)
})

test("GET /events/mine requiere estar logueado y ser organizer o admin", async () => {
    const anon = await request(app).get("/api/events/mine")
    expect(anon.status).toBe(401)

    const user = await loginAs("user@test.com")
    const res = await user.get("/api/events/mine")
    expect(res.status).toBe(403)
})

test("el organizer ve sus borradores en /events/mine pero no los de otro", async () => {
    const organizer = await loginAs("org@test.com", "organizer")
    const other = await loginAs("otro@test.com", "organizer")

    await organizer.post("/api/events").send(eventData({ title: "Mi borrador" }))
    await other.post("/api/events").send(eventData({ title: "Ajeno" }))

    const res = await organizer.get("/api/events/mine")
    expect(res.status).toBe(200)
    expect(res.body.data).toHaveLength(1)
    expect(res.body.data[0].title).toBe("Mi borrador")
    expect(res.body.data[0].status).toBe("draft")

    const publicList = await request(app).get("/api/events")
    expect(publicList.body.data).toHaveLength(0)
})

test("el filtro de ubicación no distingue mayúsculas y acepta texto parcial", async () => {
    const organizer = await loginAs("org@test.com", "organizer")
    const created = await organizer.post("/api/events").send(eventData({ location: "Teatro Colón, CABA" }))
    await organizer.patch(`/api/events/${created.body.data.id}/status`).send({ status: "published" })

    const res = await request(app).get("/api/events?location=colón")
    expect(res.body.data).toHaveLength(1)

    const none = await request(app).get("/api/events?location=rosario")
    expect(none.body.data).toHaveLength(0)
})

test("search busca en título, ubicación y categoría sin importar tildes", async () => {
    const organizer = await loginAs("org@test.com", "organizer")
    const created = await organizer.post("/api/events").send(eventData({ title: "Noche de jazz", location: "San Telmo", category: "Música" }))
    await organizer.patch(`/api/events/${created.body.data.id}/status`).send({ status: "published" })

    for (const search of ["JAZZ", "san telmo", "musica"]) {
        const res = await request(app).get(`/api/events?search=${encodeURIComponent(search)}`)
        expect(res.body.data).toHaveLength(1)
    }

    const none = await request(app).get("/api/events?search=teatro")
    expect(none.body.data).toHaveLength(0)
})

test("page y limit inválidos no rompen el listado", async () => {
    const res = await request(app).get("/api/events?page=abc&limit=-5")
    expect(res.status).toBe(200)
    expect(res.body.page).toBe(1)
    expect(res.body.limit).toBe(1)
})

test("GET /organizer-requests/me devuelve null sin solicitudes y la última si existe", async () => {
    const user = await loginAs("user@test.com")

    const empty = await user.get("/api/organizer-requests/me")
    expect(empty.status).toBe(200)
    expect(empty.body.data).toBeNull()

    await user.post("/api/organizer-requests").send({ organizationName: "Org", description: "Recitales" })

    const res = await user.get("/api/organizer-requests/me")
    expect(res.body.data.status).toBe("pending")
    expect(res.body.data.organizationName).toBe("Org")
})

test("un borrador solo lo ven su dueño y el admin en GET /events/:id", async () => {
    const organizer = await loginAs("org@test.com", "organizer")
    const other = await loginAs("otro@test.com", "organizer")
    const user = await loginAs("user@test.com")
    const admin = await loginAs("admin@test.com", "admin")

    const created = await organizer.post("/api/events").send(eventData({ title: "Borrador secreto" }))
    const url = `/api/events/${created.body.data.id}`

    expect((await request(app).get(url)).status).toBe(404)
    expect((await user.get(url)).status).toBe(404)
    expect((await other.get(url)).status).toBe(404)
    expect((await organizer.get(url)).status).toBe(200)
    expect((await admin.get(url)).status).toBe(200)

    await organizer.patch(`${url}/status`).send({ status: "published" })
    expect((await request(app).get(url)).status).toBe(200)
})

test("GET /events no devuelve borradores aunque se pida ?status=draft", async () => {
    const organizer = await loginAs("org@test.com", "organizer")
    await organizer.post("/api/events").send(eventData({ title: "Borrador" }))

    const res = await request(app).get("/api/events?status=draft")
    expect(res.status).toBe(200)
    expect(res.body.data).toHaveLength(0)
})

test("la imagen del evento tiene que ser una URL https", async () => {
    const organizer = await loginAs("org@test.com", "organizer")

    const bad = await organizer.post("/api/events").send(eventData({ image: "javascript:alert(1)" }))
    expect(bad.status).toBe(400)

    const ok = await organizer.post("/api/events").send(eventData({ image: "https://example.com/foto.jpg" }))
    expect(ok.status).toBe(201)
    expect(ok.body.data.image).toBe("https://example.com/foto.jpg")
})

test("solo organizer o admin pueden pedir una firma para subir imágenes", async () => {
    process.env.CLOUDINARY_CLOUD_NAME = "demo"
    process.env.CLOUDINARY_API_KEY = "123"
    process.env.CLOUDINARY_API_SECRET = "secreto"

    expect((await request(app).post("/api/uploads/signature")).status).toBe(401)

    const user = await loginAs("user@test.com")
    expect((await user.post("/api/uploads/signature")).status).toBe(403)

    const organizer = await loginAs("org@test.com", "organizer")
    const res = await organizer.post("/api/uploads/signature")
    expect(res.status).toBe(200)
    expect(res.body.data).toMatchObject({ cloudName: "demo", apiKey: "123", folder: "agendate/events" })
    expect(res.body.data.signature).toMatch(/^[0-9a-f]{40}$/)
    expect(JSON.stringify(res.body)).not.toContain("secreto")
})

test("ensureDemoUser nunca crea un admin", async () => {
    const { ensureDemoUser } = await import("../../src/services/user.service.js")
    await expect(ensureDemoUser({ first_name: "X", last_name: "Y", email: "demo@test.com", password: "Demo1234", role: "admin" }))
    .rejects.toThrow("solo pueden ser user u organizer")

    const organizer = await ensureDemoUser({ first_name: "Org", last_name: "Demo", email: "org.demo@test.com", password: "Demo1234", role: "organizer" })
    expect(organizer.role).toBe("organizer")

    const login = await request(app).post("/api/sessions/login").send({ email: "org.demo@test.com", password: "Demo1234" })
    expect(login.status).toBe(200)
})

test("la firma ignora espacios y saltos de línea pegados en las variables de Cloudinary", async () => {
    process.env.CLOUDINARY_CLOUD_NAME = " demo "
    process.env.CLOUDINARY_API_KEY = "123\n"
    process.env.CLOUDINARY_API_SECRET = "secreto\r\n"

    const organizer = await loginAs("org@test.com", "organizer")
    const res = await organizer.post("/api/uploads/signature")
    expect(res.body.data).toMatchObject({ cloudName: "demo", apiKey: "123" })
})
