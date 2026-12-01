import { jest } from "@jest/globals";
import { sendTicketConfirmationEmail } from "../../src/utils/mailer.js";

const event = { title: "Noche <b>de</b> Rock", date: "2027-03-10T21:00:00.000Z", location: "Palermo, CABA" }
const ticket = { reservationCode: "ABC123" }

beforeEach(() => {
    process.env.BREVO_API_KEY = "clave-de-prueba\n"
    process.env.MAIL_FROM = "Agendate <hola@agendate.com>"
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({}) })
})

afterEach(() => {
    delete process.env.BREVO_API_KEY
})

test("con BREVO_API_KEY manda el mail por la API HTTP de Brevo", async () => {
    await sendTicketConfirmationEmail("persona@gmail.com", event, ticket)

    expect(global.fetch).toHaveBeenCalledTimes(1)
    const [url, options] = global.fetch.mock.calls[0]
    expect(url).toBe("https://api.brevo.com/v3/smtp/email")
    expect(options.headers["api-key"]).toBe("clave-de-prueba")

    const body = JSON.parse(options.body)
    expect(body.sender).toEqual({ name: "Agendate", email: "hola@agendate.com" })
    expect(body.to).toEqual([{ email: "persona@gmail.com" }])
    expect(body.textContent).toContain("ABC123")
    expect(body.htmlContent).toContain("Noche &lt;b&gt;de&lt;/b&gt; Rock")
    expect(body.htmlContent).not.toContain("<b>de</b>")
})

test("no manda mails a las cuentas de prueba @example.com", async () => {
    await sendTicketConfirmationEmail("usuario.demo@example.com", event, ticket)
    expect(global.fetch).not.toHaveBeenCalled()
})

test("si Brevo responde con error, la promesa falla con el detalle", async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 401, json: async () => ({ message: "Key not found" }) })
    await expect(sendTicketConfirmationEmail("persona@gmail.com", event, ticket)).rejects.toThrow("Brevo respondió 401: Key not found")
})
