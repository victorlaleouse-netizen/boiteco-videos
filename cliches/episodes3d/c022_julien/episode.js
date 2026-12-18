// Épisode 22 : « Julien veut sauver la nature… et attaque un coq en justice » (écolo)
import * as K from './toon3d.js';
const { V, THREE, F } = K;
window.EP_TITLE = ['JULIEN VEUT SAUVER LA NATURE', '… ET ATTAQUE UN COQ EN JUSTICE'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // overlay visible between a and b (2,5 s max)

// ---- décors ----
K.sky('day');
const HOME = K.SETS.home(1000);
F.plant(HOME.x - 10.6, -10.8, 1); F.plant(HOME.x - 3.4, -10.8, 1.1);
const PAL = K.SETS.fac(2000, { title: 'PALAIS DE JUSTICE', banners: ['AFFAIRE GASTON', 'SILENCE !'] });

// ===== la campagne (x = 5000) : chemin en z = 8, longère de Julien à gauche, ferme de Michel à droite
const CX = 5000;
K.plane(K.STATIC, 700, 700, K.mat(0x7dbb5a, { map: 'grass', r: 1 }), CX, 0, 0, { map: true, tile: 5 });
K.plane(K.STATIC, 700, 5.5, K.mat(0xa38e68, { r: 1 }), CX, .03, 8.6);
for (let i = 0; i < 14; i++) K.plane(K.STATIC, 300, 2.6, K.mat(i % 2 ? 0xd9c06a : 0x8fb04f, { r: 1 }), CX + 40, .02, -44 - i * 2.8);
F.house(CX - 12, -7, { w: 16, floors: 1, color: 0xd8c8a8, roof: 0x5a4a4a, fence: false, garage: false, chimney: true, porch: false, seed: 7 });
F.hills(CX, 0, { r: 150, seed: 5 });
for (const [x, z, s] of [[CX - 26, -4, 1.3], [CX - 30, 18, 1.2], [CX + 34, 18, 1.3], [CX - 4, -14, 1.1], [CX + 40, -6, 1.4], [CX - 22, -18, 1.2]]) F.tree(x, z, s);
for (let i = 0; i < 9; i++) F.bush(CX - 30 + i * 5.5, 13.4, .9);
for (let i = 0; i < 5; i++) F.bush(CX - 21 + i * 2.2, -1.6, .55);
// la ferme de Michel (cachée quand l'entrepôt la remplace)
const FARM = new THREE.Group(); K.scene.add(FARM);
{ const BX = CX + 16, BZ = -10;
  K.box(FARM, 12, 7, 9, K.mat(0xb8392c, { r: .8 }), BX, 3.5, BZ);
  K.box(FARM, 7.2, .4, 10, 0x5a3a2a, BX - 3.1, 8.6, BZ, { rz: .62 }); K.box(FARM, 7.2, .4, 10, 0x5a3a2a, BX + 3.1, 8.6, BZ, { rz: -.62 });
  K.box(FARM, 12, 3.6, .3, 0xb8392c, BX, 7.6, BZ + 4.4, { cast: false });
  K.box(FARM, 4.4, 5, .2, 0x8a2a20, BX, 2.5, BZ + 4.55); K.box(FARM, .3, 6.5, .1, 0xf4f1ea, BX, 2.5, BZ + 4.7, { rz: .72 }); K.box(FARM, .3, 6.5, .1, 0xf4f1ea, BX, 2.5, BZ + 4.7, { rz: -.72 });
  for (const dx of [-2.3, 2.3]) K.box(FARM, .3, 5.2, .25, 0xf4f1ea, BX + dx, 2.6, BZ + 4.7);
  K.box(FARM, 4.8, .3, .25, 0xf4f1ea, BX, 5.1, BZ + 4.7);
  for (const [x, z] of [[CX + 6, -1], [CX + 8.4, -1.4], [CX + 24, -4]]) K.cyl(FARM, 1, 1, 2.2, 0xd9b44a, x, 1, z, { rz: Math.PI / 2, seg: 14 });
  F.woodFence(FARM, CX + 18, CX + 34, -7.5, 2);
  const tank = K.cyl(FARM, 1.2, 1.2, 6, 0xc8ccd0, BX + 9, 3, BZ - 2, { seg: 14 }); K.ball(FARM, 1.2, 0xc8ccd0, BX + 9, 6, BZ - 2);
  K.box(FARM, 3, 1.3, 2.2, 0x6a4a2a, CX + 30, .65, -12); // tas de fumier
}
function cow(x, z, ry, seed) { const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; FARM.add(G);
  K.box(G, 3.6, 1.8, 1.8, 0xf4f1ea, 0, 2.1, 0, { round: .2 }); K.box(G, 1.4, 1.2, 1.84, 0x222222, -.6 + seed * .3, 2.4, 0, { round: .1 }); K.box(G, .9, .9, 1.84, 0x222222, 1, 1.8, 0);
  K.box(G, 1.1, 1.1, 1.1, 0xf4f1ea, 2.2, 2.7, 0, { round: .15 }); K.box(G, .5, .6, .9, 0xf0b0a8, 2.8, 2.45, 0, { round: .1 });
  for (const s of [-1, 1]) { K.box(G, .15, .5, .15, 0xe8e0c0, 2.1, 3.4, s * .45); K.box(G, .5, .2, .3, 0x222222, 2.1, 3.05, s * .7); }
  for (const [a, b] of [[-1.3, -.6], [-1.3, .6], [1.2, -.6], [1.2, .6]]) K.box(G, .4, 1.3, .4, 0xe8e2d6, a, .65, b);
  K.ball(G, .35, 0xf0a0a0, -.6, 1.15, 0); return G; }
const COWS = [cow(CX + 22, -2.4, .3, 0), cow(CX + 27.5, -4.6, -2.6, 1), cow(CX + 31, -3.6, .9, 2)];

// Gaston, le coq de Michel (animé)
function makeCoq(s = 1.4) { const G = new THREE.Group(); K.scene.add(G); const B = new THREE.Group(); G.add(B);
  K.ball(B, .75, 0xb5452a, 0, 1.25, 0, { sy: .85 }); K.ball(B, .5, 0x6a2618, 0, 1.12, .42);
  K.box(B, .25, 1.4, .6, 0x1f3a2a, 0, 2.0, -.62, { rx: -.5 }); K.box(B, .2, 1.2, .5, 0x222222, -.15, 1.8, -.85, { rx: -.95 }); K.box(B, .2, 1.3, .5, 0x24503a, .15, 2.1, -.4, { rx: -.2 });
  const wings = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * .62, 1.4, 0); B.add(g); K.box(g, .18, .75, 1.05, 0x8a3020, sx * .05, -.2, 0, { round: .08 }); return g; });
  K.cyl(B, .26, .36, .65, 0xd4742a, 0, 1.75, .38, { rx: .35, seg: 10 });
  const H = new THREE.Group(); H.position.set(0, 2.1, .5); B.add(H);
  K.ball(H, .36, 0xd4742a, 0, 0, 0); for (let i = 0; i < 3; i++) K.ball(H, .15, 0xe02020, 0, .36 + (i === 1 ? .08 : 0), -.18 + i * .16);
  const beak = K.box(H, .16, .13, .38, 0xf2c230, 0, -.02, .42); K.ball(H, .11, 0xe02020, 0, -.27, .28, { sy: 1.4 });
  for (const sx of [-1, 1]) { K.ball(H, .08, 0xffffff, sx * .3, .08, .18); K.ball(H, .05, 0x111111, sx * .34, .09, .2); }
  for (const sx of [-.25, .25]) { K.cyl(G, .06, .06, .75, 0xf2c230, sx, .38, 0, { seg: 6 }); K.box(G, .35, .06, .45, 0xf2c230, sx, .03, .1); }
  G.scale.setScalar(s);
  return { G, H, B, wings,
    place(x, y, z, ry = 0) { G.visible = true; G.position.set(x, y, z); G.rotation.y = ry; return this; },
    anim(t, crow) { const k = crow ? 1 : 0; H.rotation.x = crow ? -.75 + Math.sin(t * 14) * .08 : Math.sin(t * 3) * .12; B.rotation.x = crow ? -.18 : 0;
      wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (crow ? .5 + Math.sin(t * 22) * .45 : 0)); H.rotation.y = crow ? 0 : Math.sin(t * 1.7) * .35; return this; } }; }
const coq = makeCoq(1.4);
// cage du tribunal
const CAGE = new THREE.Group(); K.scene.add(CAGE);
K.box(CAGE, 3, .3, 3, 0x6a4a2a, 0, 1.35, 0); K.box(CAGE, 3.2, .2, 3.2, 0x8a8a8a, 0, 5.2, 0);
for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.cyl(CAGE, .05, .05, 3.7, 0x9a9a9a, Math.cos(a) * 1.45, 3.35, Math.sin(a) * 1.45, { seg: 5 }); }
for (const [a, b] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) K.box(CAGE, .2, 1.3, .2, 0x6a4a2a, a, .65, b);
// banc du juge
const BENCH = new THREE.Group(); K.scene.add(BENCH);
K.box(BENCH, 7, 3.3, 1.6, K.mat(0x6a4024, { map: 'wood' }), 0, 1.65, 0); K.box(BENCH, 7.4, .3, 2, 0x4a2a14, 0, 3.4, 0);
{ const p = K.panel(BENCH, 3.4, .9, ['LE JUGE'], { bg: '#f4e2b0', fg: '#3a2a14' }); p.position.set(0, 2.2, .82); }
// tracteur de Michel
const TRAC = new THREE.Group(); K.scene.add(TRAC);
{ const g = K.mat(0x2f8a3a, { r: .5 });
  K.box(TRAC, 2.2, 1.5, 4, g, 0, 1.9, .3, { round: .15 }); K.box(TRAC, 2.3, 2.4, 2, g, 0, 3.6, -.9, { round: .1 }); K.box(TRAC, 2.36, 1.5, 1.6, K.GLASS, 0, 3.8, -.9, { cast: false });
  K.box(TRAC, 2.5, .25, 2.3, 0x1f5a2a, 0, 4.85, -.9); K.cyl(TRAC, .12, .12, 1.6, 0x333333, .7, 3.4, 1.6, { seg: 6 });
  for (const sx of [-1.35, 1.35]) { K.cyl(TRAC, 1.35, 1.35, .7, 0x1d1d1d, sx, 1.35, -1.1, { rz: Math.PI / 2, seg: 18 }); K.cyl(TRAC, .6, .6, .74, 0xf2c230, sx, 1.35, -1.1, { rz: Math.PI / 2, seg: 10 });
    K.cyl(TRAC, .75, .75, .5, 0x1d1d1d, sx, .75, 1.8, { rz: Math.PI / 2, seg: 14 }); K.cyl(TRAC, .32, .32, .54, 0xf2c230, sx, .75, 1.8, { rz: Math.PI / 2, seg: 8 }); }
  K.box(TRAC, .5, .3, .1, K.BULB, -.6, 2.2, 2.32, { cast: false }); K.box(TRAC, .5, .3, .1, K.BULB, .6, 2.2, 2.32, { cast: false }); }
// l'entrepôt géant de colis (remplace la ferme)
const WH = new THREE.Group(); K.scene.add(WH);
{ const X = CX + 18, Z = -28; const DOCK = K.mat(0xfff3d6, { e: 0xffd9a0, ei: .7 });
  K.plane(WH, 70, 30, K.mat(0x4a4e57, { map: 'asphalt', r: .95 }), X, .05, -4, { map: true, tile: 6 });
  K.box(WH, 48, 12, 22, K.mat(0xb8bcc2, { r: .7 }), X, 6, Z); K.box(WH, 49, .6, 23, 0x5a5e66, X, 12.2, Z);
  for (let i = 0; i < 6; i++) { K.box(WH, 5, 5, .3, 0x6a6e76, X - 17.5 + i * 7, 2.5, Z + 11.1); for (let k = 0; k < 6; k++) K.box(WH, 4.8, .08, .34, 0x55595f, X - 17.5 + i * 7, .6 + k * .8, Z + 11.12, { cast: false });
    K.box(WH, 3.5, .35, .3, DOCK, X - 17.5 + i * 7, 5.5, Z + 11.3, { cast: false }); }
  const sg = K.panel(WH, 24, 3, ['COLIS EXPRESS 24/7'], { bg: '#e5322d', fg: '#ffffff' }); sg.position.set(X, 9, Z + 11.2);
  for (const dx of [-14, 0, 14]) { K.cyl(WH, .2, .25, 10, 0x333333, X + dx, 5, Z + 20, { seg: 8 }); K.box(WH, 1.4, .6, 1, DOCK, X + dx, 10, Z + 19.6, { cast: false }); }
  K.lamp(X - 8, 9, Z + 16, 0xfff0d0, 55, 36); K.lamp(X + 10, 9, Z + 16, 0xfff0d0, 55, 36); K.lamp(CX - 8, 7, 6, 0xfff0d0, 50, 22); }
function truck(seed) { const G = new THREE.Group(); K.scene.add(G);
  K.box(G, 9, 3.6, 2.6, K.mat(0xf4f4f2, { r: .5 }), 0, 2.6, 0, { round: .1 }); K.box(G, 2.4, 3, 2.6, 0xe5322d, 5.9, 2.3, 0, { round: .2 }); K.box(G, .1, 1.2, 2.2, K.GLASS, 7.12, 3, 0, { cast: false });
  for (const s of [-1, 1]) { const p = K.panel(G, 6.6, 1.3, ['COLIS EXPRESS'], { bg: '#ffffff', fg: '#e5322d' }); p.position.set(0, 2.8, s * 1.32); if (s < 0) p.rotation.y = Math.PI; }
  for (const dx of [-3, -1.6, 5.8]) for (const s of [-1, 1]) K.cyl(G, .62, .62, .4, 0x1d1d1d, dx, .62, s * 1.2, { rx: Math.PI / 2, seg: 14 });
  for (const s of [-.8, .8]) K.box(G, .1, .4, .55, K.BULB, 7.16, 1.5, s, { cast: false });
  return G; }
const TRUCKS = [truck(1), truck(2), truck(3)];

// ---- personnages ----
const jHair = { hat: 'bun', hairColor: 0x6a4a2a, beard: 0x6a4a2a, glasses: true };
const jEco = { outfit: 'tee', shirt: 0x7aa84a, print: 'NATURE', printColor: '#ffffff', pants: 0xc9b48f, shoes: 0xf4f1ea, ...jHair };
const j28 = K.avatar({ ...jEco, print: 'BIO', prop: 'phone', face: 'smug' });
const j32 = K.avatar({ ...jEco, outfit: 'hoodie', print: '', strings: 0xffffff, face: 'happy' });
const j35 = K.avatar({ ...jEco, vest: 0x3f6a4a, face: 'angry' });
const j35p = K.avatar({ ...jEco, vest: 0x3f6a4a, prop: 'sign:PLAINTE|CONTRE LE COQ', face: 'smug' });
const j35s = K.avatar({ ...jEco, vest: 0x3f6a4a, prop: 'sign:SILENCE !', face: 'angry' });
const jPyO = { outfit: 'tee', shirt: 0x8ab4e0, stars: true, printColor: '#ffffff', pants: 0x8ab4e0, shoes: 0x7a4a6a, ...jHair };
const jPy = K.avatar({ ...jPyO, prop: 'phone', face: 'angry' });
const jPyS = K.avatar({ ...jPyO, prop: 'sign:RENDEZ-NOUS|LE COQ', face: 'cry' });
for (const a of [j35p, jPyS]) a.propObj.position.x += 1.1; // pancarte écartée de la tête
const michel = K.avatar({ outfit: 'jacket', shirt: 0x2f4f8a, pants: 0x2f4f8a, shoes: 0x3a2a1a, hat: 'cap', hatColor: 0x2f6a3a, beard: 0x9a9a9a, face: 'happy' });
const juge = K.avatar({ outfit: 'suit', shirt: 0x111111, pants: 0x111111, tie: 0xffffff, hat: 'bald', beard: 0xdddddd, glasses: true, face: 'flat' });
const all = [j28, j32, j35, j35p, j35s, jPy, jPyS, michel, juge];
const hideAll = () => { all.forEach(a => a.hide(true)); coq.G.visible = false; CAGE.visible = false; BENCH.visible = false; TRAC.visible = false; TRUCKS.forEach(t => t.visible = false); };
const put = (av, x, z, ry = 0) => av.hide(false).at(x, z, ry);
const farm = (old) => { FARM.visible = old; WH.visible = !old; };
// caméra : plan fixe qui glisse doucement (d = dérive)
const shot = (x, y, z, lx, ly, lz, k, fov = 52, d = [.6, 0, -.8]) => K.drone(V(x, y, z), V(x + d[0], y + d[1], z + d[2]), V(lx, ly, lz), V(lx + d[0] * .5, ly, lz), k, fov);
const countryWide = (k, a = 0) => shot(CX + 2 + a, 9.5, 30, CX + 1 + a, 2.5, -4, k, 58, [-1.2, -.2, -1]);
const BALE = { x: CX + 6, y: 2, z: -1 };

const SC = {
  // ouverture : Julien, 35 ans, pancarte « plainte contre le coq », Gaston sur sa botte de foin
  hook(t, lt) { hideAll(); farm(true);
    put(j35p, CX + .4, 2, .15).pose('idle', t).setFace(t < W('chut') - .1 ? 'smug' : t < W('comment') - .1 ? 'shh' : 'angry', t);
    coq.place(BALE.x, BALE.y, BALE.z, -.5).anim(t, on(t, 1.2, 3) || on(t, W('coq', 1) - .2, W('coq', 1) + 1.2));
    put(michel, CX + 9.2, -3.2, -.4).pose('cross', t).setFace('flat', t);
    K.cuts([[0, (l, k) => shot(CX + 3.4, 4.6, 23, CX + 3.4, 3.6, 0, k, 50)],
            [W('chut') - .1, (l, k) => K.push(j35p, 'full', k, { h: 'eye', yaw: .2 })],
            [W('comment') - .1, (l, k) => countryWide(k)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 35); },
  // 28 ans : Paris, trente mètres carrés, trois plantes, « Respectez le vivant », insulte les agriculteurs depuis son canapé
  paris(t, lt) { hideAll();
    put(j28, HOME.sofa[1].x, HOME.sofa[1].z, 0).pose([[0, 'sit'], [W('respectez') - .1, 'sitTalk'], [W('agriculteurs') - .2, 'sit']], t)
      .setFace(t < W('agriculteurs') - .2 ? 'smug' : 'grin', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x - 2, 6.8, 10), V(HOME.x - 2.4, 6.6, 9.4), V(HOME.x - 6.6, 2.6, -6.5), V(HOME.x - 6.6, 2.6, -6.2), k, 58)],
            [rel('respectez', 0, 'paris'), (l, k) => K.push(j28, 'full', k, { h: 'eye', yaw: .15 })],
            [rel('canapé', 0, 'paris'), (l, k) => K.push(j28, 'medium', k, { h: 'eye', yaw: -.35 })]], lt, dur('paris'));
    return K.ageBadge(t, r0('paris'), 830, 620, 28)
      + (on(t, W('trente'), W('trente') + 2.2) ? K.card(t, W('trente'), 490, 1400, 520, ['🌱 30 M², 3 PLANTES']) : '')
      + (on(t, W('respectez'), W('canapé') - .1) ? K.stamp(t, W('respectez'), 490, 530, 'RESPECTEZ LE VIVANT', K.C.green, -4, 48) : '')
      + (on(t, W('pollueurs'), W('pollueurs') + 1.8) ? K.stamp(t, W('pollueurs'), 490, 530, '« POLLUEURS ! »', K.C.red, -5, 54) : ''); },
  // 32 ans : il plaque tout pour une longère à 400 000 €, voisin Michel et son coq Gaston
  longere(t, lt) { hideAll(); farm(true);
    const arr = K.ss(K.seg(t, r0('longere'), W('longère') - .2));
    put(j32, CX - 19 + 8 * arr, 3, t < W('longère') - .2 ? Math.PI / 2 : 0).pose([[0, 'walk'], [W('longère') - .2, 'armsUp'], [W('voisin') - .2, 'wave']], t).setFace('happy', t);
    put(michel, CX + 9, .4, -.5).pose([[0, 'idle'], [W('michel') - .2, 'wave']], t).setFace('happy', t);
    coq.place(BALE.x, BALE.y, BALE.z, -.4).anim(t, on(t, W('gaston') - .2, W('gaston') + .9));
    K.cuts([[0, (l, k) => countryWide(k, -6)],
            [rel('longère', 0, 'longere'), (l, k) => shot(CX - 10.6, 4.6, 19, CX - 11, 3.6, -1, k, 54)],
            [rel('voisin', 0, 'longere'), (l, k) => shot(CX + 7.6, 4.6, 21, CX + 7.4, 3.4, -.5, k, 50)]], lt, dur('longere'));
    return K.ageBadge(t, r0('longere'), 830, 620, 32)
      + (on(t, W('quatre'), W('quatre') + 2.2) ? K.card(t, W('quatre'), 490, 1400, 460, ['🏡 400 000 €']) : ''); },
  // premier matin, 5 h : cocorico, Julien en pyjama appelle les gendarmes
  cocorico(t, lt) { hideAll(); farm(true);
    coq.place(BALE.x, BALE.y, BALE.z, -.7).anim(t, on(t, W('cocorico') - .1, W('julien', 2) + .4));
    put(jPy, CX - 10, .6, .35).pose([[0, 'idle'], [W('julien', 2) - .2, 'phone'], [W('chut', 3) - .1, 'angry']], t)
      .setFace(t < W('julien', 2) - .2 ? 'sleepy' : t < W('chut', 3) - .1 ? 'shout' : 'shh', t);
    K.cuts([[0, (l, k) => shot(CX - 1, 7, 22, CX - 2, 2.6, -3, k, 58, [-.8, -.2, -1])],
            [rel('cocorico', 0, 'cocorico'), (l, k) => shot(CX + 5.2, 3.8, 8.6, CX + 5.8, 3.6, -1, k, 48)],
            [rel('julien', 2, 'cocorico'), (l, k) => K.push(jPy, 'full', k, { h: 'eye', yaw: .25 })],
            [rel('chut', 3, 'cocorico'), (l, k) => K.push(jPy, 'medium', k, { h: 'eye', yaw: .15 })]], lt, dur('cocorico'));
    return K.ageBadge(t, r0('cocorico'), 830, 620, 32)
      + (on(t, W('cocorico'), W('cocorico') + 1.6) ? K.stamp(t, W('cocorico'), 490, 530, '5 H 00 : COCORICO', K.C.red, -4, 52) : '')
      + (on(t, W('gendarmes'), W('chut', 3) - .1) ? K.card(t, W('gendarmes'), 490, 1400, 480, ['📞 GENDARMERIE']) : ''); },
  // il se plaint des vaches, du fumier, du tracteur ; pétition « pour une campagne silencieuse »
  plaintes(t, lt) { hideAll(); farm(true);
    const pet = t >= W('pétition') - .2; const jv = pet ? j35s : j35;
    put(jv, CX + 14, 4, -.25).pose(pet ? [[0, 'armsUp']] : [[0, 'angry'], [W('fumier') - .1, 'facepalm'], [W('tracteur') - .1, 'shout']], t)
      .setFace(pet ? 'shout' : t < W('fumier') - .1 ? 'angry' : t < W('tracteur') - .1 ? 'worried' : 'shout', t);
    coq.place(BALE.x, BALE.y, BALE.z, -.2).anim(t, false);
    const tr = K.seg(t, W('tracteur') - .6, W('tracteur') + 3.2);
    if (tr > 0 && tr < 1) { TRAC.visible = true; TRAC.position.set(CX + 36 - 30 * tr, 0, .6); TRAC.rotation.y = -Math.PI / 2; }
    put(michel, CX + 24, 3.2, -.6).pose(t < W('pétition') - .2 ? 'idle' : 'facepalm', t).setFace(t < W('pétition') - .2 ? 'flat' : 'sad', t);
    K.cuts([[0, (l, k) => shot(CX + 19, 6.5, 27, CX + 20, 2.8, -1.5, k, 56)],
            [rel('fumier', 0, 'plaintes'), (l, k) => K.push(j35, 'full', k, { h: 'eye', yaw: -.25 })],
            [rel('tracteur', 0, 'plaintes'), (l, k) => shot(CX + 14, 7, 28, CX + 15, 2.8, 2, k, 56, [-.4, -.2, -.6])],
            [rel('pétition', 0, 'plaintes'), (l, k) => K.push(j35s, 'full', k, { h: 'eye', yaw: .1 })]], lt, dur('plaintes'));
    return K.ageBadge(t, r0('plaintes'), 830, 620, 33)
      + (on(t, W('pétition'), W('pétition') + 2.4) ? K.card(t, W('pétition'), 490, 1400, 460, ['✍️ 1 SIGNATURE']) : ''); },
  // 35 ans : tribunal, le juge lui donne raison, Gaston doit se taire, Michel vend sa ferme
  tribunal(t, lt) { hideAll();
    const X = PAL.x; BENCH.visible = true; BENCH.position.set(X, 0, -4.2);
    put(juge, X, -5.6, 0).pose([[0, 'idle'], [W('juge') - .1, 'talk'], [W('gaston', 1) - .1, 'point']], t).setFace(t < W('gaston', 1) - .1 ? 'flat' : 'angry', t);
    CAGE.visible = true; CAGE.position.set(X + 4.2, 0, 1.2); coq.place(X + 4.2, 1.5, 1.2, -.3).anim(t, false);
    put(j35, X - 4.4, 1.6, .3).pose([[0, 'cross'], [W('raison') - .1, 'cheer']], t).setFace(t < W('raison') - .1 ? 'smug' : 'laugh', t);
    put(michel, X + 7.6, 2, -.5).pose([[0, 'cross'], [W('michel', 2) - .1, 'cry']], t).setFace(t < W('michel', 2) - .1 ? 'flat' : 'cry', t);
    K.cuts([[0, (l, k) => shot(X + 1, 8, 27, X + 1, 4.5, -5, k, 58, [-.6, -.2, -1])],
            [rel('juge', 0, 'tribunal'), (l, k) => shot(X - 1.4, 4.4, 13, X - 1.6, 3.6, -2, k, 52)],
            [rel('michel', 2, 'tribunal'), (l, k) => shot(X + 7, 4.8, 24, X + 7.2, 3.6, 1.6, k, 50)]], lt, dur('tribunal'));
    return K.ageBadge(t, r0('tribunal'), 830, 620, 35)
      + (on(t, W('gaston', 1), W('gaston', 1) + 2.2) ? K.stamp(t, W('gaston', 1), 490, 530, 'COQ COUPABLE', K.C.red, -5, 56) : '')
      + (on(t, W('vend'), W('vend') + 2.2) ? K.card(t, W('vend'), 490, 1400, 520, ['🏚️ FERME À VENDRE']) : ''); },
  // l'entrepôt de colis remplace la ferme ; à 4 h du matin les camions défilent avec ses commandes
  entrepot(t, lt) { hideAll(); farm(false);
    put(jPy, CX - 10, .6, .2).pose([[0, 'scared'], [W('commandes') - .2, 'facepalm']], t).setFace(t < W('camions') ? 'shock' : 'cry', t);
    const dr = t - W('camions') + .4; if (dr > 0) TRUCKS.forEach((tk, i) => { tk.visible = true; tk.position.set(CX + 30 - (dr - i * 1.1) * 16, 0, 9.6); tk.rotation.y = Math.PI; });
    K.cuts([[0, (l, k) => shot(CX - 2, 15, 34, CX + 12, 5, -16, k, 58, [-1, -.3, -1])],
            [rel('quatre', 1, 'entrepot'), (l, k) => shot(CX - 5, 11, 28, CX - 7, 2.4, 3, k, 56, [-.6, -.2, -.6])],
            [rel('commandes', 0, 'entrepot') - .3, (l, k) => K.push(jPy, 'full', k, { h: 'eye', yaw: .2 })]], lt, dur('entrepot'));
    return K.ageBadge(t, r0('entrepot'), 830, 620, 35)
      + (on(t, W('ouvert'), W('ouvert') + 2.2) ? K.card(t, W('ouvert'), 490, 1400, 460, ['📦 OUVERT 24/7']) : ''); },
  // la chute : en pyjama devant l'entrepôt, pancarte « Rendez-nous le coq »
  chute(t, lt) { hideAll(); farm(false);
    put(jPyS, CX + 2, 3.2, 0).pose('idle', t).setFace(t < W('chut', 6) - .1 ? 'cry' : 'shh', t);
    K.cuts([[0, (l, k) => shot(CX + 3, 5.5, 17, CX + 3, 4.8, -4, k, 54, [-.4, -.2, -1])],
            [rel('rendez-nous', 0, 'chute'), (l, k) => shot(CX + 7.5, 4.4, 16.5, CX + 3.2, 4, 3.2, k, 50, [0, 0, -1.2])],
            [rel('chut', 6, 'chute'), (l, k) => shot(CX + 6.4, 5.4, 12, CX + 3.2, 4.9, 3.2, k, 50, [0, 0, -.8])]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 830, 620, 35); },
  // fin : on recule, l'entrepôt allumé, Julien seul avec sa pancarte, un camion passe
  fin(t, lt) { hideAll(); farm(false);
    put(jPyS, CX + 2, 3.2, 0).pose('idle', t).setFace('cry', t);
    shot(CX + 3, 7, 22, CX + 4, 4.5, -8, lt / dur('fin'), 58, [1.2, 1.5, 4]);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'day', paris: 'interior', longere: 'golden', cocorico: 'dusk', plaintes: 'day', tribunal: 'day', entrepot: 'night', chute: 'night', fin: 'night' };
K.start({ scenes: SC, moods: MOODS });
