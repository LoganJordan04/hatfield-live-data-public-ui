const UPSTREAM = "https://ahi.ceoas.oregonstate.edu/archive/current/HMSC_current.dat";
const ALLOWED_ORIGINS = [
  "http://localhost:5173",
  "https://loganjordan04.github.io",
];

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") ?? "";
    const cors = {
      ...(ALLOWED_ORIGINS.includes(origin)
        ? { "Access-Control-Allow-Origin": origin }
        : {}),
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Vary": "Origin",
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: cors });

    const upstream = await fetch(UPSTREAM, {
      cf: { cacheTtl: 60, cacheEverything: true }, // be gentle on the OSU server
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        ...cors,
        "Content-Type": upstream.headers.get("Content-Type") ?? "text/plain",
        "Cache-Control": "public, max-age=60",
      },
    });
  },
};
