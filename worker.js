const API_ORIGIN = "https://v3.football.api-sports.io";

const ALLOWED_ORIGINS = new Set(["https://maladmalad803-hue.github.io"]);

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    const headers = {
      "Access-Control-Allow-Origin": "https://maladmalad803-hue.github.io",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Accept, Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (!ALLOWED_ORIGINS.has(origin)) {
      return Response.json(
        { error: "Origin not allowed" },
        { status: 403, headers },
      );
    }

    if (!env.API_FOOTBALL_KEY) {
      return Response.json(
        { error: "API key missing" },
        { status: 500, headers },
      );
    }

    const url = new URL(request.url);

    if (!url.pathname.startsWith("/fixtures")) {
      return Response.json({ error: "Not allowed" }, { status: 404, headers });
    }

    const response = await fetch(API_ORIGIN + url.pathname + url.search, {
      headers: {
        "x-apisports-key": env.API_FOOTBALL_KEY,
      },
    });

    return new Response(await response.text(), {
      status: response.status,
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
    });
  },
};
