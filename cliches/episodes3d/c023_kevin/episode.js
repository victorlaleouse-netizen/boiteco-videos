// Épisode 23 : « Kevin : voter sert à rien… sa maison rasée à une voix » (apolitique / abstentionniste)
import * as K from './toon3d.js';
const { V, THREE, F } = K;
window.EP_TITLE = ['KEVIN : « VOTER SERT À RIEN »', '… SA MAISON RASÉE À UNE VOIX'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // surcouche visible entre a et b (2,5 s max)

// ---- décors ----
K.sky('day');
const HOME = K.SETS.home(1000, { tvText: ['TÉLÉ-', 'RÉALITÉ'] });
const ROOM = K.SETS.bedroom(1100);
F.tv(ROOM.x + 6, 2, -2.08, { text: ['PARTIE', 'EN COURS'] });
F.armchair(ROOM.x - 3, -3.2, 1.06, 0x5a5a6a);
const MAIRIE = K.SETS.fac(2000, { title: 'MAIRIE', banners: ['ÉLECTIONS', 'MUNICIPALES'] });

// la carte d'électeur qui cale la table basse (salon)
{ const c = K.panel(K.STATIC, 1.5, .95, ['CARTE', "D'ÉLECTEUR"], { bg: '#e8f0ff', fg: '#2457c9', border: '#2457c9' });
  c.rotation.x = -Math.PI / 2 + .25; c.position.set(HOME.x - 8.75, .22, -2.75); }

// ===== le lotissement des Lilas (x = 5000) : route en z = 8, maison de Kevin en (CX, -8)
const CX = 5000;
K.plane(K.STATIC, 700, 700, K.mat(0x7dbb5a, { map: 'grass', r: 1 }), CX, 0, 0, { map: true, tile: 5 });
K.plane(K.STATIC, 700, 8, K.mat(0x4a4e57, { map: 'asphalt', r: .95 }), CX, .03, 8, { map: true, tile: 6 });
for (let i = -60; i < 60; i++) K.plane(K.STATIC, 2.4, .25, K.mat(0xf2c230, { r: .6 }), CX + i * 5, .05, 8);
K.box(K.STATIC, 700, .3, 2.6, K.mat(0xcfcac2, { map: 'concrete' }), CX, .15, 2.8, { map: true, tile: 2.6, cast: false });
for (const [dx, c, rf] of [[-16, 0xe9dcc6, 0x4a4f5a], [16, 0xf2d27a, 0x6a3a2a], [-32, 0x5b7fc7, 0x3a3f4a], [32, 0xe7a9b8, 0x4a4f5a]]) F.house(CX + dx, -8, { color: c, roof: rf, seed: 400 + dx });
for (const [dx, c] of [[-9, 0xa8b8c8], [7, 0xf4f1ea], [23, 0xd9a066], [-25, 0x9cc8a0]]) F.house(CX + dx, 25, { ry: Math.PI, color: c, seed: 500 + dx });
for (const [x, z, s] of [[CX - 24, -3, 1], [CX + 24, -3.5, 1.1], [CX - 8, 19, 1], [CX + 15, 19, 1.1], [CX + 40, -4, 1.2]]) F.tree(x, z, s);
F.streetLamp(CX - 12, 1.8, 0); F.streetLamp(CX + 20, 1.8, 0);
F.car(CX - 20, 5.5, Math.PI / 2, 0x2457c9); F.car(CX + 27, 10.5, -Math.PI / 2, 0xf2f2f2);
F.woodFence(K.STATIC, CX - 60, CX + 60, -16.5, 2.6);
F.hills(CX, 8, { r: 170, seed: 9 });
// maison de Kevin (sortie du décor figé pour pouvoir la raser)
const KH = F.house(CX, -8, { w: 10, floors: 2, color: 0x9cc8a0, roof: 0x4a3f3a, seed: 77, fence: false, garage: false, porch: true, chimney: true });
K.scene.add(KH);
// gravats
const RUB = new THREE.Group(); K.scene.add(RUB);
{ const r = K.rng(23); for (let i = 0; i < 26; i++) K.box(RUB, .8 + r() * 1.8, .4 + r() * .9, .8 + r() * 1.6, [0x9cc8a0, 0x4a3f3a, 0x8d8a84, 0xb0aba3][i % 4], CX - 8 + r() * 16, .3 + r() * .5, -12 - r() * 3, { rx: r() - .5, ry: r() * 3, rz: r() - .5 }); }
// le rond-point des Lilas, posé sur l'ancien jardin de Kevin
const RP = new THREE.Group(); K.scene.add(RP);
{ const Z = -5;
  K.cyl(RP, 10.5, 10.5, .06, K.mat(0x4a4e57, { map: 'asphalt', r: .95 }), CX, .04, Z, { seg: 40, cast: false });
  K.plane(RP, 8, 9, K.mat(0x4a4e57, { map: 'asphalt', r: .95 }), CX, .045, 4, { map: true, tile: 6 });
  K.cyl(RP, 6.3, 6.3, .45, 0xd8d4cc, CX, .22, Z, { seg: 40 }); K.cyl(RP, 6, 6, .5, K.mat(0x6fae4f, { r: 1 }), CX, .25, Z, { seg: 40 });
  const r = K.rng(5); for (let i = 0; i < 22; i++) { const a = r() * 6.28, d = 3.6 + r() * 2; K.ball(RP, .28, [0xff6fa8, 0xffd84a, 0xffffff, 0xc08bff][i % 4], CX + Math.cos(a) * d, .7, Z + Math.sin(a) * d); }
  for (const dx of [3.2, 6.2]) K.box(RP, .15, 3, .15, 0x555555, CX + dx, 2, Z - 1.6);
  const p = K.panel(RP, 4.4, 1.5, ['ROND-POINT', 'DES LILAS'], { bg: '#2457c9', fg: '#ffffff', border: '#ffffff' }); p.position.set(CX + 4.7, 3.3, Z - 1.5); }
// le canapé de Kevin, rescapé, au milieu du rond-point
const SOFA = F.sofa(CX - 1.4, -4.6, 0, 0x8a6a4a, 6); K.scene.add(SOFA); SOFA.position.y = .5;
// le bulldozer
const BZ = new THREE.Group(); K.scene.add(BZ);
{ const y = K.mat(0xf2b81e, { r: .5 });
  K.box(BZ, 3.4, 1.8, 5, y, 0, 2.1, -.4, { round: .15 }); K.box(BZ, 3, 2.6, 2.4, y, 0, 4.3, -1.4, { round: .1 }); K.box(BZ, 3.06, 1.7, 2, K.GLASS, 0, 4.5, -1.4, { cast: false });
  for (const sx of [-1.9, 1.9]) { K.box(BZ, .9, 1.4, 6, 0x222222, sx, .7, -.4, { round: .3 }); for (let k = 0; k < 4; k++) K.cyl(BZ, .45, .45, .95, 0x555555, sx, .7, -2.6 + k * 1.45, { rz: Math.PI / 2, seg: 10 }); }
  K.box(BZ, 5, 2.2, .35, 0x8a8a8a, 0, 1.3, 3.2, { rx: -.15 }); for (const sx of [-1.4, 1.4]) K.box(BZ, .3, .3, 2, 0x555555, sx, 1.7, 2.1);
  K.cyl(BZ, .12, .12, 1.6, 0x333333, .9, 5.4, -.2, { seg: 6 }); }
// tableau des résultats (mairie)
const BOARD = new THREE.Group(); K.scene.add(BOARD);
{ K.box(BOARD, 9.6, 6, .3, 0x333333, 0, 4.2, 0); for (const dx of [-4, 4]) K.box(BOARD, .3, 1.4, .3, 0x333333, dx, .7, 0);
  const p = K.panel(BOARD, 9, 5.4, ['RÉSULTATS', 'GÉRARD : 412', 'MONIQUE : 411'], { bg: '#ffffff', fg: '#111111' }); p.position.set(0, 4.2, .2); }
BOARD.position.set(MAIRIE.x, 0, 5);

// ---- personnages ----
const kHead = { hat: 'cap', hatColor: 0xc4281c, hairColor: 0x5a3a22 };
const k18 = K.avatar({ outfit: 'hoodie', shirt: 0x8a8f99, pants: 0x2a2f3a, shoes: 0xf4f1ea, ...kHead, prop: 'phone', face: 'smug' });
const k25 = K.avatar({ outfit: 'tee', shirt: 0x222222, print: 'TOUS POURRIS', printColor: '#ffffff', pants: 0x3a3f4a, shoes: 0xf4f1ea, ...kHead, beard: 0x5a3a22, prop: 'phone', face: 'smug' });
const k30 = K.avatar({ outfit: 'tee', shirt: 0x222222, print: 'TOUS POURRIS', printColor: '#ffffff', pants: 0x3a3f4a, shoes: 0xf4f1ea, ...kHead, beard: 0x5a3a22, face: 'smug' });
const k38O = { outfit: 'jacket', shirt: 0x2a4a8a, pants: 0x2a4a8a, shoes: 0xf4f1ea, ...kHead, beard: 0x5a3a22 };
const k38 = K.avatar({ ...k38O, face: 'flat' });
const k38s = K.avatar({ ...k38O, prop: 'sign:J\'AI PAS|VOTÉ POUR ÇA !', face: 'angry' });
k38s.propObj.position.x += 1.1;   // pancarte écartée de la tête
const mamie = K.avatar({ outfit: 'jacket', shirt: 0xf2c230, pants: 0x5a4a6a, shoes: 0x3a2a1a, hat: 'bun', hairColor: 0xdddddd, glasses: true, face: 'smile', scale: .9 });
const mere = K.avatar({ outfit: 'dress', shirt: 0xd96aa0, hat: 'long', hairColor: 0x8a5a32, face: 'smile' });
const monique = K.avatar({ outfit: 'dress', shirt: 0x3d8a6a, hat: 'bun', hairColor: 0x8a5a32, glasses: true, prop: 'sign:PAS DE|ROND-POINT', face: 'smile' });
const moniqueC = K.avatar({ outfit: 'dress', shirt: 0x3d8a6a, hat: 'bun', hairColor: 0x8a5a32, glasses: true, face: 'cry' });
const gerard = K.avatar({ outfit: 'suit', shirt: 0x2a2f3a, pants: 0x2a2f3a, tie: 0xc4281c, hat: 'bald', beard: 0x9a9a9a, prop: 'sign:ROND-POINT|GÉANT !', face: 'grin' });
const maire = K.avatar({ outfit: 'suit', shirt: 0x2a2f3a, pants: 0x2a2f3a, tie: 0xc4281c, hat: 'bald', beard: 0x9a9a9a, face: 'smug' });
for (const a of [monique, gerard]) a.propObj.position.x += 1.1;
const all = [k18, k25, k30, k38, k38s, mamie, mere, monique, moniqueC, gerard, maire];
const hideAll = () => { all.forEach(a => a.hide(true)); BZ.visible = false; BOARD.visible = false; };
const put = (av, x, z, ry = 0) => av.hide(false).at(x, z, ry);
const lot = (after) => { KH.visible = !after; RUB.visible = after; RP.visible = after; SOFA.visible = after; };
const shot = (x, y, z, lx, ly, lz, k, fov = 52, d = [.6, 0, -.8]) => K.drone(V(x, y, z), V(x + d[0], y + d[1], z + d[2]), V(lx, ly, lz), V(lx + d[0] * .5, ly, lz), k, fov);
const onSofa = (av) => { put(av, CX - 1.4, -4.8, 0); av.g.position.y = .5; return av; };
const lotWide = (k, a = 0) => shot(CX + 2 + a, 10, 30, CX + 1 + a, 2.5, -5, k, 58, [-1.2, -.2, -1]);

const SC = {
  // ouverture : Kevin, 38 ans, sur son canapé au milieu du rond-point, gravats et bulldozer derrière
  hook(t, lt) { hideAll(); lot(true);
    BZ.visible = true; BZ.position.set(CX + 11, 0, -11); BZ.rotation.y = -2.2;
    onSofa(k38).pose('sit', t).setFace(t < W('aujourd\'hui') - .1 ? 'smug' : t < W('chut') - .1 ? 'angry' : t < W('comment') - .1 ? 'shh' : 'sad', t);
    K.cuts([[0, (l, k) => shot(CX + .5, 5.5, 16.5, CX + .5, 3, -5, k, 56, [-.6, -.2, -1])],
            [W('chut') - .1, (l, k) => K.push(k38, 'full', k, { h: 'eye', yaw: .15 })],
            [W('comment') - .1, (l, k) => lotWide(k)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 38); },
  // 18 ans : il reçoit sa carte d'électeur et s'en sert pour caler la table basse
  canape(t, lt) { hideAll();
    put(k18, HOME.sofa[1].x, HOME.sofa[1].z, 0).pose([[0, 'sit'], [W('tous') - .1, 'sitTalk']], t).setFace(t < W('tous') - .1 ? 'smug' : 'grin', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x - 2, 7, 10), V(HOME.x - 2.4, 6.8, 9.4), V(HOME.x - 7, 2.2, -5.5), V(HOME.x - 7, 2.2, -5.2), k, 58)],
            [rel('devise', 0, 'canape'), (l, k) => K.push(k18, 'full', k, { h: 'eye', yaw: .15 })],
            [rel('moi', 0, 'canape'), (l, k) => K.push(k18, 'medium', k, { h: 'eye', yaw: -.3 })]], lt, dur('canape'));
    return K.ageBadge(t, r0('canape'), 830, 620, 18)
      + (on(t, W('caler'), W('caler') + 2.2) ? K.card(t, W('caler'), 490, 1400, 470, ['🗳️ = CALE DE TABLE']) : '')
      + (on(t, W('tous'), W('tous') + 1.8) ? K.stamp(t, W('tous'), 490, 530, 'TOUS POURRIS', K.C.red, -5, 56) : ''); },
  // 25 ans : jour d'élection, console jusqu'à 20 h, puis il hurle sur Facebook
  console(t, lt) { hideAll();
    const fb = t >= W('facebook') - .2;
    put(k25, ROOM.x - 3, -3.4, 1.06).pose(fb ? [[0, 'sitTalk']] : [[0, 'sit']], t)
      .setFace(t < W('facebook') - .2 ? 'grin' : t < W('chut', 3) - .1 ? 'shout' : 'shh', t);
    K.cuts([[0, (l, k) => K.drone(V(ROOM.x - 1, 6, 9), V(ROOM.x - 1.4, 5.8, 8.4), V(ROOM.x - 1.5, 2.6, -2.5), V(ROOM.x - 1.5, 2.6, -2.3), k, 58)],
            [rel('puis', 0, 'console'), (l, k) => K.push(k25, 'full', k, { h: 'eye', yaw: -.5 })],
            [rel('chut', 3, 'console'), (l, k) => K.push(k25, 'full', k, { h: 'eye', yaw: -.4 })]], lt, dur('console'));
    return K.ageBadge(t, r0('console'), 830, 620, 25)
      + (on(t, W('console'), W('console') + 2.2) ? K.card(t, W('console'), 490, 1400, 470, ['🎮 JUSQU\'À 20 H']) : '')
      + (on(t, W('encore'), W('chut', 3) - .1) ? K.stamp(t, W('encore'), 490, 530, '« ON NOUS A VOLÉS ! »', K.C.red, -4, 48) : ''); },
  // 30 ans : repas de famille, mamie Yvette rentre trempée du bureau de vote ; « voter, c'est un truc de moutons »
  mamie(t, lt) { hideAll();
    const T = HOME.table; const walk = K.ss(K.seg(t, r0('mamie') + .3, W('rentre') + 1.2));
    put(k30, T[1].x, T[1].z, 0).pose([[0, 'sit'], [W('explique') - .2, 'sitTalk'], [W('moutons') - .2, 'laugh']], t).setFace(t < W('explique') - .2 ? 'smile' : 'smug', t);
    put(mere, T[0].x, T[0].z, 0).pose('sit', t).setFace(t < W('moutons') - .2 ? 'smile' : 'shock', t);
    put(mamie, HOME.x + 13.5 - 2.2 * walk, 3 - 5.6 * walk, walk < 1 ? Math.PI - .2 : -Math.PI / 2).pose(walk < 1 && walk > 0 ? 'walk' : t < W('moutons') - .2 ? 'idle' : 'angry', t)
      .setFace(t < W('moutons') - .2 ? 'smile' : 'angry', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x + 3, 8.5, 11), V(HOME.x + 3.4, 8.3, 10.4), V(HOME.x + 9, 2.4, -3.6), V(HOME.x + 9, 2.4, -3.4), k, 58)],
            [rel('kevin', 2, 'mamie'), (l, k) => K.drone(V(HOME.x + 12.5, 5.6, 5.5), V(HOME.x + 12, 5.3, 4.6), V(HOME.x + 9.6, 3, -4.5), V(HOME.x + 9.4, 3, -4.5), k, 62)]], lt, dur('mamie'));
    return K.ageBadge(t, r0('mamie'), 830, 620, 30)
      + (on(t, W('quatre-vingt-neuf'), W('quatre-vingt-neuf') + 2.4) ? K.card(t, W('quatre-vingt-neuf'), 490, 1400, 470, ['☔ 89 ANS, TREMPÉE']) : '')
      + (on(t, W('moutons'), W('moutons') + 2) ? K.stamp(t, W('moutons'), 490, 530, '« BÊÊÊ ! »', K.C.red, -5, 56) : ''); },
  // 38 ans : municipales, Monique contre Gérard ; Kevin : « C'est pareil »
  municipales(t, lt) { hideAll();
    const X = MAIRIE.x;
    put(monique, X - 6, -1, .3).pose([[0, 'idle'], [W('monique') - .1, 'present']], t).setFace('smile', t);
    put(gerard, X + 6, -1, -.3).pose([[0, 'idle'], [W('gérard') - .1, 'armsUp']], t).setFace('grin', t);
    put(k38, X, 3, 0).pose([[0, 'idle'], [W('fout') - .2, 'shrug']], t).setFace(t < W('fout') - .2 ? 'flat' : 'smug', t);
    K.cuts([[0, (l, k) => shot(X, 9, 30, X, 4, -4, k, 58, [-.6, -.2, -1])],
            [rel('monique', 0, 'municipales'), (l, k) => K.push(monique, 'full', k, { h: 'eye', yaw: .2, dist: 1.3 })],
            [rel('gérard', 0, 'municipales'), (l, k) => K.push(gerard, 'full', k, { h: 'eye', yaw: -.2, dist: 1.3 })],
            [rel('lui', 1, 'municipales'), (l, k) => K.push(k38, 'full', k, { h: 'eye', yaw: .1 })]], lt, dur('municipales'));
    return K.ageBadge(t, r0('municipales'), 830, 620, 38); },
  // dimanche : il dort jusqu'à midi
  dodo(t, lt) { hideAll();
    put(k38, ROOM.bed.x, ROOM.bed.z, ROOM.bed.ry); k38.sitY = .45; k38.pose('sleep', t); k38.legL.rotation.x = k38.legR.rotation.x = -1.55; k38.root.position.y = .45; k38.setFace('sleepy', t);
    K.push(k38, 'full', lt / dur('dodo'), { h: 'high', yaw: .3 });
    return K.ageBadge(t, r0('dodo'), 830, 620, 38)
      + (on(t, W('dort'), W('dort') + 2) ? K.card(t, W('dort'), 490, 1400, 470, ['😴 ZÉRO VOTE']) : ''); },
  // résultat : Gérard 412, Monique 411
  resultat(t, lt) { hideAll(); k38.sitY = -.1;
    const X = MAIRIE.x; BOARD.visible = true;
    put(gerard, X + 7, 5.5, -.3).pose([[0, 'idle'], [W('gérard', 1) - .1, 'cheer']], t).setFace('laugh', t);
    put(moniqueC, X - 7, 5.5, .3).pose([[0, 'idle'], [W('monique', 1) - .1, 'cry']], t).setFace(t < W('monique', 1) - .1 ? 'worried' : 'cry', t);
    K.cuts([[0, (l, k) => shot(X, 7, 30, X, 4, 5, k, 58, [-.4, -.2, -1])],
            [rel('onze', 0, 'resultat'), (l, k) => shot(X - .5, 4.8, 22, X, 4.2, 5, k, 54, [.3, 0, -.6])]], lt, dur('resultat'));
    return K.ageBadge(t, r0('resultat'), 830, 620, 38)
      + (on(t, W('onze'), W('onze') + 2.2) ? K.stamp(t, W('onze'), 490, 530, 'À UNE VOIX', K.C.red, -5, 56) : ''); },
  // lundi : le bulldozer passe sur sa maison
  bulldozer(t, lt) { hideAll(); lot(false); k38.sitY = -.1;
    const crush = K.ss(K.seg(t, W('passe') - .2, W('maison', 2) + .8));
    BZ.visible = true; BZ.position.set(CX + 15 - 9 * K.ss(K.seg(t, r0('bulldozer'), W('maison', 2) + .8)), 0, -8); BZ.rotation.y = -Math.PI / 2;
    KH.visible = crush < .98; KH.scale.y = Math.max(.05, 1 - crush); RUB.visible = crush > .5;
    put(k38, CX - 3, 3.6, .3).pose('scared', t).setFace('shock', t);
    shot(CX - 1.5, 8, 21, CX, 3, -6, lt / dur('bulldozer'), 58, [-.8, -.3, -.6]);
    return K.ageBadge(t, r0('bulldozer'), 830, 620, 38); },
  // la chute : à la mairie, « Scandale ! J'ai jamais voté pour ça ! » ; le maire : « Justement. »
  chute(t, lt) { hideAll(); KH.scale.y = 1;
    const X = MAIRIE.x;
    put(k38, X - 2.4, 2.5, .5).pose([[0, 'walk'], [W('scandale') - .2, 'shout'], [W('justement') - .1, 'angry']], t)
      .setFace(t < W('justement') - .1 ? 'shout' : t < W('chut', 6) - .1 ? 'shock' : 'shh', t);
    put(maire, X + 2.6, 1.5, -.5).pose([[0, 'cross'], [W('justement') - .2, 'present']], t).setFace('smug', t);
    K.cuts([[0, (l, k) => shot(X, 7.5, 24, X, 4, -2, k, 58, [-.4, -.2, -1])],
            [rel('scandale', 0, 'chute'), (l, k) => K.push(k38, 'full', k, { h: 'eye', yaw: .35 })],
            [rel('maire', 0, 'chute'), (l, k) => K.push(maire, 'medium', k, { h: 'eye', yaw: -.3 })],
            [rel('chut', 6, 'chute'), (l, k) => K.push(k38, 'close', k, { h: 'eye', yaw: .3 })]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 830, 620, 38); },
  // fin : retour au rond-point, Kevin sur son canapé avec sa pancarte
  fin(t, lt) { hideAll(); lot(true);
    BZ.visible = true; BZ.position.set(CX + 11, 0, -11); BZ.rotation.y = -2.2;
    onSofa(k38s).pose('sit', t).setFace('angry', t);
    shot(CX + .5, 5.5, 16.5, CX + .5, 3, -5, lt / dur('fin'), 56, [1.2, 2, 5]);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'day', canape: 'interior', console: 'interior', mamie: 'interior', municipales: 'day', dodo: 'interior', resultat: 'golden', bulldozer: 'day', chute: 'day', fin: 'golden' };
K.start({ scenes: SC, moods: MOODS });
