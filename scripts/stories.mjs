// Every strip is one link on GitHub. All motion lives inside the SVG and
// each still is independently legible when the viewer disables animation.
import { doc, text, icon, icons, measure } from "./lib/kit.mjs"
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
function panel(w, h, bg, body, title, defs = "", motion = "") {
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
    css: css + motion,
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

// The slate pivots at its hinge while Kopi gently rocks behind it.
export function bio(m, intro) {
  const w = m ? 400 : 900,
    x = m ? 26 : 48,
    size = m ? 20 : 23
  // Keep the school name and the last phrase together at narrow widths.
  const lines = []
  for (const part of intro.body.split(/(IPB University|after class\.)/)) {
    const chunks =
      part === "IPB University" || part === "after class."
        ? [part]
        : part.trim().split(/\s+/).filter(Boolean)
    for (const word of chunks) {
      const line = lines.length ? lines.at(-1) + " " + word : word
      if (
        !lines.length ||
        measure(line, size, 700, -size * 0.025) > (m ? 350 : 495)
      )
        lines.push(word)
      else lines[lines.length - 1] = line
    }
  }
  const base = m ? 110 : 121
  const bottom = base + (lines.length - 1) * size * 1.36
  const h = Math.ceil(bottom + (m ? 201 : 49))
  const title = words(x, m ? 62 : 77, intro.title, m ? 39 : 48)
  const underline = `<path d="M${x + (m ? 114 : 140)} ${m ? 74 : 90}q45 -8 ${m ? 77 : 94} -5" fill="none" stroke="#57c9ab" stroke-width="5" stroke-linecap="round"/>`
  const copy = lines
    .map((s, i) => {
      const y = base + i * size * 1.36
      return words(x, y, s, size, ink, 700).replace(
        "Omongin",
        '<tspan fill="#1461b9" font-weight="800">Omongin</tspan>',
      )
    })
    .join("")
  const stripes = Array.from({ length: 4 }, (_, i) =>
    at(8 + i * 26, 0, '<path d="M0 0H11L22 14H11Z" fill="#fffcf3"/>'),
  ).join("")
  const slate =
    rect(0, 0, 116, 84, 9, "#123650") +
    rect(3, 20, 110, 60, 5, "#23506b") +
    stripes +
    '<path d="M13 40H103M13 60H103M45 40V75M76 40V75" fill="none" stroke="white" stroke-width="2" opacity=".83"/>' +
    move(
      "clap",
      rect(0, -15, 116, 15, 3, "#123650") +
        at(116, -15, '<g transform="scale(-1 1)">' + stripes + "</g>"),
    ) +
    '<path d="M0 13V-8Q0-15 7-15L26 5V13Z" fill="#40799b"/><circle cx="7" cy="-5" r="3.3" fill="white"/>'
  const art = at(
    m ? 213 : 725,
    h,
    move("wave", image("kopi.png", -102, -221, 210, 270)) +
      at(-134, -82, '<g transform="rotate(-9)">' + slate + "</g>", 0.91) +
      glint(-119, -155, 0.92, "#efb32a") +
      glint(103, -93, 0.7, "#3bb999", 1.4),
    m ? 0.84 : 1,
  )
  return panel(
    w,
    h,
    "url(#wash)",
    title + underline + copy + art,
    intro.title + " " + intro.body,
    gradient("#fff7df", "#fffdf6"),
    `@keyframes clap{0%,45%,100%{transform:rotate(-18deg)}51%,57%{transform:rotate(0)}64%{transform:rotate(-20deg)}}
@media(prefers-reduced-motion:no-preference){ .clap{animation:clap 4.6s ease-in-out infinite;transform-origin:7px -5px}}`,
  )
}

const navigationMarks = {
  portfolio:
    '<rect x="-20" y="-16" width="40" height="32" rx="7" fill="#197cce"/><path d="M-16-5H16V8Q16 12 12 12H-12Q-16 12-16 8Z" fill="#ecf9ff"/><circle cx="-12" cy="-10" r="2" fill="white"/><circle cx="-5" cy="-10" r="2" fill="#a9ffda"/><path d="M-15 10-6 0 0 7 6 2 15 12H-13Z" fill="#62bb88"/>',
  activity:
    '<g fill="#13856b">' +
    Array.from(
      { length: 6 },
      (_, i) =>
        '<ellipse rx="7" ry="11" cy="-10" transform="rotate(' + i * 60 + ')"/>',
    ).join("") +
    '</g><circle r="7" fill="#ffdf74"/>',
  experience:
    '<rect x="-8" y="-18" width="16" height="13" rx="4" fill="none" stroke="#573e98" stroke-width="4"/><rect x="-20" y="-11" width="40" height="28" rx="6" fill="#6d54bb"/><rect x="-20" y="-12" width="40" height="17" rx="6" fill="#9177d8"/><rect x="-4" y="0" width="8" height="9" rx="2" fill="#ffe8a1"/>',
}

export function button(label, m) {
  const w = m ? 144 : 276,
    h = m ? 113 : 76
  const id = label.toLowerCase()
  const [start, end] = {
    portfolio: ["#e7f7ff", "#bee3ff"],
    activity: ["#edfff7", "#bff3df"],
    experience: ["#f4efff", "#e0d6ff"],
    linkedin: ["#e4f7ff", "#bee5ff"],
    instagram: ["#ffddfb", "#ffe6d0"],
    email: ["#defff2", "#bff1e5"],
  }[id]
  const mark =
    navigationMarks[id] ??
    (id === "linkedin"
      ? image("linkedin.png", -19, -19, 38, 38)
      : id === "instagram"
        ? icon("instagram", -16, -16, 32, "url(#social)")
        : '<path d="M-17-10 0 3 17-10V12H-17Z" fill="#fff"/><path d="M-17 12V-9L0 4 17-9V12" fill="none" stroke="#168067" stroke-width="4" stroke-linejoin="round"/>')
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
      m ? (label === "Experience" ? 19 : 21) : label === "Experience" ? 22 : 24,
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
