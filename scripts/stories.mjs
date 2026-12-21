// Every strip is one link on GitHub. All motion lives inside the SVG and
// each still is independently legible when the viewer disables animation.
import { doc, text, icon, icons } from "./lib/kit.mjs"
import { image } from "./hero.mjs"

const ink = "#112f43",
  white = "#fff"
const at = (x, y, body, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
const move = (cls, body, delay = 0) =>
  `<g class="${cls}" style="animation-delay:-${delay}s">${body}</g>`
const rect = (x, y, w, h, r, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const words = (x, y, str, size, fill = ink, weight = 800, anchor = "start") =>
  text(x, y, str, {
    size,
    fill,
    weight,
    tracking: -size * (size > 28 ? 0.055 : 0.025),
    anchor,
  })
const glint = (x, y, k, color = white, d = 0) =>
  at(
    x,
    y,
    move(
      "light",
      `<path fill="${color}" d="M0 -13Q1 -1 12 0Q1 1 0 13Q-1 1 -12 0Q-1 -1 0 -13"/>`,
      d,
    ),
    k,
  )
const route = (d, color) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="4 9" stroke-linecap="round" class="route"/>`
const css = `
@keyframes pop{0%,72%,100%{transform:translateY(6px)}36%{transform:translateY(-12px)}}
@keyframes fly{0%,100%{transform:translate(-9px,6px) rotate(-5deg)}50%{transform:translate(11px,-7px) rotate(8deg)}}
@keyframes bob{0%,100%{transform:translateY(3px)}50%{transform:translateY(-7px)}}
@keyframes glint{50%{transform:scale(.54) rotate(30deg);opacity:.35}}
@keyframes route{to{stroke-dashoffset:-52}}
@keyframes wave{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg) translateY(-5px)}}
@keyframes card{0%,100%{transform:translateY(6px) rotate(2deg)}50%{transform:translateY(-4px) rotate(-2deg)}}
@media(prefers-reduced-motion:no-preference){
 .pop{animation:pop 5.25s ease-in-out infinite}
 .fly{animation:fly 4.3s ease-in-out infinite}
 .float{animation:bob 4s ease-in-out infinite}
 .wave{animation:wave 4.2s ease-in-out infinite}
 .light{animation:glint 2.7s ease-in-out infinite}
 .route{animation:route 2.5s linear infinite}
 .paper{animation:card 5s ease-in-out infinite}
}`
function panel(w, h, bg, body, title, defs = "") {
  const edge = 26
  const link = at(
    w - 42,
    41,
    `<circle r="20" fill="white" fill-opacity=".94"/><path d="M-6 6 6-6M-5-6H6V5" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  )
  return doc({
    w,
    h,
    title,
    css,
    weights: [700, 800],
    defs: `<clipPath id="pane">${rect(0, 0, w, h, edge, white)}</clipPath>${defs}`,
    body: `<g clip-path="url(#pane)">${rect(0, 0, w, h, 0, bg)}${body}${link}</g>`,
  })
}
const gradient = (a, b) =>
  `<linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
export function story(slug, m) {
  const w = m ? 400 : 900,
    x = m ? 26 : 48
  switch (slug) {
    case "projects": {
      const h = m ? 305 : 252
      const back =
        '<path d="M-145-53Q-145-66-131-66H-67Q-56-66-48-55L-35-41H130Q145-41 145-27V71H-145Z" fill="url(#back)" stroke="#0479ce" stroke-width="2"/>'
      const prints = ["arcade", "omongin", "dunk"]
        .map((name, i) => {
          const print =
            rect(-88, -61, 176, 122, 10, "white") +
            image(
              "work-" + name + ".jpg",
              -83,
              -55,
              166,
              109,
              'clip-path="url(#preview)"',
            )
          return at(
            [-107, 97, 0][i],
            [-27, -22, -42][i],
            `<g transform="rotate(${[-15, 13, -4][i]})" filter="url(#drop)">${move("pop", print, i * 1.75)}</g>`,
          )
        })
        .join("")
      const front =
        '<path d="M-159 3Q-161-10-144-10H-48Q-35-10-28-19L-20-27Q-12-34 2-34H144Q161-34 159-18L145 86Q143 101 126 101H-126Q-143 101-145 86Z" fill="url(#front)" stroke="#b4eaff" stroke-width="2"/><path d="M-151 1H-48Q-30 1-20-10L-12-18Q-6-23 5-23H147" fill="none" stroke="white" opacity=".28" stroke-width="2"/>'
      const star = at(
        0,
        37,
        Array.from(
          { length: 4 },
          (_, i) =>
            `<path d="M0-24V24" transform="rotate(${i * 45})" stroke="#befde2" stroke-width="6" stroke-linecap="round"/>`,
        ).join(""),
      )
      const folder = at(
        m ? 200 : 638,
        m ? 194 : 135,
        '<ellipse cx="0" cy="96" rx="147" ry="10" fill="#719ac7" opacity=".23" filter="url(#blur)"/>' +
          back +
          prints +
          front +
          star,
        m ? 0.83 : 0.94,
      )
      const defs =
        gradient("#bfebff", "#f2fff8") +
        `
   <clipPath id="preview"><rect x="-83" y="-55" width="166" height="109" rx="6"/></clipPath>
   <filter id="drop" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#072858" flood-opacity=".26"/></filter>
   <filter id="blur"><feGaussianBlur stdDeviation="5"/></filter>
   <linearGradient id="back" x2=".2" y2="1"><stop stop-color="#3fbaff"/><stop offset="1" stop-color="#0060c7"/></linearGradient>
   <linearGradient id="front" x2=".1" y2="1"><stop stop-color="#9be6ff"/><stop offset=".18" stop-color="#59c6ff"/><stop offset=".8" stop-color="#1587ee"/><stop offset="1" stop-color="#1874e2"/></linearGradient>`
      return panel(
        w,
        h,
        "url(#wash)",
        folder +
          glint(m ? 39 : 395, m ? 208 : 56, 1.1, white, 1) +
          glint(w * 0.89, h * 0.79, 0.68, "#229ee7") +
          glint(w * 0.94, h * 0.59, 1.12, white, 0.4) +
          words(x, m ? 61 : 143, "View projects", m ? 37 : 56),
        "View projects",
        defs,
      )
    }
    case "postcard": {
      const h = m ? 302 : 232
      const path = m
        ? "M-12 156Q99 78 127 132C158 190 59 185 95 146S175 123 226 115"
        : "M-10 220Q86 118 218 175T425 141Q465 106 411 125T493 168L535 99"
      const plane = at(
        m ? 214 : 545,
        m ? 111 : 78,
        move(
          "fly",
          '<path d="M-43-17 50-41 10 31-11 9-30 28-27-3Z" fill="#117f7a"/><path d="M-43-17 50-41-27-3Z" fill="#3db9a1"/><path d="M-27-3 50-41-16 7-30 28Z" fill="#003e49"/>',
        ),
        m ? 0.69 : 0.92,
      )
      const stack = [6, 9, 14]
        .map((id, i) => {
          const print =
            rect(-61, -82, 122, 166, 4, "#fffdf6") +
            image("print-" + id + ".jpg", -54, -75, 108, 142) +
            rect(-16, 73, 32, 2, 1, "#d8e4ed")
          return at(
            [-81, 87, 0][i],
            [4, 0, -3][i],
            `<g transform="rotate(${[-16, 15, -4][i]})" filter="url(#shade)">${move("paper", print, i * 0.86)}</g>`,
          )
        })
        .join("")
      const prints = at(m ? 245 : 718, m ? 238 : 145, stack, m ? 0.8 : 0.91)
      return panel(
        w,
        h,
        "url(#wash)",
        route(path, "#619fbe") +
          prints +
          plane +
          words(x, m ? 57 : 100, "Leave me a postcard", m ? 29 : 45) +
          glint(m ? 42 : 480, m ? 213 : 56, 1.2, white, 0.9),
        "Leave me a postcard",
        gradient("#bbdfff", "#f5fffa") +
          '<filter id="shade" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="1" dy="5" stdDeviation="6" flood-color="#004776" flood-opacity=".22"/></filter>',
      )
    }
    default:
      throw new Error("Unknown artwork " + slug)
  }
}

export function tools(m) {
  const ids = [
    "typescript",
    "nextdotjs",
    "react",
    "threedotjs",
    "figma",
    "postgresql",
    "python",
    "fastify",
    "supabase",
    "tailwindcss",
    "git",
    "githubactions",
  ]
  const w = m ? 400 : 900,
    h = m ? 195 : 112,
    columns = m ? 6 : 12
  const colors = [
    "#2366ba",
    "#102639",
    "#0a769f",
    "#173e45",
    "#ae50cf",
    "#245580",
    "#3676ae",
    "#0e2642",
    "#007354",
    "#008bab",
    "#dd431b",
    "#1556bd",
  ]
  const tiles = ids
    .map((slug, i) =>
      at(
        (((i % columns) + 0.5) * (w - 30)) / columns + 15,
        (m ? 48 : 42) + Math.floor(i / columns) * 86,
        move("float", icon(slug, -17, -17, 34, colors[i]), i * 0.24) +
          words(
            0,
            38,
            icons[slug].title === "GitHub Actions"
              ? "Actions"
              : icons[slug].title,
            m ? 10 : 11,
            ink,
            700,
            "middle",
          ),
      ),
    )
    .join("")
  return doc({
    w,
    h,
    css,
    body: rect(0, 0, w, h, 22, "#f2f9f9") + tiles,
    title: "Tools I use",
    weights: [700],
  })
}

export function contact(label, m) {
  const w = m ? 144 : 276,
    h = m ? 113 : 76
  const id = label.toLowerCase()
  const [start, end] = {
    linkedin: ["#e4f7ff", "#bee5ff"],
    instagram: ["#ffddfb", "#ffe6d0"],
    email: ["#defff2", "#bff1e5"],
  }[id]
  const mark =
    id === "linkedin"
      ? image("linkedin.png", -19, -19, 38, 38)
      : id === "instagram"
        ? icon("instagram", -16, -16, 32, "url(#social)")
        : '<path d="M-17-10 0 3 17-10V12H-17Z" fill="#fff"/><path d="M-17 12V-9L0 4 17-9V12" fill="none" stroke="#168067" stroke-width="4" stroke-linejoin="round"/>'
  const body =
    rect(0, 0, w, h, m ? 24 : 38, "url(#wash)") +
    `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="${m ? 23 : 36}" fill="none" stroke="white" stroke-opacity=".68" stroke-width="2"/>` +
    at(
      m ? 72 : 44,
      m ? 41 : 38,
      move("wave", mark, id === "email" ? 2 : id === "linkedin" ? 1 : 0),
    ) +
    words(
      m ? 72 : 78,
      m ? 91 : 46,
      label,
      m ? 21 : 24,
      ink,
      800,
      m ? "middle" : "start",
    ) +
    at(
      m ? 118 : 233,
      m ? 23 : 38,
      '<path d="M-6 6 6-6M-5-6H6V5" fill="none" stroke="#154360" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
      m ? 0.84 : 1.14,
    )
  return doc({
    w,
    h,
    body,
    title: label,
    css,
    weights: [800],
    defs:
      gradient(start, end) +
      '<linearGradient id="social" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#7223dc"/><stop offset=".51" stop-color="#d7026b"/><stop offset="1" stop-color="#fa7817"/></linearGradient>',
  })
}
