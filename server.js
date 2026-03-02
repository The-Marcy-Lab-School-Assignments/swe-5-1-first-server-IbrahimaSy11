const http = require("node:http");

const server = http.createServer((req, res) => {
  const method = req.method;
  const url = req.url;

  const ts = new Date().toISOString();
  console.log(`${method} ${url} ${ts}`);

  const { pathname, searchParams } = new URL(url, "http://localhost:8080");

  if (method === "GET" && pathname === "/") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Welcome to my server!");
    return;
  }

  if (method === "GET" && pathname === "/api/joke") {
    const body = JSON.stringify({
      setup: "Why did the computer take a nap?",
      punchline: "It needed to reboot.",
    });

    res.writeHead(200, { "content-type": "application/json" });
    res.end(body);
    return;
  }

  if (method === "GET" && pathname === "/api/rollDie") {
    const q = parseInt(searchParams.get("quantity"), 10);

    let amount = 1;
    if (Number.isInteger(q) && q > 0) {
      amount = q;
    }

    const rolls = Array.from({ length: amount }, () => {
      return Math.floor(Math.random() * 6) + 1;
    });

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ rolls }));
    return;
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(8080, () => {
  console.log("Server listening on http://localhost:8080");
});