import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";

const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 3000);
const indexPath = fileURLToPath(new URL("./index.html", import.meta.url));

const server = createServer((request, response) => {
  if (request.url !== "/" && request.url !== "/index.html") {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found\n");
    return;
  }

  const { size } = statSync(indexPath);
  response.writeHead(200, {
    "Content-Length": size,
    "Content-Type": "text/html; charset=utf-8",
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  createReadStream(indexPath).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Summer is running at http://${host}:${port}`);
});
