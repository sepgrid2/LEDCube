// Cloudflare Pages Function: /api/chat
// Fa da ponte verso Gemini tenendo la chiave API segreta sul server.
// Variabili da impostare su Cloudflare (Settings > Variables and Secrets):
//   GEMINI_API_KEY  (obbligatoria, tipo Secret)
//   GEMINI_MODEL    (facoltativa, default gemini-2.5-flash-lite)

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export async function onRequestPost({ request, env }) {
  if (!env.GEMINI_API_KEY) {
    return json({ error: { message: "GEMINI_API_KEY non e configurata su Cloudflare" } }, 500);
  }

  // accetta solo richieste che arrivano dalla tua stessa pagina
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: { message: "Origine non consentita" } }, 403);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: { message: "JSON non valido" } }, 400);
  }

  const model = String(env.GEMINI_MODEL || "gemini-2.5-flash-lite").replace(/[^a-zA-Z0-9._-]/g, "");
  const contents = Array.isArray(body.contents) ? body.contents.slice(-12) : [];
  if (!contents.length) return json({ error: { message: "Nessun messaggio" } }, 400);

  // inoltra solo i campi che servono, con limiti fissi
  const payload = {
    systemInstruction: body.systemInstruction,
    contents,
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.9,
      maxOutputTokens: 400,
    },
  };

  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify(payload),
    }
  );
  return new Response(await r.text(), {
    status: r.status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
