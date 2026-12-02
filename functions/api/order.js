// Cloudflare Pages Function: POST /api/order -> sends the order to your Telegram.
// Set secrets in Cloudflare: BOT_TOKEN (from @BotFather) and CHAT_ID (your chat id).
export async function onRequestPost({ request, env }) {
  const o = await request.json();
  const lines = (o.items || []).map((i) => `• ${i.slug} / ${i.size} × ${i.qty}`).join("\n");
  const text = `Новый заказ AG / WEARS\n\n${lines}\n\nИтого: ${o.total} ₽\nДоставка: ${o.delivery}\nОплата: ${o.payment}\n\nИмя: ${o.name}\nТелефон: ${o.phone}\nEmail: ${o.email}\nГород: ${o.city}\nАдрес: ${o.address}\nКомментарий: ${o.comment || "—"}`;
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: env.CHAT_ID, text }),
  });
  return new Response(JSON.stringify({ ok: r.ok }), { status: r.ok ? 200 : 502, headers: { "Content-Type": "application/json" } });
}
