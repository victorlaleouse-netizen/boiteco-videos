// Épisode 17 : « Jordan crache sur les CDI… et supplie pour un CDI » (start-up nation)
import * as K from './toon3d.js';
const { P, V, THREE } = K;
window.EP_TITLE = ['JORDAN CRACHE SUR LES CDI', '… ET SUPPLIE POUR UN CDI'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // overlay visible between a and b (2,5 s max)

// ---- décors du kit ----
K.sky('day');
const ST = K.SETS.street(0);
const HOME = K.SETS.home(1000);
const ROOM = K.SETS.bedroom(1100, { wall: 0xf2b8c8 });
const OFF = K.SETS.office(1200, { banner: ['STAGIAIRES : 600 €'], board: ['STAGE', 'CAFÉ À VOLONTÉ', 'PAS DE TÉLÉTRAVAIL'] });
const FAC = K.SETS.fac(2000, { title: 'HÔTEL ZONE INDUSTRIELLE', banners: ['QUITTEZ VOTRE CDI', 'LIBRE À 25 ANS'] });

// sapin de Noël dans le salon
K.cyl(K.STATIC, .3, .3, 1, 0x6a4a2a, HOME.x + 12.5, .5, -9.5, { seg: 8 });
K.cyl(K.STATIC, .05, 2.2, 5.2, 0x2f7a3a, HOME.x + 12.5, 3.6, -9.5, { seg: 10 });
for (let k = 0; k < 9; k++) K.ball(K.STATIC, .25, [0xc4281c, 0xffd84a, 0x2457c9][k % 3], HOME.x + 12.5 + Math.cos(k * 2.1) * (1.9 - k * .17), 1.8 + k * .45, -9.5 + Math.sin(k * 2.1) * (1.9 - k * .17));

// mouton (callback « les moutons »)
function sheep(x, z, ry = 0) {
  const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; K.STATIC.add(G);
  K.ball(G, .95, K.mat(0xf6f3ea, { flat: true }), 0, 1.3, 0, { ico: 1, sy: .8 });
  K.ball(G, .6, K.mat(0xf6f3ea, { flat: true }), .1, 1.6, -.7, { ico: 1 }); K.ball(G, .6, K.mat(0xf6f3ea, { flat: true }), -.1, 1.5, .7, { ico: 1 });
  K.box(G, .55, .7, .6, 0x222222, 0, 1.55, 1.35, { round: .15 });
  for (const [a, b] of [[-.4, -.5], [.4, -.5], [-.4, .5], [.4, .5]]) K.box(G, .18, .8, .18, 0x222222, a, .4, b);
  return G;
}

// lamborghini jaune (longue sur x)
function lambo(parent, x, z) {
  const G = new THREE.Group(); G.position.set(x, 0, z); parent.add(G);
  const y = K.mat(0xffc400, { r: .25 });
  K.box(G, 5.6, .85, 2.6, y, 0, .8, 0, { round: .3 });
  K.box(G, 2.6, .7, 2.2, y, -.3, 1.5, 0, { round: .3 });
  K.box(G, 2.4, .5, 2.25, K.GLASS, -.3, 1.55, 0, { cast: false });
  K.box(G, .3, .3, 2.6, 0x222222, -2.75, 1.5, 0);
  for (const [wx, wz] of [[-1.8, 1.2], [-1.8, -1.2], [1.8, 1.2], [1.8, -1.2]]) K.cyl(G, .55, .55, .4, 0x1d1d1d, wx, .55, wz, { rx: Math.PI / 2, seg: 14 });
  const p = K.panel(G, 2.6, .55, ['LOCATION 1 H'], { bg: '#ffffff', fg: '#c4281c', border: '#111111' }); p.position.set(1.2, .9, 1.32);
  return G;
}
const LX = ST.x + 2, LZ = 5.9;
const CAR = lambo(K.scene, LX, LZ);

// l'usine (x 5000) : panneau « ON EMBAUCHE », vieille affiche de Jordan, moutons
const UX = 5000;
K.plane(K.STATIC, 500, 500, P.grass, UX, 0, 0);
K.plane(K.STATIC, 30, 16, K.mat(0xbdb6a8, { map: 'concrete' }), UX, .02, -2, { map: true, tile: 3 });
K.box(K.STATIC, 36, 12, 12, K.mat(0xb5533f, { map: 'brick' }), UX, 6, -16, { map: true, tile: 4 });
K.box(K.STATIC, 37, .8, 13, 0x5a5a5a, UX, 12.4, -16);
for (const dx of [-12, -8]) K.cyl(K.STATIC, 1, 1.3, 14, 0x8a6a5a, UX + dx, 19, -18, { seg: 12 });
const usine = K.panel(K.STATIC, 10, 1.6, ['USINE'], { bg: '#20242e', fg: '#ffffff' }); usine.position.set(UX - 3, 10, -9.95);
K.box(K.STATIC, 6, 6, .2, 0x4a4f5a, UX + 7, 3, -9.95, { cast: false });
const emb = K.panel(K.STATIC, 5, 1.1, ['ON EMBAUCHE'], { bg: '#ffd84a', fg: '#111111', border: '#111111' }); emb.position.set(UX + 7, 6.9, -9.8);
for (let i = -6; i <= 6; i++) K.box(K.STATIC, 1.8, 1.4, .1, K.GLASS, UX - 3 + i * 2.6, 7.2, -9.95, { cast: false });
// la vieille affiche de Jordan
for (const dx of [-2.6, 2.6]) K.box(K.STATIC, .25, 5.2, .25, 0x5a4a3a, UX - 8 + dx, 2.6, -3.2);
const aff = K.panel(K.STATIC, 6, 3, ['JORDAN', 'LE CDI = MOUTONS'], { bg: '#ffd84a', fg: '#c4281c', border: '#111111' }); aff.position.set(UX - 8, 4.2, -3.05);
sheep(UX + 6, 2.2, -.6); sheep(UX + 8.5, 3.8, -.9); sheep(UX + 4.2, 4.4, -.3);
K.F.car(UX + 13, 3, 0, 0x7a7a7a); K.F.tree(UX - 16, -4, 1.2); K.F.tree(UX + 17, -6, 1.3);
K.F.hills(UX, 0, { r: 160, seed: 13 });

// le bureau du chef d'équipe (x 6000), ouvert vers +z
const EX = 6000;
K.plane(K.STATIC, 500, 500, P.grass, EX, 0, 0);
K.plane(K.STATIC, 22, 16, K.mat(0xbdbdbd, { map: 'concrete' }), EX, .02, 0, { map: true, tile: 3 });
K.box(K.STATIC, 22, 10, .5, 0xd8d2c4, EX, 5, -7);
K.box(K.STATIC, .5, 10, 14, 0xd8d2c4, EX - 11, 5, 0); K.box(K.STATIC, .5, 10, 14, 0xd8d2c4, EX + 11, 5, 0);
K.box(K.STATIC, 22.5, .5, 14.5, 0xeeeeee, EX, 10.1, 0, { cast: false });
K.box(K.STATIC, 8, 3.6, .15, K.GLASS, EX - 5, 5.6, -6.7, { cast: false });
const chef = K.panel(K.STATIC, 5.2, 1, ["CHEF D'ÉQUIPE"], { bg: '#2457c9', fg: '#ffffff' }); chef.position.set(EX + 4.5, 7.4, -6.7);
const horl = K.panel(K.STATIC, 2, .9, ['06:00'], { bg: '#111111', fg: '#ff5a4a' }); horl.position.set(EX + 4.5, 5.6, -6.7);
K.F.desk(EX, -3, 0, { w: 6, mug: true, monitor: false }); K.F.officeChair(EX, -5.1, 0, 0x333333);
K.F.shelf(EX - 9.6, -3, Math.PI / 2, { w: 4, seed: 5 }); K.F.plant(EX + 9.5, -5.5, 1.1);
K.box(K.STATIC, 1.6, 4.4, 1.4, 0x8a9099, EX + 9.6, 2.2, -1, { round: .05 });
K.lamp(EX, 9, -2, 0xffffff, 40, 24); K.lamp(EX, 8, 4, 0xfff1dc, 25, 20);
K.F.hills(EX, 0, { r: 160, seed: 15 });

// ---- personnages ----
const j22o = { outfit: 'tee', shirt: 0x111111, print: 'CEO', printColor: '#ffd84a', pants: 0x2a3550, shoes: 0xffffff, hat: 'hair', hairColor: 0x3a2414, glasses: 'sun' };
const j22 = K.avatar({ ...j22o, prop: 'phone', face: 'smug' });
const j25 = K.avatar({ outfit: 'suit', shirt: 0x1a1a1a, pants: 0x1a1a1a, shoes: 0x111111, hat: 'hair', hairColor: 0x3a2414, prop: 'laptop', face: 'smug' });
const j28 = K.avatar({ outfit: 'suit', shirt: 0xffffff, pants: 0x2a2a2a, shoes: 0x111111, hat: 'hair', hairColor: 0x3a2414, glasses: 'sun', beard: 0x3a2414, prop: 'mic', face: 'shout' });
const j33 = K.avatar({ ...j22o, shirt: 0x6a6a6a, glasses: false, beard: 0x3a2414, prop: 'phone', face: 'sad' });
const j33b = K.avatar({ ...j22o, shirt: 0x6a6a6a, glasses: false, beard: 0x3a2414, face: 'cry' });
const j34o = { outfit: 'suit', shirt: 0x4a4f5a, pants: 0x4a4f5a, shoes: 0x3a2a1a, tie: 0xc4281c, hat: 'hair', hairColor: 0x3a2414, beard: 0x3a2414, scale: .96 };
const j34 = K.avatar({ ...j34o, prop: 'sign:CDI|SVP', face: 'cry' });
const j34e = K.avatar({ ...j34o, face: 'worried' });
const j34w = K.avatar({ outfit: 'jacket', shirt: 0x2a4a8a, pants: 0x2a4a8a, shoes: 0x222222, hat: 'cap', hatColor: 0x2a4a8a, beard: 0x3a2414, prop: 'mug', face: 'sad' });
const pereO = { outfit: 'jacket', shirt: 0x2a4a8a, pants: 0x2a4a8a, shoes: 0x222222, hat: 'bald', beard: 0xaaaaaa, glasses: true };
const pere = K.avatar({ ...pereO, face: 'flat' });
const pereC = K.avatar({ ...pereO, prop: 'mug', face: 'smug' });
const mere = K.avatar({ outfit: 'dress', shirt: 0xb5533f, pants: 0xb5533f, shoes: 0x3a2a1a, hat: 'bun', hairColor: 0x8a8a8a, face: 'worried' });
const mereR = K.avatar({ outfit: 'dress', shirt: 0xb5533f, pants: 0xb5533f, shoes: 0x3a2a1a, hat: 'bun', hairColor: 0x8a8a8a, prop: 'mug', face: 'sad' });
const tata = K.avatar({ outfit: 'dress', shirt: 0x7a3aa0, pants: 0x7a3aa0, shoes: 0x3a2a1a, hat: 'curly', hairColor: 0xd9a040, glasses: 'round', prop: 'money', face: 'happy' });
const loueur = K.avatar({ outfit: 'suit', shirt: 0x222222, pants: 0x222222, shoes: 0x111111, hat: 'hair', hairColor: 0x111111, glasses: 'sun', prop: 'briefcase', face: 'flat' });
const collegues = K.crowd(3, OFF.x, 0, 4, { hats: ['long', 'hair', 'bun'], seed: 71, props: ['mug', 'laptop', ''], outfits: ['polo', 'jacket', 'dress'] });
const eleves = K.crowd(7, FAC.x, 3, 2.2, { hats: ['cap', 'hair', 'long', 'beanie', 'curly', 'hair', 'bun'], seed: 81, props: ['phone', '', 'sign:LIBRE !', '', 'phone', 'flag:#ffd84a', ''], outfits: ['hoodie', 'tee', 'tee', 'hoodie', 'polo', 'tee', 'hoodie'] });
const all = [j22, j25, j28, j33, j33b, j34, j34e, j34w, pere, pereC, mere, mereR, tata, loueur, ...collegues, ...eleves];
const hideAll = () => all.forEach(a => a.hide(true));
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const crowdAt = (arr, pts, pose, t, face) => arr.forEach((v, i) => v.hide(false).at(pts[i][0], pts[i][1], pts[i][2]).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t));

const SC = {
  // ouverture : Jordan, 34 ans, costume trop grand, pancarte « CDI SVP » devant l'usine… et sa vieille affiche « LE CDI = MOUTONS »
  hook(t, lt) { hideAll();
    put(j34, { x: UX - 2.4, z: 1.6, ry: -.15 }).pose([[0, 'idle'], [W('chut') - .1, 'idle'], [W('comment') - .1, 'shrug']], t)
      .setFace(t < W('trente-quatre') - .1 ? 'worried' : t < W('chut') - .1 ? 'cry' : t < W('comment') - .1 ? 'shh' : 'sad', t);
    K.cuts([[0, (l, k) => K.drone(V(UX - 4.5, 6.4, 17), V(UX - 4.4, 6.2, 16.2), V(UX - 4.6, 4.2, -2.5), V(UX - 4.5, 4.2, -2.2), k, 58)],
            [W('trente-quatre') - .1, (l, k) => K.push(j34, 'full', k, { h: 'eye', yaw: .2 })],
            [W('chut') - .1, (l, k) => K.push(j34, 'medium', k, { h: 'eye', yaw: -.1 })],
            [W('comment') - .1, (l, k) => K.drone(V(UX, 9, 24), V(UX - .5, 8.6, 23), V(UX - .5, 3.6, -3), V(UX - .5, 3.5, -2.5), k, 58)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 34); },
  // 22 ans : il quitte son stage en story
  stage(t, lt) { hideAll();
    put(j22, OFF.front, 0, 0, 0).pose([[0, 'phone'], [W('salariat') - .1, 'point'], [W('prison') + .1, 'walk']], t).setFace(t < W('salariat') - .1 ? 'smug' : 'shout', t);
    crowdAt(collegues, [[OFF.x - 7.5, -3.6, Math.PI], [OFF.x, -3.6, Math.PI], [OFF.x + 7.5, -3.6, Math.PI]], i => t < W('salariat') ? 'typing' : 'shrug', t, 'flat');
    K.cuts([[0, (l, k) => K.drone(V(OFF.x - 2, 8, 19), V(OFF.x - 1.6, 7.8, 18.4), V(OFF.x, 3.4, -2), V(OFF.x, 3.4, -1.6), k, 58)],
            [rel('salariat', 0, 'stage'), (l, k) => K.push(j22, 'full', k, { h: 'eye', yaw: .3 })]], lt, dur('stage'));
    return K.ageBadge(t, r0('stage'), 830, 620, 22)
      + (on(t, W('story'), W('story') + 2.3) ? K.stamp(t, W('story'), 490, 530, 'DÉMISSION EN STORY', K.C.red, -4, 50) : ''); },
  // 22 ans : la Lamborghini louée une heure, à crédit
  lambo(t, lt) { hideAll();
    put(j22, { x: LX - 3.8, z: 4.0, ry: .45 }).pose([[0, 'phone'], [W('libre') - .3, 'flex']], t).setFace(t < W('moi') - .1 ? 'smug' : 'cool', t);
    K.cuts([[0, (l, k) => K.drone(V(LX + 5.5, 7, 20.5), V(LX + 5.1, 6.9, 19.9), V(LX - 1.2, 2.4, 4.5), V(LX - 1.2, 2.4, 4.7), k, 56)],
            [rel('moi', 0, 'lambo'), (l, k) => K.drone(V(LX - 6, 5.2, 15.5), V(LX - 5.7, 5.1, 15), V(LX - 1.5, 2.6, 4.5), V(LX - 1.5, 2.6, 4.6), k, 56)]], lt, dur('lambo'));
    return on(t, W('crédit'), W('crédit') + 2.4) ? K.card(t, W('crédit'), 490, 1400, 560, ['💳 LAMBO À CRÉDIT']) : ''; },
  // 25 ans : repas de Noël, il traite son père de mouton, vend sa formation à tata Josiane
  noel(t, lt) { hideAll();
    put(pere, HOME.table[1]).pose([[0, 'sit'], [W('mouton') - .1, 'sitTalk']], t).setFace(t < W('mouton') - .1 ? 'flat' : 'angry', t);
    put(mere, HOME.table[0]).pose('sit', t).setFace('worried', t);
    put(tata, HOME.table[2]).pose([[0, 'sit'], [W('josiane') - .1, 'sitTalk']], t).setFace(t < W('josiane') - .1 ? 'flat' : 'happy', t);
    put(j25, { x: HOME.x + 12, z: -1.5, ry: -.9 }).pose([[0, 'talk'], [W('père') - .1, 'point'], [W('puis') - .1, 'present']], t).setFace(t < W('puis') - .1 ? 'smug' : 'grin', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x + 7, 9.2, 9.5), V(HOME.x + 7.2, 9, 9), V(HOME.x + 7.5, 2.4, -4.5), V(HOME.x + 7.5, 2.4, -4.3), k, 58)],
            [rel('mouton', 0, 'noel'), (l, k) => K.drone(V(HOME.x + 9, 7.6, 3.5), V(HOME.x + 8.8, 7.5, 3.2), V(HOME.x + 7, 3.4, -5.8), V(HOME.x + 7, 3.4, -5.8), k, 56)],
            [rel('puis', 0, 'noel'), (l, k) => K.drone(V(HOME.x + 3.5, 6.5, 8), V(HOME.x + 3.8, 6.4, 7.6), V(HOME.x + 10, 2.8, -3.5), V(HOME.x + 10, 2.8, -3.3), k, 56)]], lt, dur('noel'));
    return K.ageBadge(t, r0('noel'), 830, 620, 25)
      + (on(t, W('mouton'), W('mouton') + 1.6) ? K.stamp(t, W('mouton'), 490, 530, '« MOUTON »', K.C.red, -5, 56) : '')
      + (on(t, W('quatre-vingt-dix-sept'), W('quatre-vingt-dix-sept') + 2.4) ? K.card(t, W('quatre-vingt-dix-sept'), 490, 1400, 560, ['💸 997 € LA FORMATION']) : ''); },
  // 28 ans : séminaire, « Quittez votre CDI ! », 300 démissions… pour apprendre à vendre des formations
  seminaire(t, lt) { hideAll();
    put(j28, { x: FAC.x, z: -5.4, ry: 0 }).pose([[0, 'present'], [W('quittez') - .1, 'shout'], [W('démissionnent') - .1, 'armsUp'], [W('chut', 3) - .1, 'idle']], t)
      .setFace(t < W('chut', 3) - .1 ? (t < W('démissionnent') - .1 ? 'shout' : 'laugh') : 'shh', t);
    crowdAt(eleves, [[FAC.x - 7.5, 3.2, Math.PI - .3], [FAC.x - 5, 4.8, Math.PI - .2], [FAC.x - 3, 2.6, Math.PI - .2], [FAC.x + 3, 2.6, Math.PI + .2], [FAC.x + 5, 4.8, Math.PI + .2], [FAC.x + 7.5, 3.2, Math.PI + .3], [FAC.x + 9.5, 4.5, Math.PI + .4]],
      i => t < W('quittez') - .1 ? 'idle' : (t < W('apprend') ? 'cheer' : 'clap'), t, t < W('quittez') ? 'flat' : 'happy');
    K.cuts([[0, (l, k) => K.drone(V(FAC.x, 9, 22), V(FAC.x, 8.6, 21), V(FAC.x, 4, -4), V(FAC.x, 4, -3.6), k, 58)],
            [rel('quittez', 0, 'seminaire'), (l, k) => K.drone(V(FAC.x + .5, 10.5, 9), V(FAC.x + .4, 10.3, 8.4), V(FAC.x, 4.2, -5.4), V(FAC.x, 4.2, -5.4), k, 52)],
            [rel('apprend', 0, 'seminaire'), (l, k) => K.drone(V(FAC.x + 9, 9, 15), V(FAC.x + 8.6, 8.8, 14.4), V(FAC.x, 3.4, -2), V(FAC.x, 3.4, -1.8), k, 56)],
            [rel('chut', 3, 'seminaire'), (l, k) => K.drone(V(FAC.x + .3, 10, 6), V(FAC.x + .3, 9.9, 5.7), V(FAC.x, 4.2, -5.4), V(FAC.x, 4.2, -5.4), k, 50)]], lt, dur('seminaire'));
    return K.ageBadge(t, r0('seminaire'), 830, 620, 28)
      + (on(t, W('démissionnent'), W('démissionnent') + 1.8) ? K.stamp(t, W('démissionnent'), 490, 530, '300 DÉMISSIONS', K.C.red, -4, 54) : '')
      + (on(t, W('vendre'), W('chut', 3) - .05) ? K.card(t, W('vendre'), 490, 1400, 560, ['🎓 COURS : VENDRE']) : ''); },
  // 33 ans : plus personne n'achète, le loueur reprend la Lambo, retour chez maman
  crash(t, lt) { hideAll();
    const home = t >= W('retour', 1) - .1;
    if (!home) {
      CAR.position.set(LX, 0, LZ);
      put(j33, { x: LX + 1, z: 3.2, ry: .3 }).pose([[0, 'phone'], [W('loueur') - .1, 'cry']], t).setFace(t < W('loueur') - .1 ? 'sad' : 'cry', t);
      if (t >= W('loueur') - .1) put(loueur, { x: LX - 3.4, z: 3.4, ry: .6 }).pose([[W('loueur') - .1, 'walk'], [W('lambo') - .1, 'point']], t).setFace('flat', t);
    } else {
      put(j33b, ROOM.bed).pose('sit', t).setFace('cry', t); j33b.sitY = .45;
      put(mereR, { x: ROOM.x + 2.5, z: -4.5, ry: -1.2 }).pose('idle', t).setFace('sad', t);
    }
    K.cuts([[0, (l, k) => K.drone(V(LX + 5.5, 7, 20.5), V(LX + 5.1, 6.9, 19.9), V(LX - .5, 2.4, 4.5), V(LX - .5, 2.4, 4.7), k, 56)],
            [rel('loueur', 0, 'crash'), (l, k) => K.drone(V(LX + 4, 5.4, 15.5), V(LX + 3.6, 5.3, 15), V(LX - 1, 2.4, 4), V(LX - 1, 2.4, 4.1), k, 56)],
            [rel('retour', 1, 'crash'), (l, k) => K.drone(V(ROOM.x + 2, 7.5, 9.5), V(ROOM.x + 1.6, 7.3, 9), V(ROOM.x - 2.5, 2.6, -4.5), V(ROOM.x - 2.5, 2.6, -4.3), k, 58)]], lt, dur('crash'));
    return K.ageBadge(t, r0('crash'), 830, 620, 33)
      + (on(t, W('personne'), W('personne') + 2) ? K.stamp(t, W('personne'), 490, 530, '0 VENTE', K.C.red, -5, 56) : ''); },
  // 34 ans : entretien à l'usine, il supplie
  entretien(t, lt) { hideAll();
    put(j34e, { x: EX + 2.2, z: .6, ry: -2.55 }).pose([[0, 'walk'], [W('supplie', 1) - .1, 'present'], [W('ferai') - .1, 'cry']], t).setFace(t < W('supplie', 1) - .1 ? 'worried' : 'cry', t);
    put(pereC, { x: EX, z: -5.1, ry: Math.PI }).pose('sit', t);
    K.cuts([[0, (l, k) => K.drone(V(EX + 1, 7.2, 16), V(EX + .8, 7, 15.2), V(EX, 3.2, -3), V(EX, 3.2, -2.7), k, 58)],
            [rel('supplie', 1, 'entretien'), (l, k) => K.drone(V(EX + 5.5, 5.6, 9.5), V(EX + 5.2, 5.5, 9), V(EX + 1.2, 3.2, -1.5), V(EX + 1.2, 3.2, -1.4), k, 56)]], lt, dur('entretien'));
    return K.ageBadge(t, r0('entretien'), 830, 620, 34)
      + (on(t, W('costume'), W('costume') + 2.4) ? K.card(t, W('costume'), 490, 1400, 560, ['📄 CV : CEO DE MOI']) : ''); },
  // la chute : le chef d'équipe se retourne, c'est son père
  pere(t, lt) { hideAll();
    const turned = t >= W('père', 1) - .2;
    put(pereC, { x: EX, z: -5.1, ry: turned ? 0 : Math.PI }).pose([[0, 'sit'], [W('bienvenue') - .1, 'sitTalk'], [W('chut', 6) - .1, 'sit']], t).setFace(t < W('bienvenue') - .1 ? 'flat' : 'smug', t);
    put(j34e, { x: EX + 2.2, z: .6, ry: -2.55 }).pose(t < W('père', 1) - .2 ? 'cry' : 'scared', t).setFace(t < W('père', 1) - .2 ? 'cry' : 'shock', t);
    K.cuts([[0, (l, k) => K.drone(V(EX - 1.5, 6.5, 12), V(EX - 1.3, 6.4, 11.5), V(EX, 3, -4), V(EX, 3, -3.8), k, 56)],
            [rel('bienvenue', 0, 'pere'), (l, k) => K.drone(V(EX - 4, 6, 10), V(EX - 3.8, 5.9, 9.6), V(EX + .6, 3, -3), V(EX + .6, 3, -2.9), k, 56)],
            [rel('lundi', 0, 'pere'), (l, k) => K.push(pereC, 'close', k, { h: 'eye', yaw: .3 })],
            [rel('chut', 6, 'pere'), (l, k) => K.drone(V(EX - 3, 7, 14.5), V(EX - 3.2, 6.8, 14), V(EX + .5, 3, -2.5), V(EX + .5, 3, -2.3), k, 58)]], lt, dur('pere'));
    return on(t, W('lundi'), W('chut', 6) - .05) ? K.stamp(t, W('lundi'), 490, 530, 'LUNDI, 6 H', K.C.red, -4, 56) : ''; },
  // fin : lundi 6 h, Jordan en bleu de travail devant l'usine, sous sa vieille affiche, au milieu des moutons
  fin(t, lt) { hideAll();
    put(j34w, { x: UX - 2.4, z: 1.6, ry: -.15 }).pose('idle', t).setFace('sad', t);
    put(pere, { x: UX + 1.4, z: 1.2, ry: -.5 }).pose('laugh', t).setFace('laugh', t);
    K.drone(V(UX - 3, 7, 19), V(UX - 3.5, 8, 22), V(UX - 4, 3.4, -2.5), V(UX - 4, 3.4, -2.5), lt / dur('fin'), 58);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'golden', stage: 'interior', lambo: 'day', noel: 'interior', seminaire: 'day', crash: 'dusk', entretien: 'day', pere: 'day', fin: 'dusk' };
K.start({ scenes: SC, moods: MOODS });
