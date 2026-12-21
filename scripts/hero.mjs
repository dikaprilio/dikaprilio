// The same composition as the portfolio. Keep the name in the clear sky,
// with space above for the whale and below for Kopi.
import { readFileSync } from "node:fs"
import { doc, measure, text } from "./lib/kit.mjs"
import { profile } from "./data/profile.mjs"

export function image(file, x, y, width, height, extra = "") {
  const type = file.endsWith(".jpg") ? "jpeg" : "png"
  const src = readFileSync(
    new URL("data/scenes/" + file, import.meta.url),
  ).toString("base64")
  return `<image x="${x}" y="${y}" width="${width}" height="${height}" ${extra} xlink:href="data:image/${type};base64,${src}"/>`
}

export function hero(mobile = false, social = false) {
  const w = mobile ? 400 : 1200,
    h = mobile ? 505 : 630
  const [first, last] = profile.displayName.split(" ")
  const size = mobile ? 50 : 128,
    tracking = -0.064 * size
  const font = { size, tracking, weight: 800, fill: "#fff" }
  const baseline = mobile ? 160 : 275
  const width = (word) => measure(word, size, 800, tracking)
  const space = size * 1.22
  const left = (w - width(first) - space - width(last + ".")) / 2
  const head = left + width(first) + size * 0.085
  const titleX = left + width(first) + space
  const end = titleX + width(last)
  const mint = "#a5ffe0"
  const bg = mobile
    ? image("valley-mobile.jpg", 0, -192, 400, 807)
    : image("valley-desktop.jpg", 0, -74, 1200, 734)
  const body = `<g clip-path="url(#window)">
    ${bg}
    <ellipse cx="50%" cy="42%" rx="55%" ry="36%" fill="url(#air)"/>
    ${text(left, baseline, first, font)}
    <g transform="translate(${head} ${baseline - size * 0.91}) rotate(-7 ${size / 2} ${size / 2})">
      <svg width="${size * 1.06}" height="${size * 1.06}" viewBox="0 0 160 160" overflow="hidden">
        ${image("voxel.png", -960, 0, 1440, 320, 'class="head"')}
      </svg>
    </g>
    ${text(titleX, baseline, last, font)}
    ${text(end + size * 0.05, baseline, ".", { ...font, fill: mint })}
    <g transform="translate(${end + size * 0.13} ${baseline - size * 0.85}) scale(${size / 180})">
      <path d="M0 32 9 0M25 43Q38 21 61 8M44 62 92 49" fill="none" stroke="${mint}" stroke-width="8" stroke-linecap="round"/>
    </g>
    ${text(w / 2, baseline + size * 0.64, profile.role, { size: mobile ? 18 : 35, weight: 700, anchor: "middle", tracking: mobile ? -0.5 : -1, fill: "#fff" })}
  </g>`
  return doc({
    w,
    h,
    body,
    title: profile.displayName + " · " + profile.role,
    weights: [700, 800],
    css: social
      ? ""
      : "@media(prefers-reduced-motion:no-preference){.head{animation:blink 5.8s steps(1,end) infinite}}@keyframes blink{0%,98%{transform:none}98.1%,99.9%{transform:translateY(-160px)}}",
    defs: `<clipPath id="window"><rect width="${w}" height="${h}" rx="${social ? 0 : mobile ? 24 : 40}"/></clipPath>
    <radialGradient id="air"><stop stop-color="#0051af" stop-opacity=".44"/><stop offset="1" stop-color="#0051af" stop-opacity="0"/></radialGradient>`,
  })
}
