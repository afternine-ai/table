// table. 레시피 검증 — node src/validate.js  (문제가 있으면 종료 코드 1)
const path = require('path'), fs = require('fs');
const S = __dirname;
require(path.join(S, 'ing.js'));
fs.readdirSync(S).filter(f => /^recipes_.*\.js$/.test(f)).sort().forEach(f => require(path.join(S, f)));
require(path.join(S, 'logic.js')); require(path.join(S, 'thumbs.js'));
const D = globalThis.DIET, ING = globalThis.ING, TH = globalThis.THUMB;
const err = [], warn = [];
const ids = new Set();
const RANGE = { meal: [240, 720, 24], bf: [180, 450, 11], snack: [80, 320, 3] };
D.LIST.forEach(r => {
  if (ids.has(r.id)) err.push(`${r.id}: id 중복`); ids.add(r.id);
  if (!/^(m|b|s|x)[0-9a-z]+$/.test(r.id)) err.push(`${r.id}: id 형식`);
  if (!['meal', 'bf', 'snack'].includes(r.slot)) err.push(`${r.id}: slot 값`);
  r.main.concat(r.sauce).forEach(([id, a]) => { if (!ING[id]) err.push(`${r.id}: 없는 재료 ${id}`); if (!(a > 0)) err.push(`${r.id}: 분량 ${id}=${a}`); });
  r.tools.forEach(t => { if (!['pan', 'pot', 'micro', 'air'].includes(t)) err.push(`${r.id}: 도구 ${t}`); });
  if (!r.steps || r.steps.length < (r.slot === 'snack' ? 1 : 3)) err.push(`${r.id}: 조리 순서 부족`);
  if (!r.desc || !r.tip) err.push(`${r.id}: 설명/팁 비어 있음`);
  const art = TH.ART[r.id];
  if (!art) warn.push(`${r.id}: 썸네일 구성(ART) 없음 → 기본 접시`);
  else {
    const [head, ...gs] = art.split('|').map(s => s.trim()); const [v, b] = head.split(':');
    if (!TH.VESSELS.includes(v)) err.push(`${r.id}: ART 그릇 ${v}`);
    if (b && !TH.BASES.includes(b)) err.push(`${r.id}: ART 바닥 ${b}`);
    gs.forEach(g => { const k = g.split(' ')[0]; if (!TH.KINDS.includes(k)) err.push(`${r.id}: ART 재료모양 ${k}`); });
  }
  if (r.id[0] === 'x' && !(r.src && r.src.n)) err.push(`${r.id}: 새 레시피는 출처(src) 필요`);
  const b = D.base(r), [lo, hi, pmin] = RANGE[r.slot] || [0, 9999, 0];
  if (b.kcal < lo || b.kcal > hi) err.push(`${r.id} ${r.name}: 칼로리 ${Math.round(b.kcal)} (허용 ${lo}~${hi})`);
  if (b.p < pmin) err.push(`${r.id} ${r.name}: 단백질 ${Math.round(b.p)}g (최소 ${pmin}g)`);
  if (b.na > 2200) warn.push(`${r.id} ${r.name}: 나트륨 ${Math.round(b.na)}mg`);
});
const p = D.defaultProfile();
const pools = Object.keys(D.STYLE).map(s => { const q = Object.assign({}, p, { style: s }); return `${s}: 아침 ${D.pool(q, 'bf').length} · 식사 ${D.pool(q, 'meal').length} · 간식 ${D.pool(q, 'snack').length}`; });
console.log(`레시피 ${D.LIST.length}개 (아침 ${D.LIST.filter(r => r.slot === 'bf').length} · 식사 ${D.LIST.filter(r => r.slot === 'meal').length} · 간식 ${D.LIST.filter(r => r.slot === 'snack').length})`);
pools.forEach(x => console.log('  ' + x));
warn.forEach(w => console.log('주의: ' + w));
err.forEach(e => console.log('오류: ' + e));
if (err.length) { console.log(`오류 ${err.length}건`); process.exit(1); } else console.log('검증 통과');
