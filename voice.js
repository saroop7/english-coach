// Measures how a known sentence was said: word timing, stress, pauses, melody and speed.
// Input: 16 kHz mono samples and an accent line such as "*Thank* you | for your *time*."
// It finds each word by matching sound types (vowel, hiss, stop…) to the recording,
// then compares how strong each word was. It does not judge single sounds.
(root => {
  const SR = 16000, HOP = 160, WIN = 400

  // ---- spelling to rough sound types: V vowel, N soft consonant, F hiss, Z buzzing hiss, P stop, H breath
  const FIX = {
    would: 'NVP', should: 'FVP', could: 'PVP', the: 'ZV', of: 'VZ', is: 'VZ', his: 'HVZ', was: 'NVZ', one: 'NVN', two: 'PV', our: 'V', hour: 'V', people: 'PVPVN', business: 'PVZNVF', businesses: 'PVZNVFVZ',
    every: 'VZNV', idea: 'VPVV', there: 'ZV', their: 'ZV', they: 'ZV', this: 'ZVF', that: 'ZVP', these: 'ZVZ', than: 'ZVN', then: 'ZVN', other: 'VZV', brother: 'PNVZV', weather: 'NVZV', together: 'PVPVZV', smoother: 'FNVZV',
    schedule: 'FPVPVN', comfortable: 'PVNFPVPVN', city: 'FVPV', asked: 'VFP', clients: 'PNVVNPF', client: 'PNVVNP', really: 'NVNV', real: 'NVN', reply: 'NVPNV', review: 'NVZNV', overwhelm: 'VZVNVNN', average: 'VZNVF', wednesday: 'NVNZPV',
    photography: 'FVPVPNVFV', necessary: 'NVFVFVNV', competitors: 'PVNPVPVPVZ', opportunity: 'VPVPVNVPV', strategy: 'FPNVPVFV', area: 'VNVV', value: 'ZVNNV', use: 'NVZ', used: 'NVZP', easy: 'VZV', busy: 'PVZV', design: 'PVZVN', designed: 'PVZVNP',
    present: 'PNVZVNP', presented: 'PNVZVNPVP', prices: 'PNVFVZ', goes: 'PVZ', does: 'PVZ', has: 'HVZ', as: 'VZ', whose: 'HVZ', who: 'HV', whole: 'HVN', where: 'NV', four: 'FV', eight: 'VP', quarter: 'PNVPV', issue: 'VFV', sure: 'FV', session: 'FVFVN', sessions: 'FVFVNZ',
    yours: 'NVZ', your: 'NV', you: 'NV', here: 'HV', heres: 'HVZ', lets: 'NVPF', its: 'VPF', im: 'VN', thats: 'ZVPF', ill: 'VN', dont: 'PVNP', were: 'NV', before: 'PVFV', give: 'PVZ', live: 'NVZ', leave: 'NVZ', create: 'PNVVP', trust: 'PNVFP', itself: 'VPFVNF', project: 'PNVFVPP', truth: 'PNVF', enough: 'VNVF', described: 'PVFPNVPP',
    improved: 'VNPNVZP', closed: 'PNVZP', signed: 'FVNP', learned: 'NVNP', called: 'PVNP', calls: 'PVNZ', costs: 'PVFPF', facts: 'FVPPF', results: 'NVZVNPF', rules: 'NVNZ', sales: 'FVNZ', tools: 'PVNZ', teams: 'PVNZ', things: 'FVNZ', shoes: 'FV Z'.replace(' ', ''), remarkable: 'NVNVPVPVN', profile: 'PNVFVN', reliable: 'NVNVVPVN', loyal: 'NVVN', questions: 'PNVFVNZ', visitors: 'ZVZVPVZ', visit: 'ZVZVP', service: 'FVZVF', comprehensive: 'PVNPNVHVNFVZ', simple: 'FVNPVN'
  }
  const phones = word => {
    const w = word.toLowerCase().replace(/[^a-z]/g, '')
    if (FIX[w]) return FIX[w]
    let o = '', i = 0
    const isV = c => 'aeiou'.includes(c || '-')
    let s = w.replace(/gg/g, 'k').replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/([bcdfgklmnprstz])\1/g, '$1')
    let tail = ''
    if (/[^aeiou]ed$/.test(s) && /[aeiouy].*ed$/.test(s)) { tail = /[td]ed$/.test(s) ? 'VP' : 'P'; s = s.slice(0, -2) }
    else if (/(s|x|z|ch|sh|c|g)es$/.test(s)) { tail = 'VZ'; s = s.slice(0, -2) }
    else if (/[^aeious]es$/.test(s) && /[aeiouy].*es$/.test(s)) { tail = 'Z'; s = s.slice(0, -2) }
    else if (/[bcdfgkmnpstz]le$/.test(s)) { tail = 'VN'; s = s.slice(0, -2) }
    else if (/[^aeiou]e$/.test(s) && /[aeiouy].*e$/.test(s)) s = s.slice(0, -1)
    while (i < s.length) {
      const c = s[i], n = s[i + 1], r = s.slice(i)
      if (/^(tion|sion|cian)/.test(r)) { o += 'FVN'; i += 4 }
      else if (/^ture?/.test(r) && i) { o += 'FV'; i += r.startsWith('ture') ? 4 : 3 }
      else if (/^igh/.test(r)) { o += 'V'; i += 3 }
      else if (isV(c) || (c === 'y' && i)) { let k = i + 1; while (isV(s[k]) || (s[k] === 'y' && !isV(s[k + 1])) || (s[k] === 'w' && !isV(s[k + 1]))) k++; if (s[k] === 'r' && !isV(s[k + 1]) && s[k + 1] !== 'y') k++; if (s.slice(k, k + 2) === 'gh') k += 2; o += 'V'; i = k }
      else if (/^(sh|ch|ph|th)/.test(r)) { o += 'F'; i += 2 }
      else if (/^(ck|wh|ng)/.test(r)) { o += r[0] === 'c' ? 'P' : 'N'; i += 2 }
      else if (/^qu/.test(r)) { o += 'PN'; i += 2 }
      else if (c === 'x') { o += 'PF'; i++ }
      else if (c === 'c') { o += /[eiy]/.test(n || '') ? 'F' : 'P'; i++ }
      else if (c === 'j' || (c === 'g' && /[eiy]/.test(n || '') && i)) { o += 'F'; i++ }
      else if ('ptkbdg'.includes(c)) { o += 'P'; i++ }
      else if ('fs'.includes(c)) { o += 'F'; i++ }
      else if ('vz'.includes(c)) { o += 'Z'; i++ }
      else if (c === 'h') { o += 'H'; i++ }
      else { o += 'N'; i++ }
    }
    return (o + tail).replace(/([NFZ])\1+/g, '$1') || 'V'
  }

  const parse = line => {
    const words = [], pauses = []
    for (const part of line.replace(/\*(.+?)\*/g, (m, a) => '*' + a.split(' ').join('* *') + '*').split(/\s+/)) {
      if (part === '|') { if (words.length) pauses.push(words.length - 1) } else if (part) words.push({ w: part.replace(/\*/g, ''), strong: part.includes('*'), ph: phones(part) })
    }
    return { words, pauses: [...new Set(pauses)] }
  }

  const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.max(0, Math.round(p * (s.length - 1))))] : 0 }
  const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0
  const sd = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))) || 1 }

  // ---- loudness, brightness and pitch for every 10 ms
  const frames = pcm => {
    let dc = 0; for (const x of pcm) dc += x; dc /= pcm.length || 1
    const n = Math.max(0, Math.floor((pcm.length - WIN) / HOP)), db = new Float32Array(n), hf = new Float32Array(n), vo = new Float32Array(n), f0 = new Float32Array(n)
    const half = new Float32Array(pcm.length >> 1); for (let i = 0; i < half.length; i++) half[i] = (pcm[2 * i] + pcm[2 * i + 1]) / 2 - dc
    for (let t = 0; t < n; t++) {
      const a = t * HOP; let e = 1e-10, d = 0
      for (let i = a + 1; i < a + WIN; i++) { const x = pcm[i] - dc, y = x - (pcm[i - 1] - dc); e += x * x; d += y * y }
      db[t] = 10 * Math.log10(e / WIN); hf[t] = d / e
      const c = Math.min(half.length - 440, Math.max(0, (a >> 1) - 60)); if (c < 0) continue
      let best = 0, lag = 0, r = []
      for (let L = 20; L <= 115; L++) { let xy = 0, xx = 1e-9, yy = 1e-9; for (let i = c; i < c + 300; i += 1) { const x = half[i], y = half[i + L]; xy += x * y; xx += x * x; yy += y * y } r[L] = xy / Math.sqrt(xx * yy) }
      for (let L = 21; L < 115; L++) if (r[L] > r[L - 1] && r[L] >= r[L + 1] && r[L] > best + .03) { best = r[L]; lag = L }
      vo[t] = Math.max(0, best)
      if (best > .55) { const p = r[lag - 1], q = r[lag + 1], k = p - 2 * r[lag] + q; f0[t] = 8000 / (lag + (k ? .5 * (p - q) / k : 0)) }
    }
    return { n, db, hf, vo, f0 }
  }

  // ---- find each word: best way to lay the expected sounds over the recording
  // Every sound has a usual length, scaled to how fast this person speaks.
  //        loud  ±    bright ±   voiced ±   shortest, usual, longest (in 10 ms steps)
  const SOUND = { V: [.88, .17, .12, .28, .88, .22, 3, 10, 34], N: [.70, .2, .1, .25, .85, .22, 2, 6, 20], F: [.45, .22, 1.3, .65, .25, .3, 4, 10, 28], Z: [.5, .22, .5, .55, .6, .32, 2, 6, 18], P: [.27, .24, .6, .8, .35, .35, 2, 7, 18], H: [.42, .22, .45, .5, .4, .35, 2, 5, 14], _: [.03, .09, 1, 2, .3, .5] }
  const findWords = (f, words, pauses = []) => {
    const peak = pct(f.db, .95), floor = Math.max(pct(f.db, .06), peak - 48), span = Math.max(8, peak - floor), T = f.n
    const en = Float32Array.from(f.db, x => Math.max(0, Math.min(1.1, (x - floor) / span)))
    const sounds = []; words.forEach((x, w) => [...x.ph].forEach((type, k) => sounds.push({ type, w, first: k === 0 })))
    const sum = {} // running totals, so any stretch can be scored at once
    for (const k in SOUND) {
      const [a, b, c, d, e, g] = SOUND[k], o = sum[k] = new Float64Array(T + 1)
      for (let t = 0; t < T; t++) o[t + 1] = o[t] + Math.max(-14, -.5 * (((en[t] - a) / b) ** 2 + ((Math.min(2.5, f.hf[t]) - c) / d) ** 2 + ((f.vo[t] - e) / g) ** 2) - Math.log(b * d * g))
    }
    let talk = 0; for (let t = 0; t < T; t++) if (en[t] > .2) talk++
    const usual = sounds.reduce((a, x) => a + SOUND[x.type][7], 0), rate = Math.max(.55, Math.min(2.4, talk / usual))
    const len = {}; for (const k in SOUND) if (k !== '_') { const [, , , , , , lo, mid, hi] = SOUND[k], top = Math.round(hi * Math.max(1, rate)); len[k] = Float64Array.from({ length: top + 1 }, (_, d) => d < lo ? -Infinity : -2.2 * (Math.log(d / (mid * rate)) / .5) ** 2) }
    const NEG = -1e12, J = sounds.length, from = [], quiet = []
    // end[t]: best score with everything so far finished before frame t
    let end = new Float64Array(T + 1).fill(NEG); end[0] = 0
    const rest = (e, j) => { // an optional silence between words, more likely at a marked pause
      const cost = j === 0 || j === J || pauses.includes(sounds[j].w - 1) ? 1 : 9
      const o = new Float64Array(T + 1), q = new Int32Array(T + 1).fill(-1); let s = NEG, at = 0
      for (let t = 0; t <= T; t++) {
        o[t] = e[t]
        if (t) { const stay = s, enter = e[t - 1] - cost; if (enter > stay) { s = enter; at = t - 1 } s += sum._[t] - sum._[t - 1]; if (s > o[t]) { o[t] = s; q[t] = at } }
      }
      quiet[j] = q; return o
    }
    for (let j = 0; j < J; j++) {
      const x = sounds[j], open = x.first ? rest(end, j) : end, c = sum[x.type], dl = len[x.type], o = new Float64Array(T + 1).fill(NEG), b = new Int32Array(T + 1).fill(-1)
      for (let t = 1; t <= T; t++) { let m = NEG, w = -1; for (let d = SOUND[x.type][6]; d < dl.length && d <= t; d++) { const v = open[t - d]; if (v <= NEG / 2) continue; const u = v + c[t] - c[t - d] + dl[d]; if (u > m) { m = u; w = t - d } } o[t] = m; b[t] = w }
      from[j] = b; end = o
    }
    const last = rest(end, J); if (last[T] <= NEG / 2) return null
    let t = quiet[J][T] >= 0 ? quiet[J][T] : T
    const out = words.map(() => ({ a: -1, b: -1, vow: [] }))
    for (let j = J - 1; j >= 0; j--) {
      const a = from[j][t], x = sounds[j], o = out[x.w]; if (a < 0) return null
      if (o.b < 0) o.b = t - 1; o.a = a
      if (x.type === 'V') { const v = []; for (let k = a; k < t; k++) v.push(k); o.vow.unshift(...v) }
      t = x.first && quiet[j][a] >= 0 ? quiet[j][a] : a
    }
    return { out, en, floor, peak, score: last[T] / T }
  }

  const measure = (pcm, line) => {
    const { words, pauses } = parse(line)
    if (pcm.length < SR * .5) return { ok: false, why: 'short' }
    const f = frames(pcm)
    let loud = 0; for (let t = 0; t < f.n; t++) loud = Math.max(loud, f.db[t])
    if (loud < -48) return { ok: false, why: 'quiet' }
    if (pct(f.db, .95) - pct(f.db, .04) < 12) return { ok: false, why: 'noise' }
    const r = findWords(f, words, pauses); if (!r) return { ok: false, why: 'short' }
    const w = r.out
    // melody: pitch in semitones around your own middle voice, with jumps removed
    const mid = pct([...f.f0].filter((x, t) => x > 0 && r.en[t] >= .4), .5) || 150
    const st = Float32Array.from(f.f0, (x, t) => { if (!x || r.en[t] < .4) return NaN; const s = 12 * Math.log2(x / mid); return Math.abs(s) > 11 ? NaN : s })
    const voiced = [...st].filter(x => !isNaN(x))
    const range = voiced.length > 15 ? pct(voiced, .92) - pct(voiced, .08) : 0
    // strength of each word: louder, higher, longer. Voices fall during a sentence, so remove that slope first.
    const raw = w.map((x, i) => {
      const v = x.vow.length ? x.vow : [x.a], p = v.map(t => st[t]).filter(q => !isNaN(q)), syl = (words[i].ph.match(/V/g) || [1]).length
      const longest = (() => { let b = 0, n = 0; v.forEach((t, k) => { n = k && t === v[k - 1] + 1 ? n + 1 : 1; b = Math.max(b, n) }); return b })()
      return { db: pct(v.map(t => f.db[t]), .9), hi: p.length ? pct(p, .9) : null, len: longest, t: (x.a + x.b) / 2, syl, last: i === w.length - 1 }
    })
    const slope = k => { const q = raw.filter(x => x[k] !== null), mt = mean(q.map(x => x.t)), my = mean(q.map(x => x[k])), d = q.reduce((a, x) => a + (x.t - mt) ** 2, 0); const m = d ? Math.min(0, q.reduce((a, x) => a + (x.t - mt) * (x[k] - my), 0) / d) : 0; return x => x[k] === null ? 0 : x[k] - my - m * (x.t - mt) }
    const A = raw.map(slope('db')), B = raw.map(slope('hi')), C = raw.map(x => Math.log(Math.max(3, x.len) * (x.last ? .75 : 1)))
    const mc = mean(C), power = raw.map((x, i) => A[i] / Math.max(2.5, sd(A)) + B[i] / Math.max(1.5, sd(B)) + .8 * (C[i] - mc) / Math.max(.3, sd(C)))
    const weak = power.filter((_, i) => !words[i].strong), base = weak.length ? mean(weak) : mean(power)
    const list = words.map((x, i) => ({ w: x.w, strong: x.strong, power: power[i], hit: x.strong ? power[i] > base + .55 : null, a: w[i].a / 100, b: w[i].b / 100 }))
    // pauses between words
    const gap = w.map((x, i) => i < w.length - 1 ? Math.max(0, (w[i + 1].a - x.b - 1) / 100) : 0)
    // a stop such as P or T starts with a short silence, which is not a pause
    const need = i => /P$/.test(words[i].ph) || /^P/.test(words[i + 1]?.ph || '') ? .16 : .12
    const stops = pauses.filter(i => i < words.length - 1).map(i => ({ after: i, len: gap[i], ok: gap[i] >= need(i) }))
    const extra = gap.map((g, i) => [i, g]).filter(([i, g]) => g >= .35 && !pauses.includes(i)).map(([i, g]) => ({ after: i, len: g }))
    const talk = (w[w.length - 1].b - w[0].a + 1) / 100 - gap.filter(g => g >= .12).reduce((a, b) => a + b, 0)
    const syl = words.reduce((a, x) => a + (x.ph.match(/V/g) || [1]).length, 0), speed = syl / Math.max(.3, talk)
    const strong = list.filter(x => x.strong)
    return { ok: true, fit: r.score, words: list, stops, extra, range, speed, talk, stress: strong.length ? strong.filter(x => x.hit).length / strong.length : 1, pause: stops.length ? stops.filter(x => x.ok).length / stops.length : 1 }
  }

  const api = { measure, parse, phones, frames, findWords }
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Voice = api
})(globalThis)
