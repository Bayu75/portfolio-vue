const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method not allowed" });
  }

  const { name, email, message, website } = req.body || {};
  if (website) return res.status(200).json({ ok: true }); // honeypot untuk bot
  const valid = (v, min, max) =>
    typeof v === "string" && v.trim().length >= min && v.length <= max;

  if (!valid(name, 2, 100) || !valid(email, 5, 150) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !valid(message, 10, 3000)) {
    return res.status(400).json({ ok: false, message: "Data tidak valid" });
  }
  const sentAt = new Date().toLocaleString("id-ID", { timeZone: "Asia/Makassar" });

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, message: "Data tidak lengkap" });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return res
      .status(500)
      .json({ ok: false, message: "Konfigurasi Telegram belum diatur di server" });
  }

  const text = [
    `<b>📩 Pesan Baru dari Web Portfolio</b>`,
    ``,
    `<b>Waktu:</b> ${escapeHtml(sentAt || "-")}`,
    `<b>Nama:</b> ${escapeHtml(name)}`,
    `<b>Email:</b> ${escapeHtml(email)}`,
    ``,
    `<b>Pesan:</b>`,
    `${escapeHtml(message)}`,
  ].join("\n");

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
        }),
      }
    );

    const result = await response.json();
    if (!result.ok) {
      return res.status(502).json({ ok: false, message: "Gagal meneruskan ke Telegram" });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ ok: false, message: "Terjadi kesalahan pada server" });
  }
}