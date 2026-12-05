// Épisode 16 : « Guy : les jeunes = feignasses… retraité depuis ses 55 ans » (réac)
import * as K from './toon3d.js';
const { P, V, THREE } = K;
window.EP_TITLE = ['GUY : « JEUNES = FEIGNASSES »', '… RETRAITÉ DEPUIS SES 55 ANS'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // overlay visible between a and b (2,5 s max)

// ---- décors ----
K.sky('day');
const FAC = K.SETS.fac(2000, { title: 'RÉGIE DES EAUX', banners: ['GRÈVE !', 'RETRAITE À 55 ANS'] });
const OFF = K.SETS.office(1200, { banner: ['BONNE RETRAITE GUY'], board: ['55 ANS', 'ENFIN LIBRE', 'POT À 18 H'] });

// camping-car (long sur x, cabine côté +x), panneau « RETRAITÉ DEPUIS 55 ANS » sur le flanc +z
function campingCar(x, z) {
  const G = new THREE.Group(); G.position.set(x, 0, z); K.STATIC.add(G);
  K.box(G, 8, 4.4, 3.8, 0xf4f1ea, -1.3, 3.0, 0, { round: .3 });
  K.box(G, 2.8, 2.6, 3.6, 0xf4f1ea, 4.0, 2.1, 0, { round: .25 });
  K.box(G, 1.6, 1.3, 3.7, 0xf4f1ea, 2.8, 4.6, 0, { round: .25 });
  K.box(G, .1, 1.3, 3.1, K.GLASS, 5.42, 2.7, 0, { cast: false });
  K.box(G, 8.05, .4, 3.85, 0x2457c9, -1.3, 2.0, 0, { cast: false });
  K.box(G, 2.85, .4, 3.65, 0x2457c9, 4.0, 2.0, 0, { cast: false });
  for (const s of [-1, 1]) { if (s < 0) K.box(G, 1.8, 1.1, .08, K.GLASS, -4.2, 3.7, s * 1.92, { cast: false }); K.box(G, 1.4, 1.1, .08, K.GLASS, 4.1, 2.8, s * 1.82, { cast: false }); }
  K.box(G, 1.1, 2.9, .08, 0xdedad0, 1.6, 2.4, 1.93, { cast: false });
  for (const [wx, wz] of [[-3.8, 1.6], [-3.8, -1.6], [3.8, 1.6], [3.8, -1.6]]) K.cyl(G, .75, .75, .5, 0x1d1d1d, wx, .75, wz, { rx: Math.PI / 2, seg: 14 });
  const p = K.panel(G, 6.4, 1.6, ['RETRAITÉ DEPUIS 55 ANS'], { bg: '#ffffff', fg: '#c4281c', border: '#2457c9' }); p.position.set(-1.6, 3.7, 1.95);
  return G;
}

// aire de camping-car (x 5000)
const SX = 5000;
K.plane(K.STATIC, 500, 500, P.grass, SX, 0, 0);
K.plane(K.STATIC, 24, 14, K.mat(0xcfc6b2, { map: 'concrete' }), SX, .02, -1, { map: true, tile: 3 });
campingCar(SX + .5, -3.2);
for (const dx of [-16, -10, 12, 18]) K.F.tree(SX + dx, -12 + (dx % 3), 1.2);
K.F.hills(SX, 0, { r: 160, seed: 4 });
const chairSpots = [{ x: SX + 6.5, z: 2.6, ry: -.25 }, { x: SX + 9.6, z: 2.0, ry: -.45 }, { x: SX + 12.4, z: 2.8, ry: -.6 }];
chairSpots.forEach(s => K.F.chair(s.x, s.z, s.ry, 0x2fa84a));

// régie des eaux + terrain de pétanque (x 6000)
const WX = 6000;
K.plane(K.STATIC, 500, 500, P.grass, WX, 0, 0);
K.box(K.STATIC, 30, 9, 1, K.mat(0xd9cbb0, { map: 'brick' }), WX, 4.5, -12, { map: true, tile: 4 });
const regie = K.panel(K.STATIC, 12, 1.6, ['RÉGIE DES EAUX'], { bg: '#2457c9', fg: '#ffffff' }); regie.position.set(WX, 7.4, -11.45);
K.plane(K.STATIC, 16, 9, K.mat(0xc9a46a, { map: 'concrete' }), WX + 2, .03, 1, { map: true, tile: 3 });
K.box(K.STATIC, 2.2, 4.2, 1.3, 0x8a9099, WX - 6, 2.1, -5, { round: .1 });
K.cyl(K.STATIC, .7, .7, .15, 0xffffff, WX - 6, 3, -4.3, { rx: Math.PI / 2, seg: 20 });
const cpt = K.panel(K.STATIC, 2, .6, ['COMPTEUR'], { bg: '#ffd84a', fg: '#111111' }); cpt.position.set(WX - 6, 4.0, -4.33);
for (const [dx, dz, r, c] of [[3.5, 2.5, .32, 0x9a9a9a], [4.4, 3.4, .32, 0x9a9a9a], [5.6, 2.2, .32, 0x9a9a9a], [4.8, 1.2, .14, 0xc4281c]]) K.ball(K.STATIC, r, c, WX + dx, r, dz);
K.F.tree(WX - 14, -6, 1.3); K.F.tree(WX + 14, -5, 1.2); K.F.hills(WX, 0, { r: 160, seed: 6 });

// café du commerce (x 7000)
const CX = 7000;
K.plane(K.STATIC, 500, 500, P.grass, CX, 0, 0);
K.plane(K.STATIC, 34, 22, K.mat(0xd9cbb0, { map: 'tiles' }), CX, .02, 0, { map: true, tile: 3 });
K.box(K.STATIC, 30, 10, 1, 0xf2e3c6, CX, 5, -7, { cast: false });
K.box(K.STATIC, 14, .4, 3, 0xc4281c, CX, 6.6, -5.4, { rx: .25 });
const cafe = K.panel(K.STATIC, 10, 1.4, ['CAFÉ DU COMMERCE'], { bg: '#1a2a6c', fg: '#ffd84a' }); cafe.position.set(CX, 8.4, -6.45);
K.box(K.STATIC, 2.4, 4.6, .1, 0x3a2a1a, CX - 4, 2.3, -6.45, { cast: false });
K.box(K.STATIC, 6, 3.4, .1, K.GLASS, CX + 4, 3, -6.45, { cast: false });
const horloge = K.panel(K.STATIC, 2.2, 1, ['10:00'], { bg: '#111111', fg: '#ff5a4a' }); horloge.position.set(CX + 9.5, 6, -6.45);
function bistro(x, z) { K.cyl(K.STATIC, 1.1, 1.1, .12, 0xf4f1ea, x, 2.6, z, { seg: 18 }); K.cyl(K.STATIC, .1, .1, 2.6, 0x333333, x, 1.3, z, { seg: 8 }); }
bistro(CX - .4, .4); bistro(CX + 7, -1.5); bistro(CX - 8, -1);
for (let k = 0; k < 3; k++) K.cyl(K.STATIC, .14, .1, .5, K.mat(0xff9fb5, { t: .75 }), CX - .9 + k * .45, 2.92, .2 + (k % 2) * .4, { seg: 10 });
K.F.chair(CX - 2.4, .2, .9, 0x2a4a8a); K.F.chair(CX + 7, -3.4, 0, 0x2a4a8a); K.F.chair(CX - 8, -3, 0, 0x2a4a8a);
K.F.plant(CX - 12, -5.5, 1.2); K.F.plant(CX + 12.5, -5.5, 1.2); K.F.hills(CX, 0, { r: 160, seed: 8 });

// la départementale de nuit (x 8000)
const RX = 8000;
K.plane(K.STATIC, 500, 500, P.grass, RX, 0, 0);
K.plane(K.STATIC, 500, 8, K.mat(0x4a4e57, { map: 'asphalt', r: .95 }), RX, .03, 0, { map: true, tile: 6 });
for (let i = -40; i < 40; i++) K.plane(K.STATIC, 2.4, .22, K.mat(0xeeeeee), RX + i * 5, .05, 0);
for (const dx of [-24, -14, -4, 8, 20, 30]) K.F.tree(RX + dx, -9 - (dx % 4), 1.3);
for (const dx of [-30, -18, 26]) K.F.tree(RX + dx, 12, 1.2);
K.cyl(K.STATIC, .1, .1, 4.2, 0xbbbbbb, RX - 12, 2.1, -5, { seg: 8 });
const dpanel = K.panel(K.STATIC, 2.6, 1.1, ['D 947'], { bg: '#ffd84a', fg: '#111111', border: '#111111' }); dpanel.position.set(RX - 12, 4.4, -4.92);
K.F.hills(RX, 0, { r: 160, seed: 11 });
campingCar(RX - 3, -1.4);
K.lamp(RX + 2, 10, 8, 0xcfd8ff, 55, 34); K.lamp(RX + 12, 7, 1.6, 0xff9a30, 14, 14); K.lamp(RX - 3, 7, 5, 0xfff0d0, 14, 16);
// feux de détresse (clignotent) et dépanneuse (arrive de la droite)
const hazMat = K.mat(0xff9a00, { e: 0xff9a00, ei: 2.5 });
const haz = [[RX - 3 - 5.3, 2.2, -1.4 + 1.95], [RX - 3 + 5.45, 1.4, -1.4 + 1.6]].map(([x, y, z]) => K.box(K.scene, .45, .3, .1, hazMat, x, y, z, { cast: false }));
const TRUCK = new THREE.Group(); K.scene.add(TRUCK);
K.box(TRUCK, 3, 3.4, 3.4, 0xf5a623, -4.2, 2.3, 0, { round: .2 });
K.box(TRUCK, .1, 1.3, 2.9, K.GLASS, -5.72, 3.1, 0, { cast: false });
K.box(TRUCK, 7, .5, 3.6, 0x4a4a4a, 1.2, 1.4, 0);
K.box(TRUCK, .4, 3, .4, 0x333333, 4.4, 3, 0, { rz: -.5 });
K.box(TRUCK, 1, .35, .7, K.mat(0xff9a00, { e: 0xff9a00, ei: 3 }), -4.2, 4.2, 0, { cast: false });
for (const [wx, wz] of [[-4, 1.6], [-4, -1.6], [2.5, 1.6], [2.5, -1.6]]) K.cyl(TRUCK, .75, .75, .5, 0x1d1d1d, wx, .75, wz, { rx: Math.PI / 2, seg: 14 });
const dep = K.panel(TRUCK, 2.6, .9, ['DÉPANNAGE 24/7'], { bg: '#111111', fg: '#f5a623' }); dep.position.set(-4.2, 2.4, 1.72);
const beacon = K.box(TRUCK, .5, .3, .5, K.mat(0xffe000, { e: 0xffe000, ei: 3 }), -4.2, 4.5, 0, { cast: false });
const truckAt = x => { TRUCK.position.set(x, 0, 1.6); TRUCK.visible = true; };

// ---- personnages ----
const work = { outfit: 'jacket', shirt: 0x2a4a8a, pants: 0x2a4a8a, shoes: 0x222222 };
const g20 = K.avatar({ ...work, hat: 'hair', hairColor: 0x5a3a1a, face: 'happy' });
const g35 = K.avatar({ ...work, hat: 'hair', hairColor: 0x4a3020, beard: 0x4a3020, prop: 'sign:PARTIR|PLUS TÔT', face: 'shout' });
const g55 = K.avatar({ outfit: 'polo', shirt: 0x8a2a2a, pants: 0x3a3a3a, shoes: 0x3a2a1a, hat: 'hair', hairColor: 0x9a9a9a, beard: 0x9a9a9a, prop: 'glass', face: 'talk' });
const old = { outfit: 'polo', shirt: 0xd9c9a0, pants: 0x6c5a44, shoes: 0x3a2a1a, hat: 'cap', hatColor: 0x1a2a6c, beard: 0xbbbbbb, glasses: true };
const g62 = K.avatar({ ...old, prop: 'glass', face: 'smug' });
const g62p = K.avatar({ ...old, prop: 'phone', face: 'grin' });
const g68 = K.avatar({ outfit: 'tee', shirt: 0xffffff, print: 'RETRAITÉ', printColor: '#c4281c', pants: 0xc9b48f, shoes: 0x5a3a2a, hat: 'bald', beard: 0xcccccc, glasses: 'sun', prop: 'sign:LES JEUNES =|FEIGNASSES', face: 'shout' });
const night = { outfit: 'jacket', shirt: 0x7a5a9a, pants: 0x7a5a9a, shoes: 0x3a2a1a, hat: 'bald', beard: 0xcccccc, glasses: true };
const g68n = K.avatar({ ...night, prop: 'phone', face: 'worried' });
const g68m = K.avatar({ ...night, prop: 'money', face: 'cry' });
const g68s = K.avatar({ ...night, prop: 'sign:LES JEUNES =|FEIGNASSES', face: 'angry' });
const lucasW = K.avatar({ outfit: 'tee', shirt: 0x222222, pants: 0x222222, shoes: 0x111111, hat: 'hair', hairColor: 0x2a1a10, prop: 'mug', face: 'flat' });
const lucasD = K.avatar({ outfit: 'jacket', shirt: 0xff8a1a, pants: 0x2a3550, shoes: 0x111111, hat: 'cap', hatColor: 0x222222, face: 'smug' });
const collegues = K.crowd(2, WX, 0, 3, { hats: ['cap', 'hair'], seed: 31, outfits: ['jacket', 'jacket'] });
const grevistes = K.crowd(4, 2000, 0, 3, { hats: ['hair', 'beanie', 'cap', 'curly'], seed: 41, props: ['megaphone', 'sign:GRÈVE !', 'flag:#c4281c', 'sign:55 ANS !'], outfits: ['jacket', 'hoodie', 'jacket', 'tee'] });
const bureau = K.crowd(4, 1200, 0, 3, { hats: ['long', 'hair', 'bald', 'bun'], seed: 52, props: ['glass', '', 'glass', ''], outfits: ['dress', 'suit', 'polo', 'jacket'] });
const voisins = K.crowd(2, SX, 0, 3, { hats: ['bald', 'cap'], seed: 63, props: ['phone', 'phone'], outfits: ['polo', 'tee'] });
voisins.forEach(v => v.sitY = .15);
const all = [g20, g35, g55, g62, g62p, g68, g68n, g68m, g68s, lucasW, lucasD, ...collegues, ...grevistes, ...bureau, ...voisins];
const hideAll = () => { all.forEach(a => a.hide(true)); TRUCK.visible = false; haz.forEach(h => h.visible = false); };
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const crowdAt = (arr, pts, pose, t, face) => arr.forEach((v, i) => v.hide(false).at(pts[i][0], pts[i][1], pts[i][2]).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t));
const hazard = t => haz.forEach(h => h.visible = (t * 1.6) % 1 < .55);
const blink = t => { beacon.visible = (t * 2.2) % 1 < .6; };
const GN = { x: RX + 3.2, z: 3.4, ry: .35 };          // Guy, la nuit, au bord de la route
const LN = { x: RX + 7.4, z: 3.6, ry: -1.25 };        // Lucas, dépanneur, face à Guy

const SC = {
  // ouverture : Guy, 68 ans, pancarte « LES JEUNES = FEIGNASSES » devant son camping-car « RETRAITÉ DEPUIS 55 ANS »
  hook(t, lt) { hideAll();
    put(g68, { x: SX + 4.1, z: 1.8, ry: -.2 }).pose([[0, 'shout'], [W('lui') - .1, 'proud'], [W('chut') - .1, 'idle'], [W('comment') - .1, 'shout']], t)
      .setFace(t < W('lui') - .1 ? 'shout' : t < W('chut') - .1 ? 'smug' : t < W('comment') - .1 ? 'shh' : 'angry', t);
    K.cuts([[0, (l, k) => K.drone(V(SX + .6, 6, 18.5), V(SX + .7, 5.9, 17.8), V(SX + .4, 3.7, -1.5), V(SX + .5, 3.7, -1.2), k, 58)],
            [W('lui') - .1, (l, k) => K.drone(V(SX + 5, 5.2, 14), V(SX + 4.7, 5.1, 13.4), V(SX + 1, 3.6, -1.5), V(SX + 1.2, 3.6, -1.2), k, 56)],
            [W('chut') - .1, (l, k) => K.push(g68, 'medium', k, { h: 'eye', yaw: -.15 })],
            [W('comment') - .1, (l, k) => K.drone(V(SX + 1.5, 8.5, 22), V(SX + 1, 8.2, 21), V(SX + .5, 3.2, -1.5), V(SX + .5, 3.2, -1), k, 58)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 68); },
  // 20 ans : poste à vie, il « surveille » le compteur depuis le terrain de pétanque
  boulot(t, lt) { hideAll();
    put(g20, { x: WX + 1.2, z: 3.2, ry: .25 }).pose([[0, 'walk'], [W('mission') - .1, 'present'], [W('depuis', 1) - .1, 'think'], [W('pétanque') + .2, 'cheer']], t).setFace(t < W('pétanque') ? 'happy' : 'laugh', t);
    crowdAt(collegues, [[WX + 6.5, 4, -.6], [WX + 8.5, 2.2, -.9]], i => t > W('pétanque') ? 'clap' : 'idle', t, 'happy');
    K.cuts([[0, (l, k) => K.drone(V(WX - 1, 8.5, 20), V(WX - .5, 8, 19), V(WX - 1.5, 2.6, -2.5), V(WX - 1.2, 2.6, -2), k, 58)],
            [rel('depuis', 1, 'boulot'), (l, k) => K.drone(V(WX + 6, 6, 15), V(WX + 5.5, 5.8, 14.4), V(WX + 2.5, 2.6, 1), V(WX + 2.6, 2.6, 1.2), k, 56)]], lt, dur('boulot'));
    return K.ageBadge(t, r0('boulot'), 830, 620, 20)
      + (on(t, W('compteur'), W('compteur') + 2.4) ? K.card(t, W('compteur'), 490, 1400, 560, ['🎯 1 COMPTEUR À SURVEILLER']) : ''); },
  // 35 ans : la grève pour partir plus tôt
  greve(t, lt) { hideAll();
    put(g35, { x: 2000, z: 3.2, ry: 0 }).pose([[0, 'shout'], [W('gagne') - .1, 'cheer']], t).setFace(t < W('gagne') - .1 ? 'shout' : 'happy', t);
    crowdAt(grevistes, [[1996, .6, .1], [1998.6, -.4, 0], [2002.4, -.2, 0], [2005, .8, -.1]], t < W('gagne') - .1 ? 'shout' : 'cheer', t, t < W('gagne') - .1 ? 'shout' : 'happy');
    K.cuts([[0, (l, k) => K.drone(V(2000, 9, 21), V(2000, 8.6, 20), V(2000, 4.5, -4), V(2000, 4.4, -3.5), k, 58)],
            [rel('gagne', 0, 'greve'), (l, k) => K.push(g35, 'full', k, { h: 'eye', yaw: .15 })]], lt, dur('greve'));
    return K.ageBadge(t, r0('greve'), 830, 620, 35)
      + (on(t, W('gagne'), W('gagne') + 2.2) ? K.stamp(t, W('gagne'), 490, 530, 'GAGNÉ !', K.C.green, -5, 56) : ''); },
  // 55 ans : pot de départ, « le travail, c'est la santé ! »
  pot(t, lt) { hideAll();
    put(g55, { x: 1200, z: 5.5, ry: 0 }).pose([[0, 'talk'], [W('travail') - .1, 'present'], [W('jamais') - .1, 'drink'], [W('chut', 3) - .1, 'idle']], t)
      .setFace(t < W('jamais') - .1 ? 'talk' : t < W('chut', 3) - .1 ? 'happy' : 'shh', t);
    crowdAt(bureau, [[1194.5, 7.5, .8], [1196.5, 9.3, .5], [1203.5, 9.3, -.5], [1205.5, 7.5, -.8]], i => t < W('travail') - .1 ? 'idle' : 'clap', t, 'happy');
    K.cuts([[0, (l, k) => K.drone(V(1200, 8.5, 15.2), V(1200, 8.2, 14.6), V(1200, 4.2, 2), V(1200, 4.1, 2.4), k, 58)],
            [rel('travail', 0, 'pot'), (l, k) => K.push(g55, 'full', k, { h: 'eye', yaw: .2 })],
            [rel('jamais', 0, 'pot'), (l, k) => K.drone(V(1203, 7, 15), V(1202.6, 6.8, 14.6), V(1200, 3.6, 4), V(1200, 3.6, 4.3), k, 58)],
            [rel('chut', 3, 'pot'), (l, k) => K.push(g55, 'full', k, { h: 'eye', yaw: 0 })]], lt, dur('pot'));
    return K.ageBadge(t, r0('pot'), 830, 620, 55)
      + (on(t, W('départ'), W('départ') + 2.3) ? K.card(t, W('départ'), 490, 1400, 520, ['🥂 RETRAITE À 55 ANS']) : ''); },
  // 62 ans : 10 h, troisième rosé, il sermonne Lucas, le serveur
  cafe(t, lt) { hideAll();
    put(g62, { x: CX - 2.4, z: .1, ry: .9 }).pose([[0, 'sit'], [W('sermonne') - .1, 'sitTalk']], t).setFace(t < W('sermonne') - .1 ? 'smug' : 'angry', t);
    put(lucasW, { x: CX + 1.7, z: 1.2, ry: -1.1 }).pose([[0, 'idle'], [W('lucas', 1) - .1, 'shrug']], t).setFace(t < W('lucas', 1) - .1 ? 'flat' : 'sleepy', t);
    K.cuts([[0, (l, k) => K.drone(V(CX - .5, 7.5, 16.5), V(CX - .3, 7.2, 15.8), V(CX - .3, 3.4, -2.5), V(CX - .3, 3.3, -2), k, 58)],
            [rel('sermonne', 0, 'cafe'), (l, k) => K.drone(V(CX + 3.5, 5.2, 11), V(CX + 3.2, 5.1, 10.6), V(CX - .5, 3, 0), V(CX - .4, 3, .2), k, 56)],
            [rel('lucas', 1, 'cafe'), (l, k) => K.push(lucasW, 'full', k, { h: 'eye', yaw: .6 })]], lt, dur('cafe'));
    return K.ageBadge(t, r0('cafe'), 830, 620, 62)
      + (on(t, W('rosé'), W('rosé') + 2.4) ? K.card(t, W('rosé'), 490, 1400, 520, ['🍷 10 H : 3 ROSÉS']) : '')
      + (on(t, W('deuxième'), W('deuxième') + 2.2) ? K.stamp(t, W('deuxième'), 490, 530, 'DEUXIÈME BOULOT', K.C.red, -4, 52) : ''); },
  // le soir, au camping-car à 80 000 € : « les jeunes, tous des feignasses », 47 likes, tous retraités
  facebook(t, lt) { hideAll();
    put(g62p, chairSpots[0]).pose('sit', t).setFace(t < W('feignasses', 1) ? 'grin' : 'smug', t);
    crowdAt(voisins, [[chairSpots[1].x, chairSpots[1].z, chairSpots[1].ry], [chairSpots[2].x, chairSpots[2].z, chairSpots[2].ry]], 'sit', t, t < W('likes') - .1 ? 'flat' : 'laugh');
    K.cuts([[0, (l, k) => K.drone(V(SX + 5, 7.5, 21), V(SX + 5.5, 7.2, 20.2), V(SX + 4.5, 3.2, -1.5), V(SX + 5, 3.1, -1), k, 58)],
            [rel('likes', 0, 'facebook'), (l, k) => K.drone(V(SX + 12, 5.4, 14.5), V(SX + 11.6, 5.3, 14), V(SX + 9, 2.6, 2), V(SX + 9, 2.6, 2.2), k, 56)]], lt, dur('facebook'));
    return (on(t, W('quatre-vingt'), W('quatre-vingt') + 2.4) ? K.card(t, W('quatre-vingt'), 490, 1400, 460, ['🚐 80 000 €']) : '')
      + (on(t, W('retraités'), W('retraités') + 2.2) ? K.stamp(t, W('retraités'), 490, 530, '47 LIKES : TOUS RETRAITÉS', K.C.red, -4, 44) : ''); },
  // 68 ans, dimanche, minuit : panne sur la départementale, la dépanneuse arrive
  panne(t, lt) { hideAll(); hazard(t); blink(t);
    put(g68n, GN).pose([[0, 'phone'], [W('qui', 1) - .1, 'idle']], t).setFace(t < W('dépanneuse') ? 'worried' : 'shock', t);
    const arr = K.ss(K.seg(t, W('panne') + .2, W('lucas', 2) - .3));
    truckAt(RX + 43 - 28 * arr);
    if (t >= W('lucas', 2) - .25) put(lucasD, LN).pose('walk', t);
    K.cuts([[0, (l, k) => K.drone(V(RX + 2, 9, 22), V(RX + 2.5, 8.6, 21), V(RX + 1, 2.6, -1), V(RX + 1.5, 2.6, -.8), k, 58)],
            [rel('qui', 1, 'panne'), (l, k) => K.drone(V(RX + 4, 6, 17), V(RX + 4.2, 5.9, 16.5), V(RX + 6, 2.8, 1.5), V(RX + 6, 2.8, 1.6), k, 58)]], lt, dur('panne'));
    return K.ageBadge(t, r0('panne'), 830, 620, 68); },
  // la chute : « Bonsoir, monsieur Guy. Dimanche, minuit, tarif feignasse : 400 € »
  chute(t, lt) { hideAll(); hazard(t); blink(t); truckAt(RX + 15);
    put(lucasD, LN).pose([[0, 'wave'], [W('dimanche', 1) - .1, 'talk'], [W('feignasse') - .1, 'present'], [W('chut', 6) - .1, 'cross']], t).setFace(t < W('feignasse') - .1 ? 'smile' : 'smug', t);
    put(g68n, GN).pose(t < W('feignasse') - .1 ? 'idle' : 'scared', t).setFace(t < W('feignasse') - .1 ? 'worried' : 'shock', t);
    K.cuts([[0, (l, k) => K.drone(V(RX + 5.3, 5.2, 15), V(RX + 5.3, 5.1, 14.4), V(RX + 5.3, 3, 2.5), V(RX + 5.3, 3, 2.6), k, 56)],
            [rel('dimanche', 1, 'chute'), (l, k) => K.push(lucasD, 'medium', k, { h: 'eye', yaw: .5 })],
            [rel('chut', 6, 'chute'), (l, k) => K.drone(V(RX + 5, 6, 17.5), V(RX + 4.8, 5.9, 17), V(RX + 4.4, 3.2, 3), V(RX + 4.3, 3.2, 3), k, 56)]], lt, dur('chute'));
    return on(t, W('feignasse'), W('chut', 6) - .05) ? K.stamp(t, W('feignasse'), 490, 530, 'TARIF FEIGNASSE : 400 €', K.C.red, -4, 46) : ''; },
  // Guy paie, avec sa retraite, payée par les cotisations de Lucas
  paie(t, lt) { hideAll(); hazard(t); blink(t); truckAt(RX + 15);
    put(g68m, GN).pose([[0, 'present'], [W('cotisations') - .1, 'cry']], t).setFace('cry', t);
    put(lucasD, LN).pose([[0, 'idle'], [W('cotisations') - .1, 'proud']], t).setFace('smug', t);
    K.cuts([[0, (l, k) => K.drone(V(RX + 5.3, 5.6, 16), V(RX + 5.3, 5.5, 15.4), V(RX + 5.3, 3, 2.5), V(RX + 5.3, 3, 2.6), k, 56)],
            [rel('cotisations', 0, 'paie'), (l, k) => K.drone(V(RX + 7, 5.6, 15.5), V(RX + 6.6, 5.5, 15), V(RX + 4.6, 3, 3), V(RX + 4.6, 3, 3), k, 56)]], lt, dur('paie'));
    return on(t, W('cotisations'), W('cotisations') + 2.4) ? K.card(t, W('cotisations'), 490, 1400, 520, ['💶 PAYÉ PAR LUCAS']) : ''; },
  // fin : la dépanneuse, le camping-car « RETRAITÉ DEPUIS 55 ANS », Guy et sa pancarte
  fin(t, lt) { hideAll(); hazard(t); blink(t); truckAt(RX + 15);
    put(g68s, GN).pose('facepalm', t).setFace('angry', t);
    put(lucasD, LN).pose('laugh', t).setFace('laugh', t);
    K.drone(V(RX + 1, 10, 26), V(RX + .5, 11, 28), V(RX + 1.4, 2.8, 0), V(RX + 1.2, 2.8, 0), lt / dur('fin'), 60);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'golden', boulot: 'day', greve: 'day', pot: 'interior', cafe: 'day', facebook: 'dusk', panne: 'night', chute: 'night', paie: 'night', fin: 'night' };
K.start({ scenes: SC, moods: MOODS });
