const main = document.getElementById("main")!;

// These projects are still in beta phase leave me alone :sob:
const projects = [
  {
    name: "zcord",
    url: "https://github.com/zyubyl/zcord",
    desc: "Python Discord API Wrapper",
    lang: "python",
  },
  {
    name: "alite",
    url: "https://github.com/zyubyl/alite",
    desc: "Async SQLite3 driver for Python.",
    lang: "rust",
  },
];

main.innerHTML = `
  <section class="hero">
    <h1>ZyubyL</h1>
    <p>Junior Software Developer</p>
  </section>
  <section class="tiles">
    ${projects
      .map(
        (p) => `
      <article class="tile" tabindex="0" aria-expanded="false">
        <h2><img class="lang" src="static/svgs/${p.lang}.svg" alt="" title="${p.lang}">${p.name}</h2>
        <p>${p.desc}</p>
        <a class="git" href="${p.url}" target="_blank" rel="noopener" aria-label="View source code on GitHub" title="View source code"></a>
      </article>
    `,
      )
      .join("\n")}
  </section>
`;

const header = document.getElementById("header")!;
const h1 = main.querySelector("h1")!;

function updateHeader() {
  header.classList.add("animated");
  header.classList.toggle(
    "visible",
    window.scrollY > h1.getBoundingClientRect().bottom,
  );
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// hovered tile becomes the first entry, expands, and stays until another is hovered;
// brief lock so the reflow under the cursor can't chain-trigger other tiles
const tiles = [...document.querySelectorAll<HTMLElement>(".tile")];
let locked = false;

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function flip(mutate: () => void) {
  if (reducedMotion) {
    mutate();
    return;
  }
  const first = new Map(tiles.map((t) => [t, t.getBoundingClientRect()]));
  mutate();
  tiles.forEach((t) => t.classList.add("fading"));
  tiles.forEach((t) => {
    const f = first.get(t)!;
    const l = t.getBoundingClientRect();
    const dx = f.left - l.left;
    const dy = f.top - l.top;
    const sx = f.width / l.width;
    const sy = f.height / l.height;
    t.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
        { transform: "none" },
      ],
      { duration: 250, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  });
  setTimeout(() => tiles.forEach((t) => t.classList.remove("fading")), 150);
}

function expand(tile: HTMLElement) {
  if (locked || tile.classList.contains("expanded")) return;
  // never collapse the tile that currently holds keyboard focus
  const focused = document.querySelector<HTMLElement>(".tile:has(:focus)");
  if (focused && focused !== tile) return;
  const prev = tiles.find((t) => t.classList.contains("expanded"));
  locked = true;
  setTimeout(() => (locked = false), prev ? 550 : 300);

  const promote = () => {
    flip(() => {
      tile.style.order = "-1";
      tile.classList.add("expanded");
      tiles.forEach((o) => o.setAttribute("aria-expanded", String(o === tile)));
    });
  };

  if (prev) {
    // phase 1: the expanded tile un-expands in place, then phase 2 grows the new one
    flip(() => {
      prev.classList.remove("expanded");
      prev.style.order = "";
      prev.setAttribute("aria-expanded", "false");
    });
    setTimeout(promote, 230);
  } else {
    promote();
  }
}

tiles.forEach((tile) => {
  if (reducedMotion) {
    // no hover reorder for reduced motion: switch happens on click / Enter
    tile.setAttribute("role", "button");
    tile.addEventListener("click", () => expand(tile));
    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter") expand(tile);
    });
  } else {
    tile.addEventListener("mouseenter", () => expand(tile));
  }
  tile.addEventListener("focusin", () => expand(tile));
});
