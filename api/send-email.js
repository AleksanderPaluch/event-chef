import { Resend } from "resend";
import { confirmationEmail } from "./_confirmation-email.js";

const resend = new Resend(process.env.RESEND_API_KEY);

// Treść z formularza trafia do HTML-a maila, więc nie może zawierać własnych znaczników
const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { representType, lang = "pl" } = req.body;
  const [name, email, company, eventType, guests, date, location, message] = [
    "name", "email", "company", "eventType", "guests", "date", "location", "message",
  ].map((field) => escapeHtml(req.body[field]));

  const isEnglish = lang === "en";
    const langLabel = isEnglish
      ? "🇬🇧 English — odpowiedz po angielsku"
      : "🇵🇱 Polski — odpowiedz po polsku";

    try {
    // ── Email 1: Confirmation to the client ──────────────────────────────
    await resend.emails.send({
      from: "Event Chef <no-reply@eventchef.pl>",
      to: req.body.email,
      // Odpowiedź klienta trafia do Was, a nie na skrzynkę no-reply
      replyTo: "kontakt@eventchef.pl",
      ...confirmationEmail({ lang: isEnglish ? "en" : "pl", name, eventType, date, guests, location }),
    });

    // ── Email 2: Lead notification to owner ──────────────────────────────
    await resend.emails.send({
      from: "EventChef Forms <no-reply@eventchef.pl>",
      to: "biuro@eventchef.pl",
      subject: `Nowe zapytanie od ${req.body.name} – ${req.body.eventType}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
          <h2 style="font-size: 20px; margin-bottom: 4px;">📋 Nowe zapytanie</h2>
          <p style="color: #666; font-size: 14px; margin-bottom: 24px;">Przesłane przez formularz na eventchef.pl</p>

          <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 8px; color: #888; width: 160px;">Imię i nazwisko</td>
              <td style="padding: 10px 8px; font-weight: 500;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee; background: #fafafa;">
              <td style="padding: 10px 8px; color: #888;">E-mail</td>
              <td style="padding: 10px 8px;"><a href="mailto:${email}" style="color: #000;">${email}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 8px; color: #888;">Reprezentuje</td>
              <td style="padding: 10px 8px;">${representType === "company" ? `Firma: ${company || "—"}` : "Osoba prywatna"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee; background: #fafafa;">
              <td style="padding: 10px 8px; color: #888;">Typ eventu</td>
              <td style="padding: 10px 8px;">${eventType}</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 8px; color: #888;">Liczba gości</td>
              <td style="padding: 10px 8px;">${guests}</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee; background: #fafafa;">
              <td style="padding: 10px 8px; color: #888;">Data eventu</td>
              <td style="padding: 10px 8px;">${date || "—"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 8px; color: #888;">Lokalizacja</td>
              <td style="padding: 10px 8px;">${location || "—"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 8px; color: #888;">Język formularza</td>
              <td style="padding: 10px 8px; font-weight: 600;">${langLabel}</td>
            </tr>
            <tr style="background: #fafafa;">
              <td style="padding: 10px 8px; color: #888; vertical-align: top;">Wiadomość</td>
              <td style="padding: 10px 8px; white-space: pre-wrap;">${message || "—"}</td>
            </tr>
          </table>

          <div style="margin-top: 24px;">
            <a href="mailto:${email}" style="display: inline-block; background: #000; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-size: 14px;">
              Odpowiedz klientowi
            </a>
          </div>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return res.status(500).json({ error: "Failed to send email" });
  }
}
