import app from "../.output/server/index.mjs";
import { brotliCompressSync } from "node:zlib";
import { resolve, sep } from "node:path";

const root = resolve(".output/public");

// Serve the built text assets with the transfer compression normally provided by a CDN.
const assets = new Map();
for (const name of new Bun.Glob("assets/*.{js,css}").scanSync(root)) {
  const path = resolve(root, name);
  assets.set(path, brotliCompressSync(await Bun.file(path).arrayBuffer()));
}

function compress(request, response, compressed) {
  const type = response.headers.get("content-type") ?? "";
  if (!response.body || !/^(text\/|application\/(javascript|json))/.test(type)) return response;
  const headers = new Headers(response.headers);
  headers.append("Vary", "Accept-Encoding");
  const encodings = request.headers
    .get("accept-encoding")
    ?.split(",")
    .map((s) => s.trim());
  if (compressed && encodings?.includes("br")) {
    headers.delete("content-length");
    headers.set("Content-Encoding", "br");
    return new Response(compressed, { headers });
  }
  if (!encodings?.includes("gzip") || headers.has("content-encoding")) {
    return new Response(response.body, { status: response.status, headers });
  }
  headers.delete("content-length");
  headers.set("Content-Encoding", "gzip");
  return new Response(response.body.pipeThrough(new CompressionStream("gzip")), {
    status: response.status,
    headers,
  });
}

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: Number(process.env.PORT || 4173),
  async fetch(request) {
    const pathname = new URL(request.url).pathname;
    const path = resolve(root, "." + pathname);
    if (path.startsWith(root + sep) && !pathname.endsWith("/")) {
      const file = Bun.file(path);
      if (await file.exists()) return compress(request, new Response(file), assets.get(path));
    }
    const response = await app.fetch(
      request,
      {},
      {
        waitUntil(promise) {
          promise.catch(console.error);
        },
      },
    );
    return compress(request, response);
  },
});
console.log("Preview at", server.url.href);
