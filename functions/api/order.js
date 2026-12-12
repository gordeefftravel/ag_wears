const cors = (env) => ({
  "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
});
const json = (body, status, env) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors(env) } });
const DELIVERY = { cdek: "Пункт выдачи (СДЭК)", post: "Почта России", courier: "Курьер, Санкт-Петербург" };
const PAYMENT = { card: "Картой онлайн", sbp: "СБП", cod: "При получении" };
const name = (slug) => String(slug).replace(/-/g, " ").toUpperCase();

export async function onRequestOptions({ env }) {
  return new Response(null, { status: 204, headers: cors(env) });
}

export async function onRequestPost({ request, env }) {
  if (!env.BOT_TOKEN || !env.CHAT_ID) return json({ ok: false, error: "BOT_TOKEN/CHAT_ID не заданы" }, 500, env);
  let o;
  try { o = await request.json(); } catch { return json({ ok: false, error: "bad json" }, 400, env); }
  const lines = (o.items || []).map((i) => `• ${name(i.slug)} / ${i.size} × ${i.qty}`).join("\n");
  const text = `Новый заказ AG / WEARS\n\n${lines}\n\nИтого: ${o.total} ₽\nДоставка: ${DELIVERY[o.delivery] || o.delivery}\nОплата: ${PAYMENT[o.payment] || o.payment}\n\nИмя: ${o.name}\nТелефон: ${o.phone}\nEmail: ${o.email}\nГород: ${o.city}\nАдрес: ${o.address}\nКомментарий: ${o.comment || "—"}`;
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: env.CHAT_ID, text }),
  });
  return json({ ok: r.ok }, r.ok ? 200 : 502, env);
}
