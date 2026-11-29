// 레시피 썸네일 생성기 — 위에서 내려다본 접시 일러스트(SVG)
// 레시피마다 그릇·바닥(밥·국물 등)·재료 구성을 정해두고, 재료 모양을 조합해 그린다.
(function (G) {
  // ── 레시피별 구성: '그릇:바닥 | 재료 개수 | ...'  (첫 재료가 주인공)
  const ART = {
    m01: 'plate:soy | fillet 1 | kingmush 3 | broc 4 | garlicslice 4 | pepperdots 14',
    m02: 'plate:soy | chunkSoy 9 | cabbage 6 | onion 4 | scallion 10 | sesame 26',
    m03: 'pan:red | chunkRed 9 | cabbage 6 | perilla 3 | onion 3 | scallion 8 | sesame 18',
    m04: 'bowl:cream | chunk 6 | mush 5 | parm 40 | pepperdots 16 | herb 6',
    m05: 'plate:none | chunkGlaze 11 | chili 8 | scallion 10 | garlicslice 5',
    m06: 'board:none | chunkGrill 7 | lettuce 3 | perilla 3 | onion 3 | ssamjang 1',
    m07: 'bowl:curry | chunk 6 | carrot 6 | zuc 4 | cauli 1 | herb 4',
    m08: 'plate:leaves | chickenslice 5 | eggHalf 2 | cherryHalf 5 | parm 40 | pepperdots 12',
    m09: 'bowl:tomato | chunk 6 | zuc 4 | mush 3 | cheeseMelt 3 | basil 5',
    m10: 'bowlDark:cauli | chunkSpice 7 | avocado 1 | tomatoDice 8 | lettuce 2 | yogurtDollop 1 | sriracha 1',
    m11: 'plate:tofuNoodle | chickenslice 4 | eggScramble 3 | sprout 8 | chive 8 | almondCrumb 12 | lime 1',
    m12: 'pot:soy | thigh 5 | potato 0 | carrot 5 | kingmush 3 | konjacNoodle 1 | onion 3',
    m13: 'bowlDark:kimchirice | eggFried 1 | kimchi 5 | scallion 10 | sesame 20',
    m14: 'plate:none | fillet 1 | zuc 4 | paprika 5 | onion 3 | cherry 4 | herb 7 | lemonSlice 1',
    m15: 'bowl:cold | konjacNoodle 1 | chickenShred 6 | cucumberJ 8 | carrot 5 | eggHalf 2 | sesame 18 | ice 3',
    m16: 'bowlDark:rice | chunkSoy 8 | eggScramble 3 | onion 2 | mayo 1 | seaweedBits 14',
    m17: 'plate:none | chunkCrisp 9 | scallionShred 1 | sesame 14 | chiliFlake 14',
    m18: 'board:none | ricepaperRoll 4 | peanutDip 1 | cucumberJ 4 | carrot 4',
    m19: 'board:none | porkBelly 6 | radishRed 1 | perilla 3 | lettuce 2 | ssamjang 1',
    m20: 'plate:red | porkStrip 9 | cabbage 5 | onion 4 | scallion 8 | chili 6 | sesame 18',
    m21: 'plate:soy | porkStrip 9 | onion 4 | enoki 3 | scallion 8 | sesame 18',
    m22: 'plate:none | cutlet 1 | cabbageShred 1 | mustardDip 1 | lemonSlice 1',
    m23: 'bowl:mapa | tofuCube 10 | crumble 8 | scallion 12 | chiliFlake 10',
    m24: 'plate:none | porkStrip 7 | sprout 12 | chive 10 | garlicslice 4 | sesame 10',
    m25: 'pot:red | porkStrip 4 | tofuCube 6 | kimchi 6 | onion 3 | scallion 10',
    m26: 'plate:balsamic | steakSliced 1 | broc 4 | kingmush 3 | garlicslice 3 | pepperdots 16',
    m27: 'plate:soy | beefStrip 10 | onion 4 | enoki 3 | kingmush 3 | scallion 8 | sesame 18',
    m28: 'pot:miyeok | beefBit 7 | seaweedStrip 10 | tofuCube 5',
    m29: 'pot:clear | beefSlice 5 | bokchoy 3 | enoki 2 | kingmush 3 | tofuCube 4 | cabbage 3',
    m30: 'bowlDark:rice | eggplant 6 | crumble 8 | scallion 10 | sesame 14',
    m31: 'plate:sauce | patty 1 | broc 3 | lettuce 2 | eggFried 1',
    m32: 'board:none | lettuceCup 3 | tomatoDice 6 | avocado 1 | yogurtDollop 1',
    m33: 'bowl:clear | konjacNoodle 1 | beefSlice 5 | sprout 8 | chive 6 | onion 3 | lime 1 | chili 4',
    m34: 'plate:none | salmonFillet 1 | broc 4 | cherry 4 | lemonSlice 1 | herb 6 | butter 1',
    m35: 'bowlDark:cauli | salmonCube 8 | avocado 1 | cucumberSlice 5 | edamame 9 | lettuce 2 | sesame 20 | sriracha 1',
    m36: 'pan:oil | shrimp 8 | mush 5 | broc 3 | garlicslice 8 | chili 5 | herb 5',
    m37: 'bowlDark:cauli | shrimp 6 | eggScramble 4 | carrotDice 12 | scallion 10',
    m38: 'plate:red | squid 8 | cabbage 5 | onion 4 | carrot 4 | scallion 8 | sesame 16',
    m39: 'pot:clear | fishChunk 4 | radishSlice 5 | tofuCube 4 | enoki 2 | scallion 10 | chili 3',
    m40: 'pot:red | tunaFlake 7 | tofuCube 6 | kimchi 6 | onion 3 | scallion 10',
    m41: 'plate:tomatoNoodle | shrimp 6 | cherryHalf 6 | basil 6 | parm 40',
    m42: 'plate:leaves | salmonRose 4 | avocado 1 | eggHalf 2 | cucumberSlice 5 | onion 3 | pepperdots 12',
    m43: 'bowlDark:rice | salmonGlaze 5 | onion 3 | scallion 10 | sesame 16',
    m44: 'plate:soy | tofuSlab 3 | kingmush 4 | scallion 10 | sesame 14',
    m45: 'pot:red | tofuSoft 4 | shrimp 4 | eggFried 1 | zuc 3 | scallion 10',
    m46: 'bowl:none | tofuNoodle 1 | eggHalf 2 | cucumberJ 7 | perillaShred 8 | seaweedBits 18 | sesame 30',
    m47: 'plate:none | okonomi 1 | baconStrip 3 | mayo 1 | seaweedBits 18 | scallion 8',
    m48: 'plate:none | jeon 8 | dip 1 | herb 4',
    m49: 'pan:tomato | eggFried 3 | sausageCoin 7 | paprika 4 | cheeseMelt 2 | basil 5',
    m50: 'pot:doenjang | beefBit 5 | tofuCube 6 | zuc 4 | kingmush 3 | scallion 10',
    b01: 'bowl:greek | blueberry 12 | almond 7 | chia 30 | cinnamon 20',
    b02: 'plate:none | toastAvo 1 | eggScramble 4 | cherryHalf 4 | pepperdots 10',
    b03: 'jar:oat | blueberry 10 | chia 30',
    b04: 'bowlDark:steamegg | scallion 10 | sesame 6 | cherry 0',
    b05: 'mug:eggmuffin | spinachBit 8 | sausageBit 6 | cheeseMelt 2',
    b06: 'glass:banana',
    b07: 'plate:none | tomatoSlice 5 | cottage 4 | basil 6 | walnut 3 | balsamicDrop 8',
    b08: 'plate:none | omelet 1 | spinachBit 5 | mush 3 | pepperdots 10',
    b09: 'board:none | toastSalmon 2 | cucumberSlice 3 | lemonSlice 1',
    b10: 'board:none | wrapHalf 2 | lettuce 2 | tomatoSlice 2',
    b11: 'board:none | sweetpotato 2 | eggWhole 2 | milkCup 1',
    b12: 'plate:none | pancake 3 | blueberry 10 | bananaSlice 4 | cinnamon 20',
    b13: 'plate:none | tofuScramble 1 | spinachBit 6 | cherryHalf 5 | pepperdots 10',
    b14: 'board:none | toastRicotta 2 | blueberry 6',
    b15: 'board:none | kimbap 7',
    s01: 'bowl:greek | almond 8 | cinnamon 30',
    s02: 'jar:choco | chia 26 | cocoa 0 | blueberry 3',
    s03: 'plate:none | tofuChip 14 | parm 30 | paprikaDust 20',
    s04: 'plate:none | sausageWhole 2 | cherry 4 | mustardDip 1',
    s05: 'bowl:cottage | blueberry 14',
    s06: 'bowlDark:none | edamamePod 12 | saltFlake 20',
    s07: 'mug:cheesecake | blueberry 4',
    s08: 'plate:none | eggHalf 4 | cherry 6 | saltFlake 12',
    s09: 'board:none | canape 7',
    s10: 'bowl:none | chickpea 34 | paprikaDust 20',
    s11: 'glass:chocoMilk',
    s12: 'board:none | perillaRoll 6 | sriracha 1',
    s13: 'bowl:chocoIce | bananaSlice 4 | cocoa 0',
    s14: 'plate:none | cheeseChip 9 | cherry 4',
    s15: 'board:none | chocoSquare 4 | walnut 5',
    s16: 'mug:brownie | cocoaDust 18',
    s17: 'board:none | salmonRoll 6 | lemonSlice 1',
    s18: 'board:none | appleSlice 6 | peanutDip 1 | cinnamon 10',
    s19: 'mug:eggbread | cheeseMelt 1',
    s20: 'board:none | jerky 7 | pepperdots 10',
    s21: 'plate:none | tomatoSlice 4 | mozzSlice 4 | basil 6 | balsamicDrop 8',
    s22: 'glass:cocktail | shrimp 7 | lemonSlice 1',
    s23: 'board:none | dipBowl 1 | cucumberStick 4 | carrotStick 4 | paprikaStick 4',
    s24: 'bowl:sweetmousse | cinnamon 24 | almondCrumb 6',
    s25: 'board:none | bark 5',
  };
  // 추가 레시피(recipes_extra.js 등)는 globalThis.ART_EXTRA 에 스펙을 둔다
  Object.assign(ART, G.ART_EXTRA || {});
  // 배경(식탁) 색 — 메뉴 분위기별
  // 뉴트럴 톤 배경(린넨·석재 느낌) — 모든 사진 톤을 통일
  const BG = { soup: '#E4E1D9', meal: '#E2E3DB', fish: '#DFE1DC', bf: '#E9E6DE', snack: '#E6E2DC', spicy: '#E5E0D8' };

  // ── 난수(레시피 id 고정)
  function seed(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  const f1 = n => Math.round(n * 10) / 10;
  const g = (x, y, r, s, body) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${Math.round(r)}) scale(${f1(s * 100) / 100})">${body}</g>`;
  const sh = (rx, ry, dy) => `<ellipse cx="1.5" cy="${dy || 2.5}" rx="${rx}" ry="${ry}" fill="#000" opacity=".14"/>`;
  const C = (x, y, r, fill, extra) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${extra || ''}/>`;
  const E = (x, y, rx, ry, fill, extra) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${extra || ''}/>`;
  const RR = (x, y, w, h, r, fill, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${extra || ''}/>`;
  const P = (d, fill, extra) => `<path d="${d}" fill="${fill}"${extra || ''}/>`;
  const L = (d, stroke, w, extra) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra || ''}/>`;

  // ── 재료 모양 (0,0 중심)
  const leafPath = (w, h) => `M${-w} 0 C${-w * .5} ${-h} ${w * .5} ${-h} ${w} 0 C${w * .5} ${h} ${-w * .5} ${h} ${-w} 0Z`;
  const K = {
    // 고기
    fillet: (r, glz) => sh(34, 22, 4) + P('M-34 -6 C-30 -22 10 -24 32 -12 C40 -6 38 10 28 16 C8 26 -28 22 -34 8Z', '#e3b47f') + P('M-28 -8 C-20 -18 8 -20 26 -10', '#f0cb9b', ' opacity=".7"') + [-18, -6, 6, 18].map(x => L(`M${x - 6} -14 L${x + 6} 14`, '#9a5c2c', 3.2, ' opacity=".55"')).join('') + (glz ? P('M-30 -4 C-24 -16 8 -18 28 -8 C34 4 26 14 10 18 C-10 20 -28 14 -30 -4Z', glz, ' opacity=".45"') : ''),
    chunk: r => sh(11, 8) + RR(-11, -8, 22, 16, 6, '#e6c08e') + RR(-8, -6, 12, 5, 3, '#f3d7ad', ' opacity=".8"') + L('M-5 3 L3 -3', '#b9844f', 1.6, ' opacity=".6"'),
    chunkSoy: r => sh(11, 8) + RR(-11, -8, 22, 16, 6, '#b97a3f') + RR(-8, -6, 12, 5, 3, '#d8a067', ' opacity=".8"') + E(3, 2, 4, 2, '#fff', ' opacity=".25"'),
    chunkRed: r => sh(11, 8) + RR(-11, -8, 22, 16, 6, '#c2482c') + RR(-8, -6, 12, 5, 3, '#e06a45', ' opacity=".8"') + E(3, 2, 4, 2, '#fff', ' opacity=".22"'),
    chunkGlaze: r => sh(12, 9) + P('M-12 -2 C-12 -10 -2 -11 6 -9 C13 -7 13 4 8 9 C1 13 -10 10 -12 -2Z', '#c7542d') + P('M-8 -5 C-4 -8 2 -8 6 -6', '#f0925f', ' opacity=".8"') + E(2, 3, 4, 2, '#fff', ' opacity=".25"'),
    chunkCrisp: r => sh(13, 9) + P('M-13 -3 C-12 -11 -1 -12 7 -10 C14 -7 14 5 9 9 C1 13 -11 10 -13 -3Z', '#d99a4c') + [[-6, -4], [0, -6], [5, 0], [-3, 4], [4, 6]].map(([x, y]) => C(x, y, 1.8, '#f2c37a')).join('') + P('M-9 -6 C-4 -9 2 -9 6 -7', '#b8742f', ' opacity=".5"'),
    chunkSpice: r => sh(10, 8) + RR(-10, -8, 20, 15, 5, '#cf8a49') + C(-4, -2, 1.3, '#8a3b1e') + C(3, 2, 1.1, '#8a3b1e') + C(5, -4, 1, '#8a3b1e'),
    chunkGrill: r => sh(16, 10) + RR(-16, -10, 32, 20, 8, '#d79a5e') + [-8, 0, 8].map(x => L(`M${x - 4} -8 L${x + 4} 8`, '#7a4521', 2.6, ' opacity=".7"')).join(''),
    thigh: r => sh(14, 10) + P('M-14 -4 C-12 -12 4 -13 11 -8 C16 -3 14 8 6 11 C-4 14 -15 8 -14 -4Z', '#a8652f') + P('M-9 -7 C-3 -10 4 -10 9 -7', '#cf8c4c', ' opacity=".8"') + E(2, 4, 4, 2, '#fff', ' opacity=".2"'),
    chickenslice: r => sh(18, 6) + RR(-18, -6, 36, 12, 6, '#ecd2ad') + RR(-18, -6, 36, 3, 2, '#c58a4f') + L('M-12 1 L12 1', '#dcb78a', 1, ' opacity=".7"'),
    chickenShred: r => sh(14, 4) + L('M-14 0 C-7 -3 0 3 7 -1 C10 -2 12 0 14 1', '#efd9b6', 5) + L('M-12 0 C-6 -2 0 2 6 -1', '#f8e8cc', 1.6),
    steakSliced: r => sh(40, 26, 5) + [0, 1, 2, 3, 4].map(i => g(-28 + i * 14, i % 2 ? 2 : -2, 8, 1, RR(-8, -24, 16, 48, 5, '#5c3220') + RR(-5.5, -21, 11, 42, 4, '#c35b55') + RR(-3, -17, 6, 34, 3, '#d97b72', ' opacity=".7"'))).join(''),
    porkStrip: r => sh(16, 6) + P('M-16 -3 C-9 -8 -2 2 5 -4 C10 -8 14 -4 16 -1 C13 4 9 6 4 3 C-3 -1 -10 8 -16 3Z', '#9b5532') + L('M-12 -2 C-6 -5 0 0 6 -3', '#c98656', 1.8, ' opacity=".8"'),
    beefStrip: r => sh(16, 6) + P('M-16 -3 C-9 -8 -2 2 5 -4 C10 -8 14 -4 16 -1 C13 4 9 6 4 3 C-3 -1 -10 8 -16 3Z', '#6e3a22') + L('M-12 -2 C-6 -5 0 0 6 -3', '#a5653e', 1.8, ' opacity=".8"'),
    beefSlice: r => sh(17, 10) + P('M-17 -6 C-10 -13 8 -12 16 -6 C19 0 15 9 4 10 C-8 12 -18 6 -17 -6Z', '#b65a55') + L('M-10 -4 C-4 0 4 -2 10 2', '#efc3bd', 1.6, ' opacity=".9"') + L('M-8 4 C-2 6 4 4 9 6', '#efc3bd', 1.2, ' opacity=".7"'),
    beefBit: r => sh(8, 6) + P('M-8 -4 C-4 -8 5 -7 8 -2 C9 4 3 7 -3 6 C-8 5 -10 0 -8 -4Z', '#6d3b26') + E(-1, -2, 3, 1.5, '#9a6040', ' opacity=".8"'),
    porkBelly: r => sh(20, 8) + RR(-20, -8, 40, 16, 4, '#e8c4ad') + RR(-20, -8, 40, 4, 2, '#f7efe6') + RR(-20, 1, 40, 2.5, 1, '#f7efe6', ' opacity=".8"') + RR(-20, 6, 40, 2, 1, '#9c6a4c'),
    crumble: r => sh(7, 5) + [[-4, -2, 4], [2, -3, 3.4], [4, 2, 3.6], [-2, 3, 3.2]].map(([x, y, s]) => C(x, y, s, '#7b4a2e')).join('') + C(-1, -1, 1.4, '#a9714a'),
    patty: r => sh(32, 26, 5) + E(0, 0, 32, 26, '#5a321f') + E(0, -2, 26, 20, '#6e3d24') + P('M-20 -6 C-10 -16 14 -14 22 -4 C16 6 -14 8 -20 -6Z', '#8a3c22', ' opacity=".55"') + E(-6, -8, 8, 3, '#fff', ' opacity=".18"'),
    cutlet: r => sh(36, 22, 4) + P('M-36 -4 C-34 -18 20 -24 34 -12 C40 -4 36 12 22 18 C-4 26 -38 14 -36 -4Z', '#d39a4f') + [...Array(22)].map((_, i) => C(-28 + (i * 7) % 56, -14 + Math.floor(i / 8) * 11 + (i % 3), 1.6, '#eac27f')).join('') + [-14, 0, 14].map(x => L(`M${x} -20 L${x + 2} 20`, '#a86d2f', 1.6, ' opacity=".5"')).join(''),
    jeon: r => sh(11, 10) + C(0, 0, 11, '#e7b84c') + C(0, 0, 8.5, '#d9a35a') + C(-3, -2, 1.2, '#e2552f') + C(3, 1, 1.2, '#4c9a3c') + C(0, 4, 1, '#e2552f') + E(-3, -5, 4, 1.5, '#fff', ' opacity=".25"'),
    sausageCoin: r => sh(6, 6) + C(0, 0, 6, '#b95f45') + C(0, 0, 4.4, '#e2a18b') + C(-1, -1, 1, '#f2c4b4'),
    sausageWhole: r => sh(30, 8) + RR(-30, -8, 60, 16, 8, '#b6593c') + [-16, -4, 8, 20].map(x => L(`M${x - 3} -6 L${x + 3} 6`, '#e5a58a', 2)).join('') + RR(-24, -6, 44, 3, 2, '#d9846a', ' opacity=".6"'),
    sausageBit: r => RR(-3, -3, 6, 6, 2, '#c9765a'),
    baconStrip: r => sh(24, 5) + P('M-24 -4 C-14 -8 -6 0 4 -4 C12 -7 18 -3 24 -4 L24 4 C18 5 12 1 4 4 C-6 8 -14 0 -24 4Z', '#b0472f') + L('M-22 0 C-14 -3 -6 3 4 0 C12 -3 18 1 22 0', '#efc9b5', 2),
    jerky: r => sh(16, 5) + P('M-16 -4 L14 -6 L16 3 L-14 5Z', '#6b2b1c') + L('M-12 -1 L12 -2', '#8f412b', 1.4),
    // 해산물
    salmonFillet: r => sh(34, 20, 4) + RR(-34, -20, 68, 40, 14, '#ef7f57') + [-20, -6, 8, 22].map(x => L(`M${x} -18 C${x + 6} -6 ${x - 4} 6 ${x + 4} 18`, '#fbd2bd', 2.6)).join('') + RR(-34, -20, 68, 8, 6, '#c9592f', ' opacity=".55"'),
    salmonCube: r => sh(8, 7) + RR(-8, -7, 16, 14, 3, '#f08a5d') + L('M-6 -2 C-2 0 2 -2 6 0', '#fcd4c0', 1.4) + L('M-6 3 C-2 5 2 3 6 5', '#fcd4c0', 1.2),
    salmonGlaze: r => sh(12, 8) + RR(-12, -8, 24, 16, 5, '#c8693d') + L('M-8 -2 C-3 1 3 -2 8 1', '#f2ae84', 1.6) + E(3, -3, 4, 1.6, '#fff', ' opacity=".3"'),
    salmonRose: r => sh(11, 10) + [0, 72, 144, 216, 288].map(a => g(0, 0, a, 1, E(0, -5, 6, 5, '#f39a84'))).join('') + C(0, 0, 4, '#e97f6a') + L('M-3 -1 C0 1 2 -1 3 1', '#fde0d6', 1),
    salmonRoll: r => sh(10, 10) + C(0, 0, 10, '#8fbf6a') + C(0, 0, 8, '#e9f3dc') + C(0, 0, 6, '#f39a84') + C(0, 0, 2.6, '#fbfaf6'),
    shrimp: r => sh(10, 9) + L('M-6 -8 C6 -12 12 0 6 8 C2 11 -4 9 -5 5', '#f28a5c', 8.5) + L('M-6 -8 C6 -12 12 0 6 8', '#fbc2a2', 2.4, ' opacity=".8"') + [[-1, -9], [5, -6], [8, 0], [5, 6]].map(([x, y]) => C(x, y, .9, '#fff', ' opacity=".7"')).join('') + P('M-6 4 L-11 1 L-10 8Z', '#e2683e'),
    squid: r => sh(13, 8) + RR(-13, -8, 26, 16, 5, r() > .4 ? '#d2553a' : '#f1d8cd') + [-6, 0, 6].map(x => L(`M${x - 3} -7 L${x + 3} 7`, '#fff', 1, ' opacity=".4"')).join('') + L('M-11 0 L11 0', '#fff', 1, ' opacity=".35"'),
    tunaFlake: r => sh(8, 6) + P('M-8 -3 C-5 -7 4 -7 7 -3 C9 2 4 6 -2 6 C-7 5 -9 1 -8 -3Z', '#d8b39b') + L('M-5 -1 L4 -2', '#ead1bf', 1.2),
    fishChunk: r => sh(15, 11) + RR(-15, -11, 30, 22, 8, '#f6f1e7') + [-6, 1, 8].map(x => L(`M${x} -9 C${x + 3} -3 ${x - 2} 3 ${x + 1} 9`, '#e3d9c6', 1.6)).join(''),
    // 두부·계란
    tofuCube: r => sh(8, 7) + RR(-8, -8, 16, 16, 2.5, '#f6f0df') + RR(-8, -8, 16, 4, 2, '#fffdf6') + RR(4, -8, 4, 16, 2, '#e7dcc2', ' opacity=".7"'),
    tofuSlab: r => sh(22, 15, 4) + RR(-22, -15, 44, 30, 5, '#e6b664') + RR(-18, -11, 36, 22, 4, '#efca83') + E(-6, -5, 8, 2.5, '#fff', ' opacity=".25"'),
    tofuSoft: r => sh(14, 11) + P('M-14 -2 C-14 -10 -4 -12 2 -10 C10 -12 15 -4 13 3 C12 10 2 12 -4 10 C-12 10 -15 5 -14 -2Z', '#fbf7ec') + E(-3, -4, 5, 2, '#fff', ''),
    tofuChip: r => sh(9, 9) + RR(-9, -9, 18, 18, 4, '#e0a650') + RR(-6, -6, 12, 12, 3, '#ebc075') + C(-2, 2, 1, '#c4492d') + C(3, -2, .8, '#c4492d'),
    tofuScramble: r => sh(40, 30, 4) + [...Array(18)].map((_, i) => { const a = i * 2.4, d = 6 + (i * 7) % 26; return C(Math.cos(a) * d, Math.sin(a) * d * .8, 7 - (i % 3), i % 2 ? '#f4e2a6' : '#efd68a'); }).join(''),
    eggFried: r => sh(20, 17, 3) + P('M-20 -2 C-20 -14 -6 -18 4 -16 C16 -14 21 -4 19 6 C17 16 4 19 -6 17 C-16 15 -20 8 -20 -2Z', '#fffdf7') + C(2, 0, 8, '#f5a91b') + E(-1, -3, 3, 1.6, '#fff', ' opacity=".55"'),
    eggHalf: r => sh(12, 9) + E(0, 0, 12, 9, '#fffdf6') + C(1, 0, 5.6, '#f6b62b') + C(2, 1, 3.6, '#f9c85a'),
    eggWhole: r => sh(12, 10) + E(0, 0, 12, 10, '#f3e6d1') + E(-3, -3, 4, 2, '#fff', ' opacity=".6"'),
    eggScramble: r => sh(13, 10) + [[-6, -3, 6], [3, -4, 6], [5, 3, 5.5], [-4, 4, 5.5], [0, 0, 5]].map(([x, y, s]) => C(x, y, s, '#f6d360')).join('') + C(-2, -3, 2, '#fbe69a'),
    omelet: r => sh(40, 22, 4) + P('M-40 4 C-38 -18 30 -26 40 -6 C44 4 34 18 10 20 C-14 22 -40 18 -40 4Z', '#f2c94c') + P('M-30 0 C-24 -14 20 -18 32 -6', '#f8dc80', ' opacity=".8"') + E(-12, 6, 10, 3, '#e1ab2e', ' opacity=".5"'),
    // 채소
    broc: r => sh(10, 9) + RR(-2, 0, 4, 10, 2, '#8bb764') + C(-5, -2, 5.5, '#2f7a38') + C(4, -3, 5.5, '#358a3e') + C(0, -7, 5, '#3f9446') + C(-1, -2, 4, '#4aa152') + C(-3, -5, 1.2, '#7cc47a') + C(3, -6, 1.2, '#7cc47a'),
    kingmush: r => sh(10, 13) + P('M-6 12 L-5 -2 C-10 -4 -10 -12 -4 -13 C0 -14 6 -14 9 -11 C12 -7 8 -3 5 -2 L6 12Z', '#ecdcbf') + P('M-8 -5 C-8 -11 -2 -13 4 -13 C8 -12 10 -9 8 -5', '#c8a77b', ' opacity=".7"'),
    mush: r => sh(9, 8) + P('M-9 1 C-9 -8 9 -8 9 1Z', '#b99a7a') + RR(-3, 0, 6, 7, 2, '#ead9c2') + P('M-7 0 C-6 -4 6 -4 7 0Z', '#d4bc9c', ' opacity=".8"'),
    enoki: r => sh(14, 4) + [-4, -2, 0, 2, 4].map(o => L(`M-14 ${o} C-4 ${o - 1} 4 ${o + 1} 12 ${o}`, '#f7f1e3', 1.5) + C(13, o, 1.6, '#e8dcc3')).join(''),
    garlicslice: r => E(0, 0, 4, 3, '#f6ecd3') + E(0, 0, 2.4, 1.6, '#ead9b5'),
    cabbage: r => sh(11, 8) + P('M-11 -2 C-10 -8 -2 -9 4 -8 C10 -6 12 2 8 6 C2 10 -8 9 -11 -2Z', '#d9e8bd') + L('M-8 0 C-2 -3 4 -2 8 1', '#eaf2d8', 1.6) + L('M-4 4 C0 2 4 3 6 4', '#c4d9a0', 1),
    cabbageShred: r => sh(26, 20, 4) + [...Array(26)].map((_, i) => L(`M${-22 + (i * 5) % 40} ${-18 + (i * 9) % 34} q 6 ${i % 2 ? 3 : -3} 12 0`, i % 3 ? '#e3eecd' : '#c9dfa4', 2)).join(''),
    onion: r => L('M-9 3 C-6 -5 6 -5 9 3', r() > .5 ? '#f3ead9' : '#e9d6e6', 2.6) + L('M-6 4 C-4 -1 4 -1 6 4', '#fbf6ec', 1.4),
    scallion: r => `<circle r="2.6" fill="none" stroke="${r() > .4 ? '#4d9c3a' : '#a9d27c'}" stroke-width="1.6"/>`,
    scallionShred: r => sh(30, 24, 4) + [...Array(40)].map((_, i) => L(`M${-26 + (i * 7) % 50} ${-22 + (i * 11) % 42} q 5 ${i % 2 ? 4 : -4} 12 ${i % 3 - 1}`, i % 3 ? '#5aa444' : '#d4ecb7', 1.6)).join(''),
    chive: r => L('M-10 0 L10 1', '#4f9a3c', 2) ,
    perilla: r => sh(14, 11) + P(leafPath(15, 13), '#3f7f3a') + L('M-13 0 L13 0', '#6aa65a', 1.2) + [-6, 0, 6].map(x => L(`M${x} 0 L${x + 4} -6 M${x} 0 L${x + 4} 6`, '#6aa65a', .9)).join(''),
    perillaShred: r => L('M-8 0 q4 -2 8 0 t8 0', '#3f7f3a', 1.8),
    lettuce: r => sh(18, 13) + P('M-18 0 C-16 -12 -4 -16 6 -14 C16 -12 20 -2 17 6 C13 14 2 16 -8 13 C-16 10 -19 6 -18 0Z', '#8fc25e') + P('M-14 0 C-10 -8 2 -10 10 -6', '#b5dc83', ' opacity=".8"') + L('M-14 2 C-4 0 6 2 14 0', '#6fa846', 1.4),
    lettuceCup: r => sh(26, 22, 4) + P('M-26 0 C-24 -18 -6 -24 8 -22 C22 -18 28 -6 25 6 C20 20 2 24 -10 20 C-22 16 -27 10 -26 0Z', '#a6d16f') + P('M-18 -2 C-12 -12 8 -14 16 -6 C18 4 8 12 -4 12 C-14 10 -18 6 -18 -2Z', '#6d3b26') + [[-8, -4], [0, -8], [6, 0], [-4, 4], [8, 6]].map(([x, y]) => C(x, y, 3, '#e0442f')).join('') + C(-2, 0, 4, '#f1d35c', ' opacity=".9"'),
    spinachBit: r => P(leafPath(6, 4), '#2f6d2f') + L('M-5 0 L5 0', '#4d8f45', .7),
    zuc: r => sh(9, 6) + P('M-9 0 A9 9 0 0 1 9 0Z', '#3f7a2e') + P('M-7.6 0 A7.6 7.6 0 0 1 7.6 0Z', '#dcebb4') + C(-3, -3, .8, '#bcd38d') + C(3, -3, .8, '#bcd38d'),
    paprika: r => L('M-10 0 C-4 -2 4 -2 10 0', r() > .5 ? '#e2412c' : '#f3b329', 4.2),
    cucumberSlice: r => sh(7, 7) + C(0, 0, 7, '#3d7d2d') + C(0, 0, 5.8, '#d6ecb6') + [0, 72, 144, 216, 288].map(a => g(0, 0, a, 1, E(0, -2.4, .9, 1.5, '#eef7de'))).join(''),
    cucumberJ: r => L('M-10 0 L10 0', '#7fb553', 2.6) + L('M-10 .6 L10 .6', '#d8ecbc', 1),
    cucumberStick: r => sh(24, 4) + RR(-24, -4, 48, 8, 3, '#d6ecb6') + RR(-24, -4, 48, 2.4, 1.2, '#3d7d2d'),
    tomatoSlice: r => sh(14, 14) + C(0, 0, 14, '#e2432f') + C(0, 0, 11, '#ef6a4f') + [0, 90, 180, 270].map(a => g(0, 0, a, 1, E(0, -6, 3, 4, '#f6a080'))).join('') + C(0, 0, 3, '#f8b398'),
    tomatoDice: r => RR(-3.5, -3.5, 7, 7, 1.6, '#e2432f') + RR(-2, -2, 3, 3, 1, '#f48f74'),
    cherry: r => sh(7, 7) + C(0, 0, 7, '#e23d2a') + C(-2.5, -2.5, 2.2, '#ff8a73', ' opacity=".8"') + P('M0 -7 l1.5 -2 l1 2 l2 -.5 l-1.5 1.5Z', '#3f8a35'),
    cherryHalf: r => sh(7, 7) + C(0, 0, 7, '#e23d2a') + C(0, 0, 5.2, '#f2725a') + C(-2, 0, 1.2, '#fbe0a6') + C(2, 0, 1.2, '#fbe0a6') + C(0, 2.4, 1.1, '#fbe0a6'),
    carrot: r => RR(-8, -1.6, 16, 3.2, 1.6, '#f08a2c'),
    carrotDice: r => RR(-2, -2, 4, 4, 1, '#f08a2c'),
    carrotStick: r => sh(24, 4) + RR(-24, -3.6, 48, 7.2, 3.6, '#f08a2c') + RR(-24, -3.6, 48, 2, 1, '#f7ae63'),
    paprikaStick: r => sh(22, 4) + RR(-22, -4, 44, 8, 3.5, '#f3b329') + RR(-22, -4, 44, 2, 1, '#f8d070'),
    sprout: r => L('M-10 0 C-4 -2 4 2 9 0', '#f4efdc', 1.6) + E(10, 0, 2.2, 1.6, '#e8de9a'),
    kimchi: r => sh(9, 7) + P('M-9 -4 C-4 -8 6 -7 9 -2 C10 4 4 8 -2 7 C-8 6 -11 0 -9 -4Z', '#d0472a') + L('M-6 -2 C-2 -4 3 -3 7 -1', '#f2a27c', 1.8) + C(2, 3, 1, '#8a2414'),
    bokchoy: r => sh(16, 9) + P('M-16 0 C-12 -10 6 -12 16 -4 L16 4 C6 12 -12 10 -16 0Z', '#3f8f3a') + P('M-16 0 C-8 -3 0 -3 6 0 C0 3 -8 3 -16 0Z', '#e5f1cf'),
    radishSlice: r => sh(11, 11) + RR(-11, -11, 22, 22, 3, '#f7f3ea') + RR(-11, -11, 22, 22, 3, 'none', ' stroke="#e5dccb" stroke-width="1.2"'),
    radishRed: r => sh(24, 18, 4) + [...Array(30)].map((_, i) => L(`M${-20 + (i * 7) % 38} ${-16 + (i * 13) % 30} l 10 ${i % 2 ? 2 : -2}`, i % 4 ? '#e0553a' : '#f6d6c6', 2.2)).join(''),
    eggplant: r => sh(9, 9) + C(0, 0, 9, '#4d2c5e') + C(0, 0, 7, '#eadbb0') + C(0, 0, 4, '#d9c08a', ' opacity=".6"'),
    avocado: r => sh(26, 12, 3) + [0, 1, 2, 3, 4].map(i => g(-12 + i * 6, 0, -30 + i * 15, 1, P('M-3 -12 C4 -12 6 -4 5 4 C4 10 0 13 -3 12 C-6 6 -6 -6 -3 -12Z', '#3d5e2a') + P('M-2 -10 C3 -10 4 -4 3 4 C2 8 0 10 -2 9 C-4 4 -4 -4 -2 -10Z', '#b5d073'))).join(''),
    potato: r => '',
    lemonSlice: r => sh(10, 10) + C(0, 0, 10, '#f2cc32') + C(0, 0, 8.4, '#fbe98e') + [0, 60, 120, 180, 240, 300].map(a => g(0, 0, a, 1, L('M0 0 L0 -7.5', '#f2cc32', 1))).join(''),
    lime: r => sh(9, 6) + P('M-9 0 A9 9 0 0 1 9 0Z', '#5e9a2b') + P('M-7.5 0 A7.5 7.5 0 0 1 7.5 0Z', '#d6ec92'),
    basil: r => P(leafPath(5, 3.4), '#3e9a3e') + L('M-4 0 L4 0', '#7cc56a', .6),
    herb: r => P(leafPath(3.2, 2), '#4c8f3c'),
    corn: r => C(0, 0, 2, '#f5c933'),
    // 과일·곡물·기타
    blueberry: r => C(0, 0, 3.8, '#36457f') + C(-1, -1, 1.2, '#8693c4', ' opacity=".7"') + C(1, 1.6, .7, '#1e2650'),
    bananaSlice: r => sh(6, 6) + C(0, 0, 6, '#f6e7a8') + C(0, 0, 4.4, '#fbf2c9') + C(0, 0, 1.2, '#d9c07a'),
    appleSlice: r => sh(14, 6) + P('M-14 2 C-8 -6 8 -6 14 2 C8 0 -8 0 -14 2Z', '#c9362e') + P('M-13 2 C-8 -4 8 -4 13 2 C8 1 -8 1 -13 2Z', '#fbf1d4', ' transform="translate(0 1)"'),
    sweetpotato: r => sh(26, 14, 4) + E(0, 0, 26, 14, '#7c3a5a') + E(0, 0, 21, 10, '#f2b44a') + E(-6, -3, 8, 3, '#f8d07f', ' opacity=".8"'),
    almond: r => P('M0 -6 C4 -4 4 4 0 6 C-4 4 -4 -4 0 -6Z', '#b77a46') + L('M0 -4 L0 4', '#94592c', .7),
    almondCrumb: r => P('M-2 -1.5 L2 -2 L1.6 1.6 L-1.8 1.4Z', '#d7b088'),
    walnut: r => sh(6, 5) + P('M-6 0 C-6 -5 -1 -6 0 -3 C1 -6 6 -5 6 0 C6 5 1 6 0 3 C-1 6 -6 5 -6 0Z', '#9a6a3c') + L('M0 -3 L0 3', '#6f4622', .8),
    chickpea: r => C(0, 0, 4.2, '#d39a4e') + C(-1.2, -1.2, 1.6, '#eac27f'),
    edamamePod: r => sh(13, 5) + P('M-13 0 C-11 -6 11 -6 13 0 C11 6 -11 6 -13 0Z', '#6aa84a') + C(-6, 0, 3, '#8cc36a') + C(0, 0, 3, '#8cc36a') + C(6, 0, 3, '#8cc36a'),
    edamame: r => E(0, 0, 3.6, 3, '#8cc36a') + C(-1, -1, 1, '#c3e3a1'),
    cheeseMelt: r => P('M-10 -4 C-6 -10 6 -10 10 -5 C12 1 8 8 0 8 C-8 9 -12 3 -10 -4Z', '#f6d264', ' opacity=".92"') + E(-2, -3, 4, 1.6, '#fff', ' opacity=".35"'),
    mozzSlice: r => sh(11, 11) + C(0, 0, 11, '#fbf8ef') + E(-3, -3, 4, 2, '#fff', ''),
    cheeseChip: r => sh(10, 10) + P('M-10 0 C-10 -7 -3 -10 2 -9 C9 -8 11 -1 9 5 C6 10 -4 11 -8 6 C-10 4 -10 2 -10 0Z', '#e6a63d') + [[-4, -3], [3, 2], [-2, 4], [4, -4]].map(([x, y]) => C(x, y, 1.6, '#f6d27a')).join(''),
    cottage: r => sh(9, 7) + [[-4, -2, 4], [2, -3, 3.6], [4, 2, 3.6], [-2, 3, 3.4], [0, 0, 3]].map(([x, y, s]) => C(x, y, s, '#fbf8ef')).join(''),
    yogurtDollop: r => sh(10, 9) + C(0, 0, 10, '#fbfaf5') + L('M-6 0 C-4 -5 4 -5 5 0 C4 3 -2 3 -2 0', '#e9e5da', 1.4),
    ssamjang: r => sh(11, 11) + C(0, 0, 11, '#f7f2e8') + C(0, 0, 8, '#9a4a2a') + C(-2, -2, 2, '#c06b46'),
    dip: r => sh(11, 11) + C(0, 0, 11, '#f7f2e8') + C(0, 0, 8, '#6b4a2e') + C(-2, -2, 1.6, '#e2552f'),
    peanutDip: r => sh(12, 12) + C(0, 0, 12, '#f7f2e8') + C(0, 0, 9, '#c8894a') + L('M-5 -1 C-2 -4 3 -3 5 0', '#e0ae74', 1.4),
    mustardDip: r => sh(10, 10) + C(0, 0, 10, '#f7f2e8') + C(0, 0, 7.4, '#d9a62b') + [[-2, -2], [2, 1], [-1, 3]].map(([x, y]) => C(x, y, .9, '#8a5a1b')).join(''),
    dipBowl: r => sh(22, 22, 4) + C(0, 0, 22, '#f7f2e8') + C(0, 0, 18, '#fbfaf3') + L('M-9 -2 C-6 -9 6 -9 8 -2 C6 4 -3 4 -3 -1', '#e6e1d4', 2) + [[-5, 4], [4, 6], [6, -5]].map(([x, y]) => C(x, y, 1.1, '#4c8f3c')).join(''),
    milkCup: r => sh(16, 16, 3) + C(0, 0, 16, '#e7e2d6') + C(0, 0, 13, '#fbfaf5'),
    butter: r => RR(-5, -4, 10, 8, 2, '#f8e39a') + E(-1, -2, 2.5, 1, '#fff', ' opacity=".6"'),
    toastAvo: r => sh(34, 30, 5) + RR(-34, -30, 68, 60, 14, '#c98c43') + RR(-29, -25, 58, 50, 10, '#ecc888') + P('M-26 -18 C-18 -24 18 -24 26 -14 C30 4 22 20 0 22 C-20 22 -30 6 -26 -18Z', '#a9c96a') + [[-10, -6], [6, -10], [12, 6], [-6, 10]].map(([x, y]) => C(x, y, 2, '#7fa64a')).join(''),
    toastSalmon: r => sh(28, 24, 4) + RR(-28, -24, 56, 48, 12, '#c98c43') + RR(-24, -20, 48, 40, 9, '#f4f0e6') + [0, 1, 2].map(i => g(-12 + i * 12, (i % 2) * 4 - 2, 20, 1, P('M-8 -10 C0 -12 8 -6 8 2 C6 10 -4 12 -8 6 C-10 0 -10 -6 -8 -10Z', '#f39a84'))).join(''),
    toastRicotta: r => sh(28, 24, 4) + RR(-28, -24, 56, 48, 12, '#c98c43') + RR(-24, -20, 48, 40, 9, '#ecc888') + P('M-20 -14 C-10 -20 14 -18 20 -10 C22 6 14 16 0 16 C-16 16 -22 6 -20 -14Z', '#fbf8ef'),
    pancake: r => sh(26, 24, 4) + C(0, 0, 26, '#c9893f') + C(0, 0, 22, '#e2ad5f') + E(-6, -8, 10, 4, '#f0c987', ' opacity=".7"'),
    wrapHalf: r => sh(22, 22, 4) + C(0, 0, 22, '#e7c58d') + C(0, 0, 18, '#f3dcb0') + C(-4, -3, 8, '#9cc75f') + C(5, 2, 7, '#ecd2ad') + C(-2, 7, 5, '#e2432f'),
    kimbap: r => sh(13, 13) + C(0, 0, 13, '#1f2a22') + C(0, 0, 11, '#2b3a2e') + C(0, 0, 9.4, '#f6d360') + C(-3, -2, 3.2, '#e4c7a7') + C(3, -1, 2.2, '#6aa84a') + C(0, 4, 2.4, '#d9b39b'),
    ricepaperRoll: r => sh(30, 10, 3) + RR(-30, -10, 60, 20, 10, '#f3efe3', ' opacity=".95"') + RR(-24, -5, 48, 3, 1.5, '#f08a2c', ' opacity=".55"') + RR(-24, -1, 48, 3, 1.5, '#7fb553', ' opacity=".55"') + RR(-24, 3, 48, 3, 1.5, '#e2412c', ' opacity=".45"') + RR(-28, -8, 56, 4, 2, '#fff', ' opacity=".6"'),
    perillaRoll: r => sh(22, 7) + RR(-22, -7, 44, 14, 7, '#3f7f3a') + RR(-18, -4, 36, 3, 1.5, '#6aa65a') + C(22, 0, 5, '#efd9b6'),
    canape: r => sh(10, 10) + C(0, 0, 10, '#3d7d2d') + C(0, 0, 8.6, '#d6ecb6') + C(0, -1, 6, '#d8b39b') + C(-1, -3, 1.2, '#4d9c3a'),
    chocoSquare: r => sh(10, 10) + RR(-10, -10, 20, 20, 2, '#3e2419') + RR(-8, -8, 16, 16, 1.5, '#4d2c1f') + L('M-8 0 L8 0 M0 -8 L0 8', '#2d1810', 1),
    bark: r => sh(18, 13) + P('M-18 -6 L-2 -13 L16 -8 L18 8 L2 13 L-16 9Z', '#fbf8ef') + [[-8, -4], [6, -6], [10, 4], [-4, 6], [0, -1]].map(([x, y], i) => C(x, y, 2.4, i % 2 ? '#36457f' : '#3e2419')).join(''),
    jarSpoon: r => '',
    okonomi: r => sh(40, 38, 5) + C(0, 0, 40, '#c98b3f') + C(0, 0, 36, '#dfa95a') + P('M-28 -10 C-20 -24 22 -26 30 -8 C34 10 18 26 -2 26 C-22 26 -34 10 -28 -10Z', '#6a3a20', ' opacity=".85"'),
    // 소스 장식
    mayo: r => L('M-30 -12 L-18 -4 L-24 4 L-10 10 L-16 18 L0 22', '#fbfaf3', 2.6) + L('M10 -20 L22 -12 L16 -4 L30 2', '#fbfaf3', 2.6),
    sriracha: r => L('M-22 -14 C-10 -18 0 -8 10 -12 C18 -15 24 -8 28 -4', '#e0442f', 2.4),
    // 고명(아주 작은 것)
    sesame: r => E(0, 0, 1.4, .8, '#f5ecd2'),
    pepperdots: r => C(0, 0, .7, '#2c2a26'),
    chili: r => `<circle r="2.4" fill="none" stroke="#d63c2a" stroke-width="1.6"/>`,
    chiliFlake: r => RR(-1, -.6, 2, 1.2, .4, '#c83a26'),
    parm: r => C(0, 0, .9, '#f8f1da'),
    chia: r => C(0, 0, .8, '#3a3a3a'),
    cinnamon: r => C(0, 0, .8, '#8a4f24', ' opacity=".8"'),
    cocoaDust: r => C(0, 0, 1, '#4d2c1f', ' opacity=".7"'),
    paprikaDust: r => C(0, 0, .8, '#c8432c'),
    saltFlake: r => RR(-.9, -.9, 1.8, 1.8, .3, '#ffffff'),
    seaweedBits: r => RR(-2, -1, 4, 2, .5, '#1f2a22'),
    seaweedStrip: r => L('M-8 0 C-4 -3 4 3 8 0', '#3a4a2a', 3) ,
    balsamicDrop: r => C(0, 0, 1.6, '#3b1f19'),
    ice: r => sh(8, 8) + RR(-7, -7, 14, 14, 3, '#e9f4f7', ' opacity=".85"') + RR(-5, -5, 6, 3, 1.5, '#fff', ''),
    spoon: r => '', cocoa: r => '',
    // 면·곁들임 덩어리 (그릇 가운데 둥지 모양)
    konjacNoodle: r => [...Array(16)].map((_, i) => { const a = i * 0.9, rr = 10 + (i % 5) * 4; return `<path d="M${f1(Math.cos(a) * rr - 14)} ${f1(Math.sin(a) * rr)} a${rr} ${f1(rr * .8)} 0 1 1 ${f1(rr * 1.5)} ${f1(rr * .3)}" fill="none" stroke="${i % 3 ? '#e3e7dc' : '#f6f8f1'}" stroke-width="3.2" stroke-linecap="round"/>`; }).join(''),
    tofuNoodle: r => [...Array(16)].map((_, i) => { const a = i * 0.9, rr = 10 + (i % 5) * 4; return `<path d="M${f1(Math.cos(a) * rr - 14)} ${f1(Math.sin(a) * rr)} a${rr} ${f1(rr * .8)} 0 1 1 ${f1(rr * 1.5)} ${f1(rr * .3)}" fill="none" stroke="${i % 3 ? '#efdfbf' : '#f8ecd4'}" stroke-width="3.4" stroke-linecap="round"/>`; }).join(''),
    cauli: r => sh(22, 18, 3) + E(0, 0, 22, 18, '#f1ecdf') + [...Array(22)].map((_, i) => C(f1(Math.cos(i * 2.4) * (4 + i % 4 * 4.5)), f1(Math.sin(i * 2.4) * (3 + i % 4 * 3.5)), 2.2, i % 2 ? '#faf7ee' : '#e4dcc7')).join(''),
  };
  const TINY = new Set(['sesame', 'pepperdots', 'chili', 'chiliFlake', 'parm', 'chia', 'cinnamon', 'cocoaDust', 'paprikaDust', 'saltFlake', 'seaweedBits', 'balsamicDrop', 'scallion', 'herb', 'basil', 'carrotDice', 'almondCrumb', 'corn']);
  const OVER = new Set(['mayo', 'sriracha']); // 맨 위에 덮는 소스
  const BIG = new Set(['konjacNoodle', 'tofuNoodle', 'fillet', 'steakSliced', 'patty', 'cutlet', 'salmonFillet', 'omelet', 'okonomi', 'toastAvo', 'tofuScramble', 'scallionShred', 'cabbageShred', 'radishRed']);

  // ── 바닥(그릇 속)
  function base(kind, r, R, v) {
    if (v === 'plate' && ['soy', 'red', 'oil', 'tomato'].includes(kind)) {
      const col = { soy: ['#8a5a34', '#b9824f'], red: ['#c4442b', '#ea7a52'], oil: ['#e3b85e', '#f6d88f'], tomato: ['#c9472f', '#ea7a56'] }[kind];
      const pts = [...Array(10)].map((_, i) => { const a = i / 10 * 6.283, d = R * (.72 + r() * .14); return [100 + Math.cos(a) * d, 100 + Math.sin(a) * d]; });
      let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`; for (let i = 0; i < 10; i++) { const p = pts[(i + 1) % 10], q = pts[i]; const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; d += ` Q${f1(q[0])} ${f1(q[1])} ${f1(mx)} ${f1(my)}`; }
      return P(d + 'Z', col[0], ' opacity=".9"') + E(80, 78, 18, 6, col[1], ' opacity=".5" transform="rotate(-30 80 78)"');
    }
    const grains = (n, cols, rr) => [...Array(n)].map((_, i) => { const a = r() * 6.283, d = Math.sqrt(r()) * (R - 4); return `<ellipse cx="${f1(100 + Math.cos(a) * d)}" cy="${f1(100 + Math.sin(a) * d)}" rx="${rr}" ry="${rr * .55}" transform="rotate(${Math.round(r() * 180)} ${f1(100 + Math.cos(a) * d)} ${f1(100 + Math.sin(a) * d)})" fill="${cols[i % cols.length]}"/>`; }).join('');
    const disk = c => C(100, 100, R, c);
    const broth = (c, oil) => disk(c) + C(100, 100, R, 'none', ` stroke="#000" stroke-opacity=".12" stroke-width="5"`) + [...Array(9)].map(() => { const a = r() * 6.283, d = r() * (R - 10); return E(f1(100 + Math.cos(a) * d), f1(100 + Math.sin(a) * d), f1(2 + r() * 4), f1(1.4 + r() * 2), oil, ' opacity=".5"'); }).join('');
    switch (kind) {
      case 'rice': return disk('#f6f3ea') + grains(120, ['#ffffff', '#ece7da'], 2.6);
      case 'cauli': return disk('#f1ecdf') + grains(110, ['#faf7ee', '#e4dcc7'], 2.4);
      case 'kimchirice': return disk('#e0884f') + grains(120, ['#f1a46c', '#c9673a', '#f6c08f'], 2.6);
      case 'red': return broth('#c8432c', '#f08b5a');
      case 'mapa': return broth('#b5402a', '#e7713f');
      case 'clear': return broth('#ecdcb8', '#fff3d6');
      case 'cold': return broth('#efe6cf', '#ffffff');
      case 'doenjang': return broth('#a77a45', '#d1a56b');
      case 'miyeok': return broth('#8b7a4a', '#c3ae78');
      case 'tomato': return broth('#c9472f', '#ea7a56');
      case 'curry': return broth('#d79a2e', '#f2c45c');
      case 'cream': return broth('#efe5cf', '#fff9ea');
      case 'soy': return broth('#8a5a34', '#c18a55');
      case 'oil': return broth('#e9c26a', '#fbe3a0');
      case 'greek': return disk('#fbfaf5') + L(`M${100 - R * .5} 100 C${100 - R * .4} ${100 - R * .5} ${100 + R * .5} ${100 - R * .5} ${100 + R * .5} 100 C${100 + R * .4} ${100 + R * .4} ${100 - R * .2} ${100 + R * .4} ${100 - R * .1} 100`, '#ebe6da', 2.4);
      case 'cottage': return disk('#fbf8ef') + grains(60, ['#ffffff', '#efe9da'], 4);
      case 'oat': return disk('#e7d3ad') + grains(90, ['#f2e3c4', '#d4b989'], 3);
      case 'choco': return disk('#5b3626') + grains(30, ['#6e4430'], 2);
      case 'chocoIce': return disk('#8a5a3e') + L(`M${100 - R * .5} 100 C${100 - R * .4} ${100 - R * .5} ${100 + R * .5} ${100 - R * .5} ${100 + R * .5} 100`, '#a5704f', 3);
      case 'sweetmousse': return disk('#f2c27c') + L(`M${100 - R * .5} 100 C${100 - R * .4} ${100 - R * .5} ${100 + R * .5} ${100 - R * .5} ${100 + R * .5} 100`, '#f8dca6', 3);
      case 'steamegg': return disk('#f6d35c') + C(100, 100, R - 3, 'none', ' stroke="#e4b23c" stroke-width="3"') + grains(14, ['#f9e08a'], 6);
      case 'leaves': return disk('#cfe3ad') + [...Array(16)].map(() => { const a = r() * 6.283, d = Math.sqrt(r()) * (R - 14); return g(100 + Math.cos(a) * d, 100 + Math.sin(a) * d, r() * 360, .9 + r() * .4, K.lettuce(r)); }).join('');
      case 'tofuNoodle': return noodles('#efdfbf', '#f8ecd4', r, R);
      case 'konjacNoodle': return noodles('#e3e7dc', '#f6f8f1', r, R);
      case 'tomatoNoodle': return noodles('#e9e6da', '#f6f4ec', r, R) + disk('#c9472f" opacity=".55');
      case 'banana': return disk('#f3e4b6') + C(100, 100, R - 4, 'none', ' stroke="#fbf3d9" stroke-width="6"') + grains(18, ['#fbf3d9'], 5);
      case 'chocoMilk': return disk('#8a5a3e') + C(100, 100, R - 4, 'none', ' stroke="#b98a68" stroke-width="6"') + grains(16, ['#a87a58'], 4);
      case 'cocktail': return disk('#f4f1e8') + grains(10, ['#e9f4f7'], 9) + C(100, 100, 18, '#e0442f') + C(97, 97, 5, '#f07a60');
      case 'eggmuffin': return disk('#f2c94c') + grains(20, ['#f7dc7f'], 6);
      case 'cheesecake': return disk('#f4e8cb') + C(100, 100, R - 2, 'none', ' stroke="#d9a64f" stroke-width="5"') + E(92, 92, 16, 6, '#fff', ' opacity=".4"');
      case 'brownie': return disk('#4a2a1d') + grains(26, ['#5e3828', '#3a2016'], 4) + L('M80 96 C90 86 112 88 120 100', '#6b412e', 3);
      case 'eggbread': return disk('#e2b25a') + C(106, 96, 16, '#fffdf6') + C(107, 96, 8, '#f5a91b') + grains(14, ['#edc77e'], 4);
      case 'balsamic': return L('M70 140 C90 150 130 148 150 134', '#5a2a20', 5, ' opacity=".7"');
      case 'sauce': return '';
      default: return '';
    }
  }
  function noodles(c1, c2, r, R) {
    let s = '';
    for (let i = 0; i < 26; i++) { const a = r() * 6.283, d = r() * (R - 18), x = 100 + Math.cos(a) * d, y = 100 + Math.sin(a) * d, rr = 8 + r() * 12; s += `<path d="M${f1(x - rr)} ${f1(y)} a${f1(rr)} ${f1(rr * .8)} 0 1 1 ${f1(rr * 1.6)} ${f1(rr * .3)}" fill="none" stroke="${i % 3 ? c1 : c2}" stroke-width="3.4" stroke-linecap="round"/>`; }
    return s;
  }

  // ── 그릇
  function vessel(v, inner) {
    const shadow = (rx, ry) => E(104, 108, rx, ry, '#000', ' opacity=".13"') + E(102, 105, rx - 4, ry - 4, '#000', ' opacity=".08"');
    switch (v) {
      case 'plate': return { R: 66, under: shadow(86, 84) + C(100, 100, 86, '#f6f5f0') + C(100, 100, 86, 'none', ' stroke="#dcd9d0" stroke-width="1.2"') + C(100, 100, 68, '#efeee8') + C(100, 100, 68, 'none', ' stroke="#e2dfd6" stroke-width="1.5"'), over: L('M40 60 A70 70 0 0 1 80 26', '#fff', 3, ' opacity=".8"') };
      case 'bowl': return { R: 64, under: shadow(82, 80) + C(100, 100, 80, '#e9e7e1') + C(100, 100, 80, 'none', ' stroke="#d6d3ca" stroke-width="1.5"') + C(100, 100, 66, '#f4f3ee'), over: C(100, 100, 64, 'none', ' stroke="#000" stroke-opacity=".08" stroke-width="5"') + L('M44 58 A64 64 0 0 1 76 30', '#fff', 3, ' opacity=".7"') };
      case 'bowlDark': return { R: 64, under: shadow(82, 80) + C(100, 100, 80, '#3a3a37') + C(100, 100, 74, '#454541') + C(100, 100, 66, '#f8f6f0'), over: C(100, 100, 64, 'none', ' stroke="#000" stroke-opacity=".1" stroke-width="5"') + L('M30 70 A74 74 0 0 1 70 30', '#8a8a84', 2.4, ' opacity=".6"') };
      case 'pot': return { R: 62, under: shadow(86, 84) + C(100, 100, 84, '#2b2a27') + C(100, 100, 78, '#353430') + C(100, 100, 68, '#403e39') + RR(176, 92, 16, 16, 5, '#2b2a27') + RR(8, 92, 16, 16, 5, '#2b2a27'), over: C(100, 100, 62, 'none', ' stroke="#000" stroke-opacity=".18" stroke-width="5"') + L('M30 72 A72 72 0 0 1 72 28', '#6d6a63', 2.4, ' opacity=".6"') };
      case 'pan': return { R: 70, under: E(104, 108, 84, 82, '#000', ' opacity=".14"') + RR(176, 90, 44, 20, 10, '#2a2a2a') + C(100, 100, 84, '#2e2e2e') + C(100, 100, 76, '#3c3c3c') + C(100, 100, 72, '#444'), over: L('M34 66 A72 72 0 0 1 66 32', '#777', 2, ' opacity=".6"') };
      case 'board': return { R: 70, under: `<rect x="18" y="26" width="168" height="154" rx="6" fill="#000" opacity=".13"/>` + RR(14, 20, 172, 160, 6, '#c2ae92') + [...Array(7)].map((_, i) => L(`M24 ${38 + i * 20} C70 ${34 + i * 20} 130 ${44 + i * 20} 178 ${38 + i * 20}`, '#b19c7e', 1.2, ' opacity=".6"')).join('') + RR(14, 20, 172, 160, 6, 'none', ' stroke="#a8937a" stroke-width="1.5"'), over: '' };
      case 'glass': return { R: 54, under: shadow(66, 64) + C(100, 100, 66, '#eef4f5', ' opacity=".9"') + C(100, 100, 66, 'none', ' stroke="#d5e0e2" stroke-width="2"'), over: L('M60 52 A56 56 0 0 1 92 40', '#fff', 4, ' opacity=".8"') + (inner ? L('M112 92 L190 30', '#2f6b52', 7) + L('M112 92 L190 30', '#4f9a76', 2.4) : '') };
      case 'mug': return { R: 54, under: shadow(70, 68) + RR(150, 86, 42, 28, 13, '#e2dbcd') + RR(160, 93, 20, 14, 7, '#000', ' opacity=".08"') + C(100, 100, 68, '#ede7db') + C(100, 100, 60, '#f7f3ea'), over: L('M48 62 A58 58 0 0 1 80 42', '#fff', 3, ' opacity=".7"') };
      case 'jar': return { R: 56, under: shadow(72, 70) + C(100, 100, 70, '#e5eef0', ' opacity=".95"') + C(100, 100, 70, 'none', ' stroke="#c9d6d9" stroke-width="2.4"') + C(100, 100, 62, '#f4f8f9'), over: L('M46 60 A60 60 0 0 1 78 38', '#fff', 4, ' opacity=".85"') };
    }
  }

  // ── 배치
  function layout(v, groups, r, R) {
    let out = '';
    const placed = [];
    const free = (x, y, d) => placed.every(([px, py, pd]) => Math.hypot(px - x, py - y) > (pd + d) * .55);
    const put = (x, y, rot, s, kind, rad) => { placed.push([x, y, rad]); out += g(x, y, rot, s, K[kind](r)); };
    const main = groups.filter(q => !TINY.has(q.k) && !OVER.has(q.k) && q.n > 0);
    const tiny = groups.filter(q => TINY.has(q.k) && q.n > 0);
    const over = groups.filter(q => OVER.has(q.k));
    if (v === 'board') {
      // 도마: 주인공은 줄 맞춰 크게, 나머지는 빈 곳에
      const DIPS = ['dipBowl', 'peanutDip', 'ssamjang', 'mustardDip', 'milkCup'];
      const hero = main.find(q => !DIPS.includes(q.k));
      const dips = main.filter(q => DIPS.includes(q.k));
      const rest = main.filter(q => q !== hero && !DIPS.includes(q.k));
      const W = dips.length ? 124 : 150, x0 = dips.length ? 24 : 25;
      dips.forEach((q, i) => put(160, dips.length > 1 ? 62 + i * 60 : 100, 0, 1.15, q.k, 26));
      if (hero) {
        const n = hero.n, cols = n <= 2 ? n : n <= 4 ? 2 : 3, rows = Math.ceil(n / cols);
        const sc = n <= 2 ? 1.25 : n <= 4 ? 1.35 : 1.3;
        for (let i = 0; i < n; i++) { const c = i % cols, ro = Math.floor(i / cols); const x = x0 + (c + .5) * (W / cols) + (r() - .5) * 5, y = 30 + (ro + .5) * (140 / rows) + (r() - .5) * 5; put(x, y, (r() - .5) * 24, sc, hero.k, 22 * sc); }
      }
      rest.forEach(q => { for (let i = 0; i < q.n; i++) { let x, y, t = 0; do { x = 26 + r() * (W - 10); y = 32 + r() * 136; } while (!free(x, y, 12) && ++t < 60); put(x, y, r() * 360, 1.1, q.k, 12); } });
    } else if (v === 'glass' || v === 'mug' || v === 'jar') {
      main.forEach(q => { for (let i = 0; i < q.n; i++) { let x, y, t = 0; do { const a = r() * 6.283, d = Math.sqrt(r()) * (R - 14); x = 100 + Math.cos(a) * d; y = 100 + Math.sin(a) * d; } while (!free(x, y, 10) && ++t < 30); put(x, y, r() * 360, 1, q.k, 10); } });
    } else {
      const hero = main[0]; const others = main.slice(1);
      const scatter = v === 'pot' || v === 'pan';
      const all = scatter ? main : others;
      if (!scatter && hero) {
        if (BIG.has(hero.k)) { put(v === 'plate' ? 90 : 96, 96, (r() - .5) * 24, v === 'plate' ? 1.12 : .9, hero.k, 40); }
        else { for (let i = 0; i < hero.n; i++) { let x, y, t = 0; do { const a = r() * 6.283, d = Math.sqrt(r()) * 26; x = 92 + Math.cos(a) * d; y = 96 + Math.sin(a) * d; } while (!free(x, y, 16) && ++t < 40); put(x, y, r() * 360, 1, hero.k, 16); } }
      }
      const n = all.length; const start = r() * 6.283;
      all.forEach((q, gi) => {
        const ang = start + gi / Math.max(1, n) * 6.283;
        for (let i = 0; i < q.n; i++) {
          let x, y, t = 0;
          do {
            const a = scatter ? r() * 6.283 : ang + (r() - .5) * (6.283 / Math.max(2, n)) * .9;
            const d = scatter ? Math.sqrt(r()) * (R - 14) : (BIG.has(q.k) ? 20 : R * .62 + (r() - .5) * R * .38);
            x = 100 + Math.cos(a) * d; y = 100 + Math.sin(a) * d;
          } while (!free(x, y, 13) && ++t < 40);
          put(x, y, r() * 360, BIG.has(q.k) ? .8 : 1, q.k, 13);
        }
      });
    }
    over.forEach(q => { out += g(100, 100, (r() - .5) * 40, 1, K[q.k](r)); });
    tiny.forEach(q => { for (let i = 0; i < q.n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * (R - 6); out += g(100 + Math.cos(a) * d, 100 + Math.sin(a) * d, r() * 360, 1, K[q.k](r)); } });
    return out;
  }

  // ── 소품(가로 히어로에서만 보이는 곳)
  function props(korean, r) {
    if (korean) return `<g transform="translate(232 40) rotate(8)">${RR(0, 0, 6, 150, 3, '#9b9488')}${RR(13, 4, 6, 150, 3, '#8d877b')}</g>` + `<g transform="translate(-58 120)">${C(0, 0, 22, '#efeee8')}${C(0, 0, 22, 'none', ' stroke="#d6d3ca"')}${C(0, 0, 15, '#e7e5de')}</g>`;
    return `<g transform="translate(234 30)">${RR(0, 0, 8, 160, 4, '#c9c5bb')}${RR(-4, 0, 16, 40, 6, '#d8d4ca')}</g>` + `<g transform="translate(-70 40) rotate(-12)">${RR(0, 0, 50, 130, 3, '#f3f1ec', ' opacity=".85"')}${L('M8 10 L42 10', '#dcd8cf', 1.2)}</g>`;
  }

  const cache = {};
  function thumb(recipe, wide) {
    const key = recipe.id + (wide ? 'w' : '');
    if (cache[key]) return cache[key];
    const spec = ART[recipe.id] || 'plate:none | chunk 6 | broc 3 | sesame 10';
    const parts = spec.split('|').map(s => s.trim());
    const [v, b] = parts[0].split(':');
    const groups = parts.slice(1).map(s => { const [k, n] = s.split(' '); return { k, n: +n }; }).filter(q => K[q.k]);
    const r = seed(recipe.id);
    const ves = vessel(v, /banana|chocoMilk/.test(b));
    const fish = /연어|새우|오징어|대구|참치|홍합/.test(recipe.name);
    const soup = v === 'pot';
    const bg = recipe.slot === 'bf' ? BG.bf : recipe.slot === 'snack' ? BG.snack : soup ? BG.soup : recipe.spicy ? BG.spicy : fish ? BG.fish : BG.meal;
    const korean = /찌개|국|탕|볶음|제육|불고기|김치|비빔|덮밥|닭갈비|찜닭|보쌈|수육|전골|동그랑땡|막국수|쌈|파닭|김밥|깐풍기|마파|순두부/.test(recipe.name);
    const vb = wide ? '-90 10 380 180' : '13 13 174 174';
    const linen = [...Array(60)].map((_, i) => `<path d="M-200 ${i * 4 - 20} L400 ${i * 4 - 20}" stroke="#fff" stroke-opacity="${i % 3 ? .05 : .1}" stroke-width="1"/>`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${recipe.name} 일러스트"><rect x="-200" y="-200" width="600" height="600" fill="${bg}"/>${linen}${wide ? props(korean, r) : ''}${ves.under}${base(b, r, ves.R, v)}${layout(v, groups, r, ves.R)}${ves.over}</svg>`;
    cache[key] = svg;
    return svg;
  }
  G.THUMB = { thumb, ART, KINDS: Object.keys(K), BASES: ['rice','cauli','kimchirice','red','mapa','clear','cold','doenjang','miyeok','tomato','curry','cream','soy','oil','greek','cottage','oat','choco','chocoIce','sweetmousse','steamegg','leaves','tofuNoodle','konjacNoodle','tomatoNoodle','balsamic','sauce','none','banana','chocoMilk','cocktail','eggmuffin','cheesecake','brownie','eggbread'], VESSELS: ['plate','bowl','bowlDark','pot','pan','board','glass','mug','jar'] };
})(globalThis);
