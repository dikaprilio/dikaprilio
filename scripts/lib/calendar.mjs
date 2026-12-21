// The portfolio reads activity-light.svg. Keep its paint and text format stable.
import { text, r, fit, doc, card } from "./kit.mjs"
export function activityCard(activity, t, mobile) {
    const W = mobile ? 400 : 800
    const weeksShown = mobile ? 26 : 53
    const cell = 11, gapC = 3, step = cell + gapC
    const days = activity?.days ?? []
    // Columns start on Sunday, like GitHub's own calendar
    const first = days.length ? new Date(days[0][0] + "T00:00:00Z").getUTCDay() : 0
    const cols = []
    days.forEach(([date, n], i) => {
        const c = Math.floor((i + first) / 7)
        ;(cols[c] ??= [])[(i + first) % 7] = { date, n }
    })
    const shown = cols.slice(-weeksShown)
    const nz = days.map((d) => d[1]).filter((n) => n > 0).sort((a, b) => a - b)
    const q = (p) => nz.length ? nz[Math.min(nz.length - 1, Math.floor(p * nz.length))] : 1
    const th = [q(0.25), q(0.5), q(0.75)]
    const lvl = (n) => (n === 0 ? -1 : n <= th[0] ? 0 : n <= th[1] ? 1 : n <= th[2] ? 2 : 3)

    const gridW = weeksShown * step - gapC
    const x0 = (W - gridW) / 2, y0 = 58
    let body = text(x0, 36, mobile ? "LAST 6 MONTHS" : "LAST 12 MONTHS", { size: 10.5, weight: 800, fill: t.blueText, tracking: 1 })
    body += text(x0 + gridW, 36, `redrawn ${activity?.updated ?? "nightly"}`, { size: 11, weight: 700, fill: t.sub, anchor: "end" })
    let lastMonth = -1
    let lastLabelCol = -9
    shown.forEach((col, ci) => {
        for (let d = 0; d < 7; d++) {
            const cellD = col?.[d]
            if (!cellD) continue
            const l = lvl(cellD.n)
            const fill = l < 0 ? t.cellEmpty : t.heat[l]
            const x = x0 + ci * step, y = y0 + d * step
            body += `<rect x="${r(x)}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="${fill}"/>`
        }
        const firstDay = col?.find(Boolean)
        if (firstDay) {
            const m = new Date(firstDay.date + "T00:00:00Z").getUTCMonth()
            if (m !== lastMonth && ci < weeksShown - 2) {
                // Skip a label that would crowd the previous one
                if (ci - lastLabelCol >= 3) {
                    lastLabelCol = ci
                    body += text(x0 + ci * step, y0 + 7 * step + 12, new Date(firstDay.date).toLocaleString("en", { month: "short", timeZone: "UTC" }), { size: 9.5, weight: 700, fill: t.sub })
                }
                lastMonth = m
            }
        }
    })
    // Pulse on the latest day
    const lastCol = shown.length - 1
    const lastRow = shown[lastCol] ? shown[lastCol].length - 1 : 0
    if (lastCol >= 0) {
        const lx = x0 + lastCol * step + cell / 2, ly = y0 + lastRow * step + cell / 2
        body += `<circle cx="${r(lx)}" cy="${r(ly)}" r="6" fill="none" stroke="${t.mint}" stroke-width="2"><animate attributeName="r" values="5;11" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.8s" repeatCount="indefinite"/></circle>`
    }

    // Numbers under the grid
    let longest = 0, cur = 0, active = 0
    for (const [, n] of days) { if (n > 0) { cur++; active++; longest = Math.max(longest, cur) } else cur = 0 }
    const top = activity?.repos?.[0]
    const blocks = [
        { v: (activity?.total ?? 0).toLocaleString("en"), l: "CONTRIBUTIONS" },
        { v: `${active}`, l: "ACTIVE DAYS" },
        { v: `${longest} days`, l: "LONGEST STREAK" },
        { v: top ? top.name : "-", l: top ? `MOST COMMITS · ${top.count}` : "MOST COMMITS" }
    ]
    const by = y0 + 7 * step + 30
    const bcols = mobile ? 2 : 4
    const bw = gridW / bcols
    blocks.forEach((b, i) => {
        const bx = x0 + (i % bcols) * bw
        const yy = by + Math.floor(i / bcols) * 58
        body += `<line x1="${r(bx)}" y1="${yy}" x2="${r(bx + bw - 14)}" y2="${yy}" stroke="${t.line}"/>`
        body += text(bx, yy + 30, b.v, { size: fit(b.v, 22, 800, bw - 18), weight: 800, fill: t.ink, tracking: -0.4 })
        body += text(bx, yy + 48, b.l, { size: fit(b.l, 10, 800, bw - 18, 7.5, 0.8), weight: 800, fill: t.blueText, tracking: 0.8 })
    })
    const H = by + Math.ceil(blocks.length / bcols) * 58 + 10
    return doc({
        w: W, h: H,
        title: `Version history: ${blocks.map((b) => `${b.v} ${b.l.toLowerCase()}`).join(", ")}, drawn from public GitHub activity every night`,
        body: card(0, 0, W, H, t, 22) + body
    })
}
