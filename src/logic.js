// 계산·배정 로직 (화면과 분리 — node 테스트 가능)
(function (G) {
  const ING = G.ING;
  const R = {};
  const LIST = (G.RECIPES || []).map(a => {
    const r = { id: a[0], slot: a[1], slot0: a[1], name: a[2], desc: a[3], min: a[4], tools: a[5] ? a[5].split(' ') : [], spicy: !!a[6], main: a[7], sauce: a[8], steps: a[9], tip: a[10], src: a[11] || null };
    R[r.id] = r; return r;
  });

  // 사용자가 바꾼 분류(아침·식사·간식) 적용 — ov: { 레시피id: 'bf'|'meal'|'snack' }
  const KINDS = ['bf', 'meal', 'snack'];
  function applySlots(ov) { LIST.forEach(r => { const v = ov && ov[r.id]; r.slot = KINDS.includes(v) ? v : r.slot0; }); }

  const ACT = { none: ['거의 없음', 1.2], light: ['가벼운 운동(주 1~3)', 1.375], mid: ['중간 운동(주 3~5)', 1.55], high: ['고강도 운동(주 6~7)', 1.725] };
  const STYLE = {
    balanced: { label: '무난하게', ratio: [0.4, 0.3, 0.3], sub: '탄단지 4:3:3 · 가장 현실적이고 무난', carbMax: 1 },
    lowcarb:  { label: '저탄고단', ratio: [0.3, 0.4, 0.3], sub: '탄단지 3:4:3 · 근육 지키며 감량', carbMax: 0.32 },
    keto:     { label: '키토에 가깝게', ratio: [0.2, 0.4, 0.4], sub: '탄단지 2:4:4 · 탄수 극소', carbMax: 0.2 },
  };
  const PACE = { slow: ['천천히', 300], base: ['기본', 500], fast: ['빠르게', 700] };
  const SLOTS = [
    { k: 'bf', label: '아침', en: 'Breakfast', pool: 'bf', w: 0.25, time: '08:30' },
    { k: 'lunch', label: '점심', en: 'Lunch', pool: 'meal', w: 0.35, time: '12:30' },
    { k: 'snack', label: '간식', en: 'Snack', pool: 'snack', w: 0.15, time: '15:30' },
    { k: 'dinner', label: '저녁', en: 'Dinner', pool: 'meal', w: 0.4, time: '19:00' },
    { k: 'snack2', label: '간식 2', en: 'Late snack', pool: 'snack', w: 0.15, time: '21:00' },
  ];
  const EXCL = [
    ['seafood', '해산물'], ['pork', '돼지고기'], ['beef', '소고기'], ['chicken', '닭고기'],
    ['egg', '계란'], ['dairy', '유제품'], ['nut', '견과류'], ['soy', '두부·콩'], ['spicy', '매운 음식'],
  ];
  const TOOLS = [['pan', '프라이팬'], ['pot', '냄비'], ['micro', '전자레인지'], ['air', '에어프라이어']];
  const WHOLE = new Set(['egg', 'ricepaper', 'perilla', 'bacon', 'tortilla', 'wwbread', 'konrice', 'pepper', 'gelatin', 'seaweed', 'salt', 'bpepper', 'cinnamon']);

  function defaultProfile() {
    return {
      sex: 'm', age: 35, height: 175, weight: 80, goal: 72, act: 'light', style: 'lowcarb', pace: 'base',
      slots: {
        bf: { mode: 'self', kcal: 230, prot: 14, note: '삶은계란·채소·토마토주스' },
        lunch: { mode: 'self', kcal: 380, prot: 28, note: '닭가슴살 도시락' },
        dinner: { mode: 'app' },
        snack: { mode: 'app' },
        snack2: { mode: 'off' },
      },
      excl: [], tools: ['pan', 'pot', 'micro', 'air'], maxMin: 0, soupRice: 'konrice',
    };
  }

  // 엑셀 매크로 계산기와 같은 공식 (Mifflin–St Jeor × 활동계수 − 감량폭)
  function macros(p) {
    const bmr = p.sex === 'f' ? 10 * p.weight + 6.25 * p.height - 5 * p.age - 161 : 10 * p.weight + 6.25 * p.height - 5 * p.age + 5;
    const tdee = bmr * ACT[p.act][1];
    const floor = p.sex === 'f' ? 1200 : 1500;
    const raw = tdee - PACE[p.pace][1];
    const target = Math.round(Math.min(tdee, Math.max(raw, floor)));
    const [rc, rp, rf] = STYLE[p.style].ratio;
    const deficit = tdee - target;
    const lose = p.weight - p.goal;
    const weeks = lose > 0 && deficit > 0 ? Math.ceil(lose * 7700 / (deficit * 7)) : 0;
    return {
      bmr: Math.round(bmr), tdee: Math.round(tdee), target, floored: raw < floor,
      carb: Math.round(target * rc / 4), prot: Math.round(target * rp / 4), fat: Math.round(target * rf / 9),
      deficit: Math.round(deficit), weeks, perWeek: Math.round(deficit * 7 / 7700 * 100) / 100,
    };
  }

  function activeSlots(p) { return SLOTS.filter(s => p.slots[s.k] && p.slots[s.k].mode !== 'off'); }

  // 하루 목표에서 직접 해결하는 끼니를 빼고 남은 칼로리를 앱 레시피 끼니에 비율대로 배분
  function slotTargets(p, m) {
    const act = activeSlots(p);
    const selfK = act.filter(s => p.slots[s.k].mode === 'self').reduce((a, s) => a + (+p.slots[s.k].kcal || 0), 0);
    const app = act.filter(s => p.slots[s.k].mode === 'app');
    const left = Math.max(0, m.target - selfK);
    const W = app.reduce((a, s) => a + s.w, 0) || 1;
    const out = {};
    app.forEach(s => { out[s.k] = Math.round(left * s.w / W); });
    return { out, selfK, left };
  }

  function nutr(list, f) {
    const t = { kcal: 0, p: 0, c: 0, f: 0, na: 0 };
    list.forEach(([id, amt]) => {
      const d = ING[id]; if (!d) return;
      const k = (d[2] === 'g' || d[2] === 'ml') ? amt / 100 : amt;
      t.kcal += d[3] * k; t.p += d[4] * k; t.c += d[5] * k; t.f += d[6] * k; t.na += d[7] * k;
    });
    return t;
  }
  const baseCache = {};
  function base(r) { return baseCache[r.id] || (baseCache[r.id] = nutr(r.main.concat(r.sauce))); }

  function roundAmt(id, v) {
    const u = ING[id][2];
    if (WHOLE.has(id)) return Math.max(1, Math.round(v));
    if (u === 'g' || u === 'ml') { if (v < 30) return Math.max(5, Math.round(v / 5) * 5); return Math.round(v / 10) * 10; }
    // 개·큰술 등: 1/4·1/3·1/2 단위
    const opts = [0, 0.25, 1 / 3, 0.5, 2 / 3, 0.75, 1];
    const w = Math.floor(v), fr = v - w;
    let best = 0; opts.forEach(o => { if (Math.abs(o - fr) < Math.abs(best - fr)) best = o; });
    const res = w + best; return res <= 0 ? 0.25 : Math.round(res * 1000) / 1000;
  }
  function fmtAmt(id, v) {
    const u = ING[id][2];
    if (id === 'salt' || id === 'bpepper' || id === 'cinnamon') return v <= 1 ? '약간' : v + u;
    if (u === 'g' || u === 'ml') return Math.round(v) + u;
    const w = Math.floor(v + 1e-9), fr = v - w;
    const map = [[0.25, '1/4'], [1 / 3, '1/3'], [0.5, '1/2'], [2 / 3, '2/3'], [0.75, '3/4']];
    let fs = ''; map.forEach(([n, s]) => { if (Math.abs(fr - n) < 0.02) fs = s; });
    if (!fs && fr > 0.02) fs = (Math.round(fr * 10) / 10).toString().replace(/^0/, '');
    return (w ? w + (fs ? ' ' + fs : '') : fs) + u;
  }

  // 목표 칼로리에 맞춘 배율(0.7~1.5배)로 재료량 조절
  function scaled(r, targetKcal, force) {
    const b = base(r).kcal;
    const f = force ? force : targetKcal ? Math.min(1.5, Math.max(0.7, targetKcal / b)) : 1;
    // 양념은 늘어난 만큼의 절반만 늘려서 짜지 않게(나트륨 관리)
    const fs = f > 1 ? 1 + (f - 1) * 0.5 : f;
    const sc = (arr, x) => arr.map(([id, a]) => [id, roundAmt(id, a * x)]);
    const main = sc(r.main, f), sauce = sc(r.sauce, fs);
    return { f, main, sauce, n: nutr(main.concat(sauce)) };
  }

  function recipeTags(r) {
    const s = new Set();
    r.main.concat(r.sauce).forEach(([id]) => (ING[id][8] || []).forEach(t => s.add(t)));
    if (r.spicy) s.add('spicy');
    return s;
  }
  function eligible(r, p) {
    const tags = recipeTags(r);
    if (p.excl.some(e => tags.has(e))) return false;
    if (r.tools.some(t => !p.tools.includes(t))) return false;
    if (p.maxMin && r.min > p.maxMin) return false;
    const b = base(r);
    if (b.c * 4 / b.kcal > STYLE[p.style].carbMax) return false;
    return true;
  }
  function pool(p, kind, block) { return LIST.filter(r => r.slot === kind && eligible(r, p) && !(block || []).includes(r.id)); }

  // 날짜 유틸 (로컬 기준 YYYY-MM-DD)
  function ds(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(s, n) { const [y, m, d] = s.split('-').map(Number); const x = new Date(y, m - 1, d + n); return ds(x); }

  // 하나 고르기: 최근(앞뒤 기간) 쓴 메뉴 피하고, 즐겨찾기는 3배 가중
  function pick(st, date, slotKey, extraAvoid) {
    const p = st.profile; const s = SLOTS.find(x => x.k === slotKey);
    const cand = pool(p, s.pool, st.block);
    if (!cand.length) return null;
    const win = Math.max(2, Math.min(12, Math.floor(cand.length / 2.5)));
    const near = new Map();
    for (let i = -win; i <= win; i++) {
      const day = st.plan[addDays(date, i)]; if (!day || i === 0) continue;
      Object.values(day).forEach(id => { if (id) near.set(id, Math.min(near.get(id) ?? 99, Math.abs(i))); });
    }
    const today = st.plan[date] || {};
    const avoid = new Set([...(extraAvoid || []), ...Object.entries(today).filter(([k]) => k !== slotKey).map(([, v]) => v)]);
    let free = cand.filter(r => !near.has(r.id) && !avoid.has(r.id));
    if (!free.length) { // 다 썼으면 가장 오래전에 나온 것
      const rest = cand.filter(r => !avoid.has(r.id)); if (!rest.length) return cand[0].id;
      const far = Math.max(...rest.map(r => near.get(r.id) ?? 99));
      free = rest.filter(r => (near.get(r.id) ?? 99) === far);
    }
    const bag = []; free.forEach(r => { bag.push(r); if ((st.fav || []).includes(r.id)) bag.push(r, r); });
    return bag[Math.floor(Math.random() * bag.length)].id;
  }

  // 교체 후보: 최근에 안 나온 것 위주로 n개
  function candidates(st, date, slotKey, n) {
    const s = SLOTS.find(x => x.k === slotKey);
    const cur = (st.plan[date] || {})[slotKey];
    const today = st.plan[date] || {};
    const near = new Set();
    for (let i = -7; i <= 7; i++) { const d = st.plan[addDays(date, i)]; if (d) Object.values(d).forEach(id => near.add(id)); }
    const cand = pool(st.profile, s.pool, st.block).filter(r => r.id !== cur && !Object.values(today).includes(r.id));
    const fresh = cand.filter(r => !near.has(r.id)), used = cand.filter(r => near.has(r.id));
    const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const favs = sh(fresh.filter(r => (st.fav || []).includes(r.id)));
    const rest = sh(fresh.filter(r => !(st.fav || []).includes(r.id)));
    return [...favs, ...rest, ...sh(used)].slice(0, n);
  }
  function ensurePlan(st, from, days) {
    const act = activeSlots(st.profile).filter(s => st.profile.slots[s.k].mode === 'app');
    let changed = false;
    for (let i = 0; i < days; i++) {
      const d = addDays(from, i); st.plan[d] = st.plan[d] || {};
      act.forEach(s => {
        const cur = st.plan[d][s.k];
        if (!cur || !R[cur] || !eligible(R[cur], st.profile) || (st.block || []).includes(cur)) { st.plan[d][s.k] = pick(st, d, s.k); changed = true; }
      });
    }
    return changed;
  }
  function prune(st, today) {
    const lo = addDays(today, -35);
    Object.keys(st.plan).forEach(d => { if (d < lo) delete st.plan[d]; });
    Object.keys(st.checks || {}).forEach(d => { if (d < addDays(today, -7)) delete st.checks[d]; });
  }

  // 국·찌개는 밥과 함께 — 짜지 않게 먹도록 곁들임 밥을 붙인다 (마이에서 선택)
  const SOUP = new Set(['m23', 'm25', 'm28', 'm29', 'm39', 'm40', 'm45', 'm50', 'x02', 'x47', 'x48', 'x49', 'x50', 'x51', 'x52', 'x53', 'x63', 'x64', 'x65']);
  const RICE = { konrice: [['konrice', 1]], rice: [['rice', 100]], none: [] };
  function sideFor(r, p) { return SOUP.has(r.id) ? (RICE[p.soupRice || 'konrice'] || []) : []; }
  function dayMeals(st, date) {
    const p = st.profile; const m = macros(p); const { out } = slotTargets(p, m);
    const day = st.plan[date] || {};
    return activeSlots(p).map(s => {
      const cfg = p.slots[s.k];
      if (cfg.mode === 'self') return { slot: s, self: true, kcal: +cfg.kcal || 0, prot: +cfg.prot || 0, note: cfg.note };
      const r = R[day[s.k]]; if (!r) return { slot: s, empty: true };
      const force = (st.portion || {})[date + '|' + s.k + '|' + r.id];
      const side = sideFor(r, p); const sn = nutr(side);
      const t = Math.max(150, out[s.k] - sn.kcal);
      const sc = scaled(r, t, force); sc.side = side;
      if (side.length) sc.n = { kcal: sc.n.kcal + sn.kcal, p: sc.n.p + sn.p, c: sc.n.c + sn.c, f: sc.n.f + sn.f, na: sc.n.na + sn.na };
      return { slot: s, r, sc, target: out[s.k], auto: scaled(r, t).f, force: force || 0 };
    });
  }

  // 장보기: 여러 날짜·끼니의 재료를 합쳐서 분류별로
  function shopping(st, dates) {
    const sum = {}; const used = {};
    dates.forEach(d => dayMeals(st, d).forEach(x => {
      if (!x.r) return;
      x.sc.main.concat(x.sc.sauce, x.sc.side || []).forEach(([id, a]) => { sum[id] = (sum[id] || 0) + a; (used[id] = used[id] || new Set()).add(x.r.name); });
    }));
    const groups = {};
    Object.keys(sum).forEach(id => {
      const d = ING[id]; const key = d[9] ? 'pantry' : d[1];
      (groups[key] = groups[key] || []).push({ id, name: d[0], amt: fmtAmt(id, roundAmt(id, sum[id])), raw: sum[id], uses: [...used[id]] });
    });
    Object.values(groups).forEach(g => g.sort((a, b) => a.name.localeCompare(b.name, 'ko')));
    return groups;
  }

  G.DIET = { R, LIST, KINDS, applySlots, ACT, STYLE, PACE, SLOTS, EXCL, TOOLS, defaultProfile, candidates, macros, slotTargets, activeSlots, base, scaled, nutr, eligible, pool, pick, ensurePlan, prune, dayMeals, shopping, SOUP, sideFor, fmtAmt, roundAmt, ds, addDays, recipeTags };
})(globalThis);
