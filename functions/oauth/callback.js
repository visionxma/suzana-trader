// Volta do login "Entrar com a Safirion" (app OAuth "Suzana Trader").
// Este é o redirect aprovado na Quadcode. Aqui só repassamos code, state e error:
// - state que começa com "m." veio da área de membros (suzanatrader.net/membros);
// - qualquer outro state é do minicurso antigo (minicurso.suzanatrader.net).
// Quem recebe faz a troca do code no próprio servidor.
const DESTINO_MINICURSO = "https://minicurso.suzanatrader.net/api/safirion/volta";
const DESTINO_MEMBROS = "https://suzanatrader.net/membros/api/entrar/volta";

export function onRequestGet({ request }) {
  const entrada = new URL(request.url).searchParams;
  const saida = new URLSearchParams();
  for (const nome of ["code", "state", "error"]) {
    const valor = entrada.get(nome);
    if (valor) saida.set(nome, valor.slice(0, 2048));
  }
  const destino = (entrada.get("state") || "").startsWith("m.") ? DESTINO_MEMBROS : DESTINO_MINICURSO;
  return new Response(null, {
    status: 302,
    headers: {
      Location: destino + "?" + saida.toString(),
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
