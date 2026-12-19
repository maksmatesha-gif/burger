// Cloudflare Worker: принимает заказ с сайта и отправляет в Telegram.
// Секреты (Settings → Variables): BOT_TOKEN, CHAT_ID. Переменная: ALLOWED_ORIGINS=https://ваш-домен.by
export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
    const ok = !allowed.length || allowed.includes(origin);
    const cors = { "Access-Control-Allow-Origin": ok ? origin : "null", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method !== "POST" || !ok) return new Response("Forbidden", { status: 403, headers: cors });
    let b; try { b = await req.json(); } catch { return new Response("Bad request", { status: 400, headers: cors }); }
    const text = String(b.text || "").slice(0, 3500);
    if (!text || !b.phone) return new Response("Bad request", { status: 400, headers: cors });
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text: "🔥 Новая заявка\n\n" + text })
    });
    return new Response(JSON.stringify({ ok: r.ok }), { status: r.ok ? 200 : 502, headers: { ...cors, "Content-Type": "application/json" } });
  }
};
