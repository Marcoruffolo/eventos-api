import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
})

const parseSender = (from = "") => {
    const match = from.match(/^(.*)<(.+)>$/)
    return match ? { name: match[1].trim(), email: match[2].trim() } : { email: from.trim() }
}

const sendWithBrevo = async ({ to, subject, text, html }) => {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
            "api-key": process.env.BREVO_API_KEY.trim(),
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            sender: parseSender(process.env.MAIL_FROM),
            to: [{ email: to }],
            subject,
            textContent: text,
            htmlContent: html
        })
    })
    if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(`Brevo respondió ${response.status}: ${data.message ?? "sin detalle"}`)
    }
}

const sendMail = (message) => {
    if (process.env.BREVO_API_KEY) {
        return sendWithBrevo(message)
    }
    return transporter.sendMail({ from: process.env.MAIL_FROM, ...message })
}

const escapeHtml = (text) => String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

const formatDate = (date) => new Date(date).toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
})

export const sendTicketConfirmationEmail = async (to, event, ticket) => {
    if (to.endsWith("@example.com")) {
        return
    }

    const date = formatDate(event.date)
    const title = escapeHtml(event.title)
    const location = escapeHtml(event.location)

    await sendMail({
        to,
        subject: `Inscripción confirmada: ${event.title}`,
        text: `Te inscribiste a "${event.title}", el ${date} en ${event.location}. Tu código de reserva es ${ticket.reservationCode}.`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; color: #1c1917;">
                <h1 style="color: #0E7C6B; font-size: 22px;">¡Ya estás inscripto!</h1>
                <p>Te esperamos en <strong>${title}</strong>.</p>
                <p>📅 ${date}<br>📍 ${location}</p>
                <p style="background: #E4F2EE; padding: 12px 16px; border-radius: 8px;">
                    Código de reserva: <strong style="font-size: 18px;">${escapeHtml(ticket.reservationCode)}</strong>
                </p>
                <p style="color: #78716c; font-size: 13px;">Agendate · Eventos para no perderte</p>
            </div>
        `
    })
}
