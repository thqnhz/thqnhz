// src/main.ts
var main = document.getElementById("main");
var projects = [
  {
    name: "zcord",
    url: "https://github.com/zyubyl/zcord",
    desc: "Python Discord API Wrapper",
    lang: "python"
  },
  {
    name: "alite",
    url: "https://github.com/zyubyl/alite",
    desc: "Async SQLite3 driver for Python.",
    lang: "rust"
  },
  {
    name: "ytt-maker",
    url: "https://github.com/thqnhz/ytt-maker",
    desc: "YouTube TimedText editor.",
    lang: "rust"
  },
  {
    name: "random-word-api",
    url: "https://github.com/thqnhz/random-word-api",
    desc: "Self-hostable random word API.",
    lang: "typescript"
  }
];
main.innerHTML = `
  <section class="hero">
    <h1><span class="accent">Z</span>yubyL</h1>
    <p>Junior Software Developer</p>
  </section>
  <section class="tiles">
    ${projects.map((p, i) => `
      <article class="tile" tabindex="0" role="button" aria-pressed="false" style="--i: ${i}">
        <h2><img class="lang" src="static/svgs/${p.lang}.svg" alt="" title="${p.lang}">${p.name}</h2>
        <p>${p.desc}</p>
        <a class="git" href="${p.url}" target="_blank" rel="noopener" aria-label="View source code on GitHub" title="View source code"></a>
      </article>
    `).join(`
`)}
  </section>
`;
var header = document.getElementById("header");
var h1 = main.querySelector("h1");
function updateHeader() {
  header.classList.add("animated");
  header.classList.toggle("visible", window.scrollY > h1.getBoundingClientRect().bottom);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
var tiles = [...document.querySelectorAll(".tile")];
var reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function pin(tile) {
  const wasPinned = tile.classList.contains("pinned");
  tiles.forEach((t) => {
    t.classList.toggle("pinned", !wasPinned && t === tile);
    t.setAttribute("aria-pressed", String(!wasPinned && t === tile));
  });
}
function unpinAll() {
  tiles.forEach((t) => {
    t.classList.remove("pinned");
    t.setAttribute("aria-pressed", "false");
  });
}
tiles.forEach((tile) => {
  tile.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest(".git"))
      return;
    pin(tile);
  });
  tile.addEventListener("keydown", (e) => {
    if (e.key === "Enter")
      pin(tile);
  });
  if (!reducedMotion) {
    tile.addEventListener("focusin", () => tile.classList.add("hover"));
    tile.addEventListener("focusout", () => tile.classList.remove("hover"));
  }
});
document.addEventListener("click", (e) => {
  if (e.target instanceof Element && !e.target.closest(".tile"))
    unpinAll();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    unpinAll();
});
