import { doc, text, r } from "./lib/kit.mjs"
import { image } from "./hero.mjs"

// Align each week on Sunday. Blank cells before/after the data stay empty.
export function garden(activity, mobile) {
  const width = mobile ? 400 : 900,
    height = mobile ? 460 : 500
  const weeks = mobile ? 26 : 53
  const left = mobile ? 32 : 75
  const gap = (width - 2 * left) / weeks
  const top = mobile ? 196 : 219
  const columns = []
  for (const [date, count] of activity.days) {
    const weekday = new Date(date + "T00:00:00Z").getUTCDay()
    if (!columns.length || weekday === 0) columns.push([])
    columns.at(-1)[weekday] = { date, count }
  }
  const shown = columns.slice(-weeks)
  const days = shown.flat()
  let total = 0,
    active = 0,
    longest = 0,
    run = 0
  for (const { count } of days) {
    total += count
    if (count) {
      active++
      longest = Math.max(longest, ++run)
    } else run = 0
  }
  const counts = days
    .map((d) => d.count)
    .filter(Boolean)
    .sort((a, b) => a - b)
  const cutoffs = [0.25, 0.5, 0.75].map(
    (p) => counts[Math.floor(counts.length * p)],
  )
  const title = mobile ? "Six months in bloom." : "A year in bloom."
  const label = (x, y, str, size, weight = 700, anchor = "start") =>
    text(x, y, str, {
      size,
      weight,
      anchor,
      fill: "#fff",
      tracking: -size * (size > 20 ? 0.05 : 0.02),
    })
  const petals = (n, rx, ry, offset) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<ellipse cx="0" cy="-${offset}" rx="${rx}" ry="${ry}" transform="rotate(${(i * 360) / n})"/>`,
    ).join("")
  const defs = `<clipPath id="meadow"><rect width="${width}" height="${height}" rx="26"/></clipPath>
    <linearGradient id="blue" x2="0" y2="1"><stop stop-color="#0050a6" stop-opacity=".3"/><stop offset=".72" stop-color="#004394" stop-opacity=".62"/><stop offset=".86" stop-color="#003578" stop-opacity="0"/></linearGradient>
    <circle id="b0" r="1.4" fill="#c9e9ff" opacity=".64"/>
    <path id="b1" d="M0 -5.8Q1 -1 5.8 0Q1 1 0 5.8Q-1 1 -5.8 0Q-1 -1 0 -5.8" fill="#dbff91"/>
    <g id="b2" fill="#79ffdf">${petals(5, 2, 2.2, 3.4)}</g>
    <g id="b3" fill="#bbe4ff">${petals(6, 1.3, 2.7, 3.1)}</g>
    <path id="b4" d="M0 -6.4 1.4 -3 4.6 -4.6 3 -1.4 6.4 0 3 1.4 4.6 4.6 1.4 3 0 6.4 -1.4 3 -4.6 4.6 -3 1.4 -6.4 0 -3 -1.4 -4.6 -4.6 -1.4 -3Z" fill="#ffc9f8"/>`
  let body = mobile
    ? image("field-mobile.jpg", 0, -304, 400, 764)
    : image("field.jpg", 0, -30, 900, 562)
  body += `<rect width="${width}" height="${height}" fill="url(#blue)"/>`
  body += label(left, mobile ? 65 : 100, title, mobile ? 32 : 49, 800)
  body += label(
    mobile ? left : width - left,
    mobile ? 92 : 97,
    "Updated " + activity.updated,
    13,
    700,
    mobile ? "start" : "end",
  )
  const metrics = [
    [
      (mobile ? total : activity.total).toLocaleString("en-US"),
      "contributions",
    ],
    [active, "active days"],
    [longest + " days", "longest streak"],
  ]
  metrics.forEach(([value, caption], i) => {
    const x = left + (mobile ? 115 : 201) * i
    body += label(x, mobile ? 144 : 162, value, mobile ? 25 : 34, 800)
    body += label(x, mobile ? 166 : 185, caption, mobile ? 12 : 15)
  })
  let nextLabel = 0
  shown.forEach((week, i) => {
    const x = left + gap * (i + 0.5)
    week.forEach(({ date, count }, j) => {
      const tier = count ? 1 + cutoffs.filter((c) => count > c).length : 0
      const mark = `<use xlink:href="#b${tier}"/>`
      const petal =
        tier === 4
          ? `<g class="flower" style="animation-delay:${r(i * 0.065 + j * 0.09)}s">${mark}</g>`
          : mark
      body += `<g transform="translate(${r(x)} ${r(top + j * gap)})">${petal}</g>`
      if (date.endsWith("-01") && i >= nextLabel && i < weeks - 1) {
        const month = new Date(date).toLocaleString("en-US", {
          month: "short",
          timeZone: "UTC",
        })
        body += label(x, top + gap * 7 + 12, month, 12, 700, "middle")
        nextLabel = i + 3
      }
    })
  })
  return doc({
    w: width,
    h: height,
    title,
    weights: [700, 800],
    defs,
    css: `@keyframes bloom{0%,25%,100%{transform:scale(1)}12%{transform:scale(1.17) rotate(24deg)}}
      @media(prefers-reduced-motion:no-preference){.flower{animation:bloom 6.8s ease-in-out infinite}}`,
    body: `<g clip-path="url(#meadow)">${body}</g>`,
  })
}
