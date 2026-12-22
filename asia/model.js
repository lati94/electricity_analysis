/* Shared helpers for the Asia map and dashboard: the electric car scenario and aggregations. Needs data.js and stats.js. */
const Y0 = 2025, FIRST = 2021, LAST = 2036;
const CODES = Object.keys(COUNTRIES);
const cname = c => COUNTRIES[c][0];
const regionOf = c => (REGIONS.find(r => r[1].includes(c)) || [''])[0];
const MWH = { bev: 2.2, phev: 1.2 };          // MWh per car and year, charging losses included (assumption)
const RETIRE = 0.03;                          // share of the electric fleet retired each year (assumption)
const PACE = { slow: 0.75, trend: 1, fast: 1.2 };

const EVModel = (function () {
  const cache = {};
  const logit = p => Math.log(p / (1 - p)), inv = x => 1 / (1 + Math.exp(-x));
  // recorded years; gaps between two known years are filled geometrically, unknown early years stay empty
  function past(o) {
    const out = {}, known = [2021, 2022, 2023, 2024, 2025].filter(y => o[y] != null);
    for (let y = FIRST; y <= Y0; y++) {
      if (o[y] != null) { out[y] = o[y]; continue; }
      const lo = known.filter(k => k < y).pop(), hi = known.find(k => k > y);
      out[y] = lo && hi ? Math.round(o[lo] * Math.pow(o[hi] / o[lo], (y - lo) / (hi - lo))) : null;
    }
    return out;
  }
  function build(pace) {
    const m = {};
    CODES.forEach(c => {
      const d = EV[c], b = past(d.bev), p = past(d.phev), rows = {};
      for (let y = FIRST; y <= Y0; y++) rows[y] = { bev: b[y], phev: p[y] };
      let bev = b[Y0], phev = p[Y0] || 0;
      const start = d.share26 != null ? d.share26 : d.share25;
      const grows = bev != null && d.reg && start != null && d.s35 != null;
      const s0 = grows ? Math.min(.97, Math.max(.003, start / 100)) : 0, end = grows ? Math.max(s0, Math.min(.97, d.s35 / 100 * PACE[pace])) : 0;
      for (let y = Y0 + 1; y <= LAST; y++) {
        let share = null;
        if (grows) {
          share = y === 2026 ? s0 : inv(logit(s0) + (logit(end) - logit(s0)) * Math.min(1, (y - 2026) / 9));
          const ph = Math.min(1 - share, Math.max(0, (d.phShare || 0) / 100 * (1 - (y - Y0) / 10)));
          bev = bev * (1 - RETIRE) + d.reg * share;
          phev = phev * (1 - RETIRE) + d.reg * ph;
        }
        rows[y] = { bev: bev == null ? null : Math.round(bev), phev: bev == null ? null : Math.round(phev), share: share == null ? null : share * 100, flat: !grows };
      }
      for (let y = FIRST; y <= LAST; y++) { const r = rows[y]; r.twh = r.bev == null ? null : (r.bev * MWH.bev + (r.phev || 0) * MWH.phev) / 1e6; }
      m[c] = rows;
    });
    return m;
  }
  return pace => cache[pace] || (cache[pace] = build(pace));
})();

const STATUS = { op: 'Operating', con: 'Under construction', plan: 'Planned' };
/* a site counts in year y once its commissioning year has been reached */
const siteIn = (s, y, mode) => mode === 'new' ? s.year === y : s.year <= y;
const sum = (list, f) => list.reduce((a, x) => a + (f(x) || 0), 0);
const fmt = (v, d = 0) => v == null || isNaN(v) ? '–' : v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const short = v => v == null ? '–' : v >= 1e6 ? fmt(v / 1e6, v >= 1e7 ? 1 : 2) + ' M' : v >= 1e3 ? fmt(v / 1e3) + ' k' : fmt(v);
const isEst = (c, key) => (EV[c].est || []).some(x => x === key || x.startsWith(key));
