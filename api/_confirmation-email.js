/**
 * Potwierdzenie dla klienta po wysłaniu formularza (po polsku albo po angielsku).
 * Układ na tabelach i style w znacznikach, bo tylko to działa we wszystkich programach pocztowych.
 * Kolory i styl: zgodnie z brandbookiem Event Chef.
 *
 * Podkreślnik w nazwie pliku sprawia, że Vercel nie robi z niego osobnego adresu API.
 */
const TEXT = {
  pl: {
    subject: "Mamy Twoje zapytanie | Event Chef",
    preheader: "Odpiszemy w ciągu 24 godzin z propozycją dla Twojego wydarzenia.",
    eyebrow: "Zapytanie przyjęte",
    greeting: (name) => `Cześć, ${name}`,
    intro:
      "Dziękujemy za wiadomość. Czytamy ją uważnie i w ciągu 24 godzin odeślemy propozycję dopasowaną do Twojego wydarzenia.",
    details: "Twoje wydarzenie",
    rows: { eventType: "Rodzaj", date: "Data", guests: "Liczba gości", location: "Miejsce" },
    more: "Chcesz coś dodać lub zmienić? Po prostu odpowiedz na tego maila.",
    call: "Zadzwoń",
    signature: "Szef kuchni i właściciel",
    tagline: "Sushi na żywo · Warszawa i cała Polska",
    url: "https://eventchef.pl",
  },
  en: {
    subject: "We've got your enquiry | Event Chef",
    preheader: "We'll reply within 24 hours with a proposal for your event.",
    eyebrow: "Enquiry received",
    greeting: (name) => `Hi ${name}`,
    intro:
      "Thank you for your message. We're reading it carefully and will send you a proposal tailored to your event within 24 hours.",
    details: "Your event",
    rows: { eventType: "Type", date: "Date", guests: "Guests", location: "Location" },
    more: "Want to add or change something? Just reply to this email.",
    call: "Call us",
    signature: "Chef and owner",
    tagline: "Live sushi · Warsaw and all of Poland",
    url: "https://eventchef.pl/en",
  },
};

const FONT = "font-family:Manrope,'Helvetica Neue',Helvetica,Arial,sans-serif;";
const LABEL = `${FONT}font-size:11px;line-height:16px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#fbbf24;`;

/** Wartości muszą być już zabezpieczone (escapeHtml). */
export function confirmationEmail({ lang, name, ...event }) {
  const t = TEXT[lang];
  const rows = Object.entries(t.rows)
    .filter(([key]) => event[key])
    .map(
      ([key, label]) => `
              <tr>
                <td style="${FONT}padding:12px 12px 12px 0;border-top:1px solid #27272a;font-size:14px;line-height:20px;color:#a1a1aa;width:38%;vertical-align:top;">${label}</td>
                <td style="${FONT}padding:12px 0;border-top:1px solid #27272a;font-size:14px;line-height:20px;color:#ffffff;">${event[key]}</td>
              </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="supported-color-schemes" content="dark">
  <title>${t.subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#000000;">
  <div style="display:none;max-height:0;overflow:hidden;">${t.preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000" style="background-color:#000000;">
    <tr>
      <td align="center" style="padding:48px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;text-align:left;">
          <tr>
            <td style="padding-bottom:48px;font-family:Poppins,'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:20px;line-height:24px;font-weight:300;letter-spacing:5px;">
              <a href="${t.url}" style="color:#ffffff;text-decoration:none;">EVENT CHEF</a>
            </td>
          </tr>
          <tr><td style="${LABEL}">${t.eyebrow}</td></tr>
          <tr>
            <td style="${FONT}padding-top:12px;font-size:34px;line-height:42px;font-weight:300;letter-spacing:-0.5px;color:#ffffff;">${t.greeting(name)}</td>
          </tr>
          <tr>
            <td style="padding:24px 0;"><div style="width:64px;height:1px;line-height:1px;font-size:1px;background-color:#fbbf24;">&nbsp;</div></td>
          </tr>
          <tr>
            <td style="${FONT}font-size:16px;line-height:27px;color:#d4d4d8;">${t.intro}</td>
          </tr>${
            rows &&
            `
          <tr><td style="${LABEL}padding:40px 0 12px;">${t.details}</td></tr>
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid #27272a;">${rows}
              </table>
            </td>
          </tr>`
          }
          <tr>
            <td style="${FONT}padding-top:32px;font-size:16px;line-height:27px;color:#d4d4d8;">${t.more}</td>
          </tr>
          <tr>
            <td style="padding-top:24px;">
              <a href="tel:+48519776124" style="${FONT}display:inline-block;padding:14px 24px;border-radius:8px;background-color:#fbbf24;font-size:14px;line-height:20px;font-weight:700;color:#000000;text-decoration:none;">${t.call}: 519&nbsp;776&nbsp;124</a>
            </td>
          </tr>
          <tr>
            <td style="${FONT}padding-top:40px;font-size:15px;line-height:24px;color:#ffffff;">Aleksander Paluch<br><span style="font-size:14px;color:#a1a1aa;">${t.signature}</span></td>
          </tr>
          <tr>
            <td style="${FONT}padding-top:40px;font-size:13px;line-height:22px;color:#a1a1aa;">
              ${t.tagline}<br>
              <a href="${t.url}" style="color:#d4d4d8;">eventchef.pl</a> &nbsp;·&nbsp;
              <a href="mailto:kontakt@eventchef.pl" style="color:#d4d4d8;">kontakt@eventchef.pl</a> &nbsp;·&nbsp;
              <a href="https://www.instagram.com/eventchef.pl/" style="color:#d4d4d8;">Instagram</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject: t.subject, html };
}
