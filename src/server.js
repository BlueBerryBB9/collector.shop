const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { Pool } = require("pg");

const root = path.resolve(__dirname, "..", "public");
const port = Number(process.env.PORT || 4173);
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER || "collector",
  password: process.env.DB_PASSWORD || "collector",
  database: process.env.DB_NAME || "collector_shop",
});

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(payload));
}

async function handleApi(request, response, url) {
  if (url.pathname === "/api/products" && request.method === "GET") {
    const result = await pool.query(
      "SELECT id, name, category, label, price, icon, description FROM products ORDER BY id",
    );
    return sendJson(response, 200, result.rows);
  }

  const productMatch = url.pathname.match(/^\/api\/products\/(\d+)$/);
  if (productMatch && request.method === "GET") {
    const result = await pool.query(
      "SELECT id, name, category, label, price, icon, description FROM products WHERE id = $1",
      [productMatch[1]],
    );
    if (!result.rows[0])
      return sendJson(response, 404, { error: "Produit introuvable" });
    return sendJson(response, 200, result.rows[0]);
  }

  if (url.pathname === "/api/health")
    return sendJson(response, 200, { status: "ok" });
  return sendJson(response, 404, { error: "Route API introuvable" });
}

function serveFile(response, pathname) {
  const requested = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.resolve(root, `.${requested}`);
  if (
    !filePath.startsWith(root) ||
    !fs.existsSync(filePath) ||
    fs.statSync(filePath).isDirectory()
  ) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return response.end("Page introuvable");
  }
  response.writeHead(200, {
    "Content-Type":
      contentTypes[path.extname(filePath)] || "application/octet-stream",
  });
  fs.createReadStream(filePath).pipe(response);
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  try {
    if (url.pathname.startsWith("/api/"))
      return await handleApi(request, response, url);
    serveFile(response, url.pathname);
  } catch (error) {
    console.error(error.message);
    sendJson(response, 503, {
      error: "Base de donnees indisponible",
      details: "Demarrez PostgreSQL avec Docker Compose.",
    });
  }
});

server.listen(port, () =>
  console.log(`Collector.shop ouvert sur http://localhost:${port}`),
);
