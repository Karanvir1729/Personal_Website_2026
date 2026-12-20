// The Bug Lab's backend: a tiny API with the timing a real backend has on a bad day, on purpose.
// Everything else is the static site. Stateless: nothing is stored, and nothing a visitor types is kept.
//
//   GET  /api/search?q=   A one-letter query answers slowly (1200 ms; 200 ms for longer ones), so typing fast
//                             makes the first response arrive after the later ones: a stale response wins.
//   POST /api/cart        Adds one and answers the new count 300 ms later. No idempotency key, so a double
//                             click orders twice. Each request the server receives gets its own orderId, so
//                             the page can count how many orders really reached it.
const PRODUCTS = ["React handbook", "Reactive mug", "Reading lamp", "Real wood desk", "Red notebook", "Rust in action", "Retro keyboard", "Ruler, 30 cm"];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/search" && request.method === "GET") {
      const q = (url.searchParams.get("q") || "").slice(0, 40).toLowerCase();
      await wait(q.length <= 1 ? 1200 : 200);
      return json(200, { q, results: PRODUCTS.filter((p) => p.toLowerCase().includes(q)) });
    }
    if (url.pathname === "/api/cart" && request.method === "POST") {
      let body = {};
      try { body = await request.json(); } catch { /* an empty body counts from zero */ }
      await wait(300);
      return json(200, { count: Math.min((Number(body.count) || 0) + 1, 999), orderId: crypto.randomUUID() });
    }
    if (url.pathname.startsWith("/api/")) return json(404, { error: "not found" });
    return env.ASSETS.fetch(request);
  },
};
