const rebuild = Bun.spawn(
  ["bun", "build", "src/main.ts", "--outfile", "docs/bundle.js"],
  {
    stdout: "inherit",
    stderr: "inherit",
  },
);
await rebuild.exited;

Bun.serve({
  port: 3000,
  async fetch(req) {
    const path =
      new URL(req.url).pathname === "/"
        ? "/index.html"
        : new URL(req.url).pathname;
    const file = Bun.file(`docs${path}`);
    if (await file.exists()) return new Response(file);
    return new Response("Not found", { status: 404 });
  },
});
console.log("http://localhost:3000");

const watcher = Bun.spawn(
  ["bun", "build", "src/main.ts", "--outfile", "docs/bundle.js", "--watch"],
  {
    stdout: "inherit",
    stderr: "inherit",
  },
);
await watcher.exited;
export {};
