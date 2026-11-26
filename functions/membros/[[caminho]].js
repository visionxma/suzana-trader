// suzanatrader.net/membros/* = área de membros da Suzana.
// A área roda no Worker "suzana-membros"; aqui só repassamos, para que o login
// "Entrar com a Safirion" aconteça inteiro no domínio autorizado (suzanatrader.net).
// O painel admin NUNCA passa por aqui.
const ORIGEM = "https://suzana-membros.mjxdigital.workers.dev";

export async function onRequest({ request }) {
  const url = new URL(request.url);
  const resto = url.pathname.replace(/^\/membros/, "");
  if (resto === "") return Response.redirect(`${url.origin}/membros/${url.search}`, 301);
  if (/^\/(p-|admin|api\/admin)/i.test(resto)) return new Response("Not found", { status: 404 });

  const headers = new Headers(request.headers);
  headers.set("x-sz-base", "/membros");
  headers.delete("host");
  const corpo = ["GET", "HEAD"].includes(request.method) ? undefined : await request.arrayBuffer();
  const r = await fetch(ORIGEM + resto + url.search, { method: request.method, headers, body: corpo, redirect: "manual" });
  const h = new Headers(r.headers);
  return new Response(r.body, { status: r.status, headers: h });
}
