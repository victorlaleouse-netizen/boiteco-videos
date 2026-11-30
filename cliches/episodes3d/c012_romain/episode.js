// Épisode 12 : « Romain veut interdire l'avion… et prend 40 avions par an » (écolo)
import * as K from './toon3d.js';
const { P, V } = K;
window.EP_TITLE = ['ROMAIN VEUT INTERDIRE L\'AVION', '… ET PREND 40 AVIONS PAR AN'];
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
const ROOM = K.SETS.bedroom(1100, { wall: 0xdfe8d8 });
const GALA = K.SETS.office(1200, { banner: ['GALA DES VOYAGEURS'], board: ['PASSAGER', 'DE L\'ANNÉE :', '40 VOLS'] });
const FAC = K.SETS.fac(2000, { title: 'FAC DE GÉO', banners: ['L\'AVION TUE', 'PRENDS TON VÉLO'] });
const BALI = K.SETS.villa(3000, { gate: false });

// aéroport (x 5000) : tarmac, terminal, panneau des départs, un avion
const AX = 5000;
K.plane(K.STATIC, 500, 500, 0x8f9399, AX, 0, 0);
K.plane(K.STATIC, 300, 14, 0x55585e, AX, .02, -12);
for (let i = -20; i <= 20; i++) K.plane(K.STATIC, 3, .3, 0xf2c230, AX + i * 7, .04, -12);
K.box(K.STATIC, 70, 12, 14, 0xe6e9ee, AX, 6, -42);
for (let i = -6; i <= 6; i++) K.box(K.STATIC, 4.6, 8, .2, K.GLASS, AX + i * 5.2, 5, -34.9, { cast: false });
const term = K.panel(K.scene, 22, 2.4, ['AÉROPORT ✈ DÉPARTS'], { bg: '#2457c9', fg: '#ffffff' }); term.position.set(AX, 13.6, -34.8);
const board = K.panel(K.scene, 9, 5, ['BALI 08:40', 'DUBAÏ 10:15', 'NEW YORK 13:30', 'REYKJAVIK 17:05'], { bg: '#111111', fg: '#F5CD30' }); board.position.set(AX - 14, 5, -6); board.rotation.y = .35;
K.cyl(K.STATIC, .2, .2, 3, 0x333333, AX - 14, 1.5, -6.2, { seg: 6 });
function airplane(x, y, z, s = 1) { const G = new K.THREE.Group(); G.position.set(x, y, z); G.scale.setScalar(s); K.STATIC.add(G);
  K.cyl(G, 2.3, 2.3, 26, 0xf7f7f7, 0, 0, 0, { rz: Math.PI / 2, seg: 20 });
  K.ball(G, 2.3, 0xf7f7f7, 13, 0, 0, { seg: 20 }); K.cyl(G, 2.3, .6, 6, 0xf7f7f7, -16, .8, 0, { rz: -Math.PI / 2, seg: 16 });
  K.box(G, 6, .4, 30, 0xdfe3e8, 1, -.8, 0); K.box(G, 3.6, 5.5, .4, 0x2a9d5c, -17, 4, 0); K.box(G, 3, .3, 10, 0xdfe3e8, -17, 1.4, 0);
  for (const zz of [-6, 6]) K.cyl(G, 1, 1, 3.6, 0xb8bec6, 2, -2.2, zz, { rz: Math.PI / 2, seg: 14 });
  for (let i = -5; i <= 5; i++) K.box(G, .7, .7, .1, 0x2c3e5c, i * 2, .8, 2.27, { cast: false });
  K.box(G, 26, .35, .1, 0x2a9d5c, -1, -.4, 2.28, { cast: false }); for (const [a, b] of [[-1, -2.7], [1, -2.7]]) K.cyl(G, .25, .25, 2, 0x333333, a * 8, b, 0, { seg: 6 });
  return G; }
airplane(AX + 6, 3.6, -12, 1);
for (const [dx, dz] of [[-24, 6], [22, 4]]) { K.box(K.STATIC, 1.2, 1.2, 1.2, 0xff8a2a, AX + dx, .6, dz); }
K.F.hills(AX, 0, { r: 170, seed: 4 });
const SPOT = { x: AX - 4, z: 4, ry: .1 };
// valise
const valise = () => { const G = new K.THREE.Group(); K.box(G, 1.4, 1.9, .7, 0x2fa84a, 0, .95, 0, { round: .1 }); K.box(G, .1, .9, .1, 0x333333, 0, 2.3, 0); for (const [i, c] of [[0, 0xF5CD30], [1, 0xc4281c], [2, 0x6fc3ff]]) K.box(G, .5, .3, .05, c, -.3 + i * .3, .6 + i * .45, .37, { cast: false }); return G; };
const v1 = valise(); v1.position.set(SPOT.x + 1.6, 0, SPOT.z + .3); K.scene.add(v1);

// Islande (x 6000) : neige et glaciers bleus
const IX = 6000;
K.plane(K.STATIC, 500, 500, 0xeef3f7, IX, 0, 0);
for (const [dx, dz, w, h, d] of [[-14, -22, 18, 12, 10], [2, -28, 22, 17, 12], [18, -21, 14, 10, 9], [-4, -16, 10, 5, 6], [11, -14, 7, 4, 5]]) K.box(K.STATIC, w, h, d, K.mat(0xaee0f5, { r: .3 }), IX + dx, h / 2, dz, { round: .08 });
for (let i = 0; i < 8; i++) K.box(K.STATIC, 3, 2, 3, K.mat(0xd6f0fb, { r: .3 }), IX - 20 + i * 6, .8, -8 - (i % 3) * 2, { ry: i, round: .1 });
const isl = K.panel(K.scene, 6, 1.4, ['ISLANDE'], { bg: '#ffffff', fg: '#2457c9' }); isl.position.set(IX + 8, 3, -4); K.cyl(K.STATIC, .15, .15, 3, 0x555555, IX + 8, 1.4, -4.1, { seg: 6 });
K.F.hills(IX, 0, { r: 170, seed: 11 });

// fac : vélo sans freins
function bike(x, z, ry = 0) { const G = new K.THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; K.STATIC.add(G);
  for (const dx of [-1.3, 1.3]) { const w = new K.THREE.Mesh(new K.THREE.TorusGeometry(.9, .12, 8, 20), K.mat(0x222222)); w.position.set(dx, .95, 0); G.add(w); }
  K.box(G, 2.6, .15, .15, 0x2fa84a, 0, 1.9, 0, { rz: -.1 }); K.box(G, .15, 1.2, .15, 0x2fa84a, -.4, 1.4, 0); K.box(G, .15, 1.2, .15, 0x2fa84a, 1.2, 1.5, 0, { rz: .3 });
  K.box(G, .8, .2, .3, 0x111111, -.4, 2.1, 0); K.box(G, .15, .15, 1.4, 0x111111, 1.4, 2.3, 0); return G; }
bike(2000 + 5, 2.5, .3);
// salon : un week-end à Marseille sur l'écran de la tante ? non : simple bouquet sur la table
// chambre-balcon : l'arbre en pot
K.F.plant(1100 + 5, 1.5, 1.1);
const pot = K.panel(K.scene, 3.4, .9, ['MA FORÊT'], { bg: '#ffffff', fg: '#2fa84a' }); pot.position.set(1100 + 5, 1.2, 2.25);

// ---- personnages ----
const base = { hat: 'beanie', hatColor: 0x2fa84a, beard: 0x6a4a2a, glasses: 'round', skin: P.skin, pants: 0x6a5a40, shoes: 0x8a6a4a };
const r19 = K.avatar({ hat: 'hair', hairColor: 0x6a4a2a, outfit: 'hoodie', shirt: 0x8fbf6a, pants: 0x3a5a8a, shoes: 0xffffff, prop: 'sign:L\'AVION TUE', face: 'angry' });
const r19b = K.avatar({ hat: 'hair', hairColor: 0x6a4a2a, outfit: 'hoodie', shirt: 0x8fbf6a, pants: 0x3a5a8a, shoes: 0xffffff, prop: 'phone', face: 'angry' });
const r24 = K.avatar({ ...base, hat: 'bun', hairColor: 0x6a4a2a, outfit: 'tee', shirt: 0xffffff, print: 'SOBRIÉTÉ', printColor: '#2fa84a', pants: 0xf2e6c8, face: 'smug' });
const r29 = K.avatar({ ...base, outfit: 'jacket', shirt: 0xc4281c, pants: 0x3a3a3a, prop: 'phone', face: 'grin' });
const r29b = K.avatar({ ...base, outfit: 'tee', shirt: 0x8fbf6a, print: 'ZÉRO CARBONE', printColor: '#ffffff', face: 'proud' });
const r34 = K.avatar({ ...base, outfit: 'tee', shirt: 0xffffff, print: 'L\'AVION TUE', printColor: '#c4281c', pants: 0x3a5a8a, prop: 'phone', face: 'smug' });
const r34s = K.avatar({ ...base, outfit: 'suit', shirt: 0x2f5a3a, tie: 0x2fa84a, pants: 0x2f5a3a, shoes: 0x222222, face: 'grin' });
const tante = { hat: 'curly', hairColor: 0xb5533f, glasses: true, skin: P.skin2 };
const mart = K.avatar({ ...tante, outfit: 'dress', shirt: 0xe7a9b8, prop: 'glass', face: 'happy' });
const mart2 = K.avatar({ ...tante, outfit: 'dress', shirt: 0x1f2a55, print: 'CREW', printColor: '#F5CD30', face: 'smile' });
const trophy = (av) => { const G = new K.THREE.Group(); K.cyl(G, .35, .45, .3, 0x3a2a1a, 0, .15, 0); K.cyl(G, .12, .12, .6, 0xF5CD30, 0, .6, 0); K.cyl(G, .55, .2, .9, 0xF5CD30, 0, 1.3, 0); K.box(G, 1.2, .15, .15, 0xF5CD30, 0, 1.8, 0); G.position.set(0, -.2, .3); av.propObj.add(G); return G; };
const trM = trophy(mart2), trR = trophy(r34s);
const famille = K.crowd(3, 1000, 0, 3, { hats: ['bald', 'long', 'hair'], seed: 21, props: ['glass', '', 'glass'] });
const etud = K.crowd(4, 2000, 0, 3, { hats: ['beanie', 'long', 'curly', 'hair'], seed: 31, outfits: ['hoodie', 'tee', 'hoodie', 'jacket'], props: ['sign:PRENDS TON VÉLO', '', 'megaphone', ''] });
const yogis = K.crowd(2, 3000, 0, 3, { hats: ['bun', 'long'], seed: 5, outfits: ['tee', 'tee'] });
const invites = K.crowd(5, 1200, 0, 3, { outfits: ['suit', 'dress', 'suit', 'dress', 'suit'], hats: ['hair', 'long', 'bald', 'bun', 'hair'], seed: 44, props: ['glass', 'glass', '', 'glass', ''] });
const passagers = K.crowd(3, AX, 0, 3, { seed: 9, outfits: ['suit', 'tee', 'jacket'], props: ['briefcase', 'phone', ''] });
const all = [r19, r19b, r24, r29, r29b, r34, r34s, mart, mart2, ...famille, ...etud, ...yogis, ...invites, ...passagers];
const hideAll = () => { all.forEach(a => a.hide(true)); v1.visible = false; };
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const crowdAt = (arr, x0, z0, dx, dz, ry, pose, t, face) => arr.forEach((v, i) => v.hide(false).at(x0 + i * dx, z0 + (i % 2) * dz, ry).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t));
const STAGE = { x: 1200, z: 4, ry: 0 };
const AUD = [[-9, 8, 2.5], [-12, 6, 2], [9, 8, -2.5], [12, 6, -2], [-6, 10, 2.8]];
const audience = (t, pose, face) => invites.forEach((v, i) => { const [dx, z, ry] = AUD[i]; v.hide(false).at(STAGE.x + dx, z, ry).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t); });

const SC = {
  // ouverture : Romain, tee « L'AVION TUE », devant un avion, valise à la main
  hook(t, lt) { hideAll(); put(r34, SPOT).pose([[0, 'phone'], [W('interdire') - .1, 'point'], [W('quarante') - .1, 'proud'], [W('comment') - .1, 'shrug']], t)
      .setFace(t < W('quarante') - .1 ? 'smug' : t < W('comment') - .1 ? 'grin' : 'cool', t); v1.visible = true;
    crowdAt(passagers, AX + 6, 7, 3.5, 1, -.3, 'walk', t, 'smile');
    K.cuts([[0, (l, k) => K.push(r34, 'full', k, { h: 'eye', side: .25, fov: 55 })],
            [W('cette') - .1, (l, k) => K.drone(V(AX + 14, 12, 26), V(AX + 6, 10, 24), V(AX + 2, 3, -6), V(AX - 2, 3, 0), k, 58)],
            [W('chut') - .1, (l, k) => K.push(r34, 'medium', k, { h: 'eye', side: -.15 })],
            [W('comment') - .1, (l, k) => K.orbit(r34, 'wide', -.5, -.2, k, { h: 'high', fov: 58 })]], lt, dur('hook'));
    return on(t, W('quarante'), W('chut') - .05) ? K.stamp(t, W('quarante'), 490, 530, '40 VOLS EN 1 AN', K.C.red, -4, 56) : ''; },
  // 19 ans : fac de géo, vélo sans freins, pancarte
  fac(t, lt) { hideAll(); crowdAt(etud, 1994, -1, 4, -1.2, .1, i => i % 2 ? 'clap' : 'cheer', t, 'happy');
    put(r19, FAC.square, 0, 2, 0).pose([[0, 'idle'], [W('vélo') - .1, 'point'], [W('pancarte') - .1, 'armsUp']], t).setFace(t < W('pancarte') - .1 ? 'smug' : 'shout', t);
    K.cuts([[0, (l, k) => K.drone(V(2012, 12, 28), V(2005, 8, 20), V(2000, 4, -6), V(2000, 3, 2), k, 58)],
            [rel('vélo', 0, 'fac'), (l, k) => K.orbit(r19, 'full', .5, .3, k, { h: 'eye' })],
            [rel('pancarte', 0, 'fac'), (l, k) => K.push(r19, 'full', k, { h: 'eye', side: -.2, dy: .8 })]], lt, dur('fac'));
    return K.ageBadge(t, r0('fac'), 830, 620, 19)
      + (on(t, W('vélo'), W('vélo') + 2.4) ? K.card(t, W('vélo'), 490, 1400, 520, ['🚲 VÉLO SANS FREINS']) : ''); },
  // repas de famille : tante Martine, Marseille en avion, « criminelle climatique », bloquée
  famille(t, lt) { hideAll(); const bl = t >= W('tocard') - .1; const R = bl ? r19b : r19;
    put(mart, HOME.table[0], 0, 0, 0).pose(t < W('criminelle') - .1 ? 'sitTalk' : 'sit', t).setFace(t < W('criminelle') - .1 ? 'happy' : t < W('tocard') ? 'shock' : 'sad', t);
    famille.forEach((v, i) => put(v, HOME.table[[1, 2, 4][i]]).pose(t < W('criminelle') - .1 ? (i % 2 ? 'drink' : 'sitTalk') : 'sit', t + i * .3).setFace(t < W('criminelle') - .1 ? 'smile' : 'shock', t));
    R.hide(false).at(1001.6, -3, Math.PI / 2 - .5).pose(bl ? [[0, 'phone'], [W('réseaux') - .1, 'typing']] : t < W('lève') - .1 ? 'idle' : [[0, 'idle'], [W('criminelle') - .1, 'shout']], t)
      .setFace(t < W('lève') - .1 ? 'flat' : bl ? 'smug' : 'shout', t);
    K.cuts([[0, (l, k) => K.drone(V(1008, 9, 11), V(1006, 8.5, 10), V(1005.5, 2.5, -4), V(1005, 2.5, -4), k, 58)],
            [rel('marseille', 0, 'famille'), (l, k) => K.drone(V(1001.5, 6.6, 3.2), V(1002, 6.3, 2.4), V(1004.8, 3.6, -5.8), V(1004.8, 3.6, -5.8), k, 52)],
            [rel('lève', 0, 'famille'), (l, k) => K.move(R, 'full', 'medium', k, { h: 'eye', side: -.6 }, { h: 'eye', side: -.5 })],
            [rel('criminelle', 0, 'famille'), (l, k) => K.push(R, 'close', k, { h: 'eye', side: -.5 })],
            [rel('tocard', 0, 'famille'), (l, k) => K.drone(V(1003, 8.5, 10), V(1004, 8, 9.5), V(1003.5, 2.5, -3.5), V(1004, 2.5, -3.5), k, 58)]], lt, dur('famille'));
    return (on(t, W('criminelle'), W('tocard') - .1) ? K.stamp(t, W('criminelle'), 490, 530, 'CRIMINELLE CLIMATIQUE', K.C.red, -4, 46) : '')
; },
  // 24 ans : Bali, retraite de sobriété, 12 h de vol
  bali(t, lt) { hideAll(); put(r24, BALI.deck, 3, 0, .2); r24.sitY = 0; r24.pose(t < W('douze') - .1 ? 'sit' : [[0, 'sit'], [W('douze') - .1, 'sitTalk']], t).setFace(t < W('chut', 3) ? 'smug' : 'wink', t);
    crowdAt(yogis, BALI.deck.x + 7, BALI.deck.z + .5, 3, 0, -.1, 'sit', t, 'smile');
    K.cuts([[0, (l, k) => K.drone(V(3012, 13, 26), V(3004, 10, 22), V(3000, 2, -4), V(2995, 2, 4), k, 58)],
            [rel('retraite', 0, 'bali'), (l, k) => K.orbit(r24, 'full', .4, .15, k, { h: 'high', dist: 1.4 })],
            [rel('douze', 0, 'bali'), (l, k) => K.push(r24, 'full', k, { h: 'eye', side: -.25, dist: 1.2 })],
            [rel('chut', 3, 'bali'), (l, k) => K.orbit(r24, 'full', -.2, .1, k, { h: 'high' })]], lt, dur('bali'));
    return K.ageBadge(t, r0('bali'), 830, 620, 24)
      + (on(t, W('retraite'), W('douze') - .1) ? K.card(t, W('retraite'), 490, 1400, 540, ['🧘 RETRAITE : 3 900 €']) : '')
      + (on(t, W('douze'), W('chut', 3) - .1) ? K.stamp(t, W('douze'), 490, 530, '12 H D\'AVION', K.C.red, -4, 56) : ''); },
  // 29 ans : Islande, selfie devant les glaciers
  islande(t, lt) { hideAll(); put(r29, { x: IX - 2, z: 2, ry: -.2 }).pose([[0, 'walk'], [W('glaciers') - .1, 'phone']], t).setFace(t < W('fondent') ? 'grin' : 'wink', t);
    K.cuts([[0, (l, k) => K.drone(V(IX + 16, 14, 30), V(IX + 8, 11, 26), V(IX, 4, -18), V(IX - 2, 3, -4), k, 58)],
            [rel('glaciers', 0, 'islande'), (l, k) => K.orbit(r29, 'full', .5, .2, k, { h: 'eye', fov: 55 })]], lt, dur('islande'));
    return K.ageBadge(t, r0('islande'), 830, 620, 29); },
  // pour compenser : un arbre, en pot, sur son balcon
  balcon(t, lt) { hideAll(); put(r29b, { x: 1100 + 2, z: 2, ry: .4 }).pose([[0, 'present'], [W('seul') - .1, 'proud'], [W('balcon') - .1, 'flex']], t).setFace(t < W('seul') ? 'happy' : 'smug', t);
    K.cuts([[0, (l, k) => K.orbit(r29b, 'full', -.3, -.05, k, { h: 'high', dist: 1.1 })],
            [rel('pot', 0, 'balcon'), (l, k) => K.push(r29b, 'medium', k, { h: 'eye', side: .35, dx: 1.2 })]], lt, dur('balcon'));
    return K.ageBadge(t, r0('balcon'), 830, 620, 29)
      + (on(t, W('plante'), W('plante') + 2.4) ? K.card(t, W('plante'), 490, 1400, 540, ['🌱 1 ARBRE. EN POT.']) : ''); },
  // 34 ans : quarante vols « pour la cause »
  trente(t, lt) { hideAll(); put(r34, SPOT, 2, 0, -.3).pose([[0, 'walk'], [W('sommet') - .1, 'phone'], [W('vélo', 1) - .1, 'proud']], t).setFace('cool', t); v1.visible = true; v1.position.set(SPOT.x + 3.6, 0, SPOT.z + .3);
    crowdAt(passagers, AX - 12, 6, 3.5, 1, .3, 'walk', t, 'flat');
    K.cuts([[0, (l, k) => K.orbit(r34, 'wide', .6, .3, k, { h: 'high', fov: 58 })],
            [rel('sommet', 0, 'trente'), (l, k) => K.drone(V(AX - 24, 9, 16), V(AX - 18, 8, 14), V(AX - 14, 4, -6), V(AX - 13, 4, -6), k, 50)],
            [rel('vélo', 1, 'trente'), (l, k) => K.push(r34, 'medium', k, { h: 'eye', side: -.25 })]], lt, dur('trente'));
    return K.ageBadge(t, r0('trente'), 830, 620, 34)
      + (on(t, W('dubaï'), W('dubaï') + 2.3) ? K.card(t, W('dubaï'), 490, 1400, 560, ['🌴 CLIMAT… À DUBAÏ']) : ''); },
  // gala : prix du passager de l'année, l'hôtesse c'est tante Martine
  gala(t, lt) { hideAll(); const give = t >= W('trophée') - .1; trM.visible = !give; trR.visible = give;
    audience(t, i => t >= W('bravo') - .1 ? 'laugh' : i % 2 ? 'clap' : 'drink', t >= W('bravo') - .1 ? 'laugh' : 'smile');
    put(r34s, STAGE, -1.8, 0, .25).pose(give ? [[0, 'cheer'], [W('bravo') - .1, 'scared']] : [[0, 'proud'], [W('passager', 1) - .1, 'cheer']], t)
      .setFace(t < W('martine', 1) - .1 ? 'happy' : t < W('bravo') - .1 ? 'shock' : 'cry', t);
    put(mart2, STAGE, 2.2, 0, -.35).pose(t < W('trophée') - .1 ? 'present' : t < W('sourit') - .1 ? 'idle' : 'cross', t).setFace(t < W('sourit') - .1 ? 'smile' : 'smug', t);
    if (t < W('scène') - .1) { const k = lt / (W('scène') - .1 - r0('gala')); K.orbit(r34s, 'wide', -.35, -.15, k, { h: 'high', fov: 58 }); }
    else K.cuts([[rel('scène', 0, 'gala'), (l, k) => K.move(r34s, 'full', 'full', k, { h: 'eye', side: .5, dx: 2 }, { h: 'eye', side: .35, dx: 2 })],
            [rel('martine', 1, 'gala'), (l, k) => K.push(mart2, 'medium', k, { h: 'eye', side: -.2 })],
            [rel('bravo', 0, 'gala'), (l, k) => K.push(mart2, 'close', k, { h: 'eye', side: -.1, dist: 1.35 })],
            [rel('chut', 6, 'gala'), (l, k) => K.drone(V(1199.5, 9, 15.2), V(1199.8, 8.8, 15), V(1200, 6.4, 4), V(1200, 6.4, 4), k, 62)]], lt, dur('gala'));
    return K.ageBadge(t, r0('gala'), 830, 620, 34)
      + (on(t, W('passager', 1), W('passager', 1) + 2.4) ? K.stamp(t, W('passager', 1), 490, 530, 'PASSAGER DE L\'ANNÉE', K.C.red, -4, 50) : ''); },
  fin(t, lt) { hideAll(); trR.visible = true; put(r34s, STAGE, -1.8, 0, .25).pose('facepalm', t).setFace('cry', t); put(mart2, STAGE, 2.2, 0, -.35).pose('laugh', t).setFace('laugh', t);
    audience(t, 'laugh', 'laugh');
    K.orbit(r34s, 'wide', -.2, -.5, lt / dur('fin'), { h: 'high', fov: 58, dx: 2 });
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'day', fac: 'day', famille: 'interior', bali: 'golden', islande: 'day', balcon: 'interior', trente: 'dusk', gala: 'interior', fin: 'interior' };
K.start({ scenes: SC, moods: MOODS });
