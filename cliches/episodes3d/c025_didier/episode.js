// Épisode 25 : « Didier veut tous les jeunes à l'armée… et pleure quand on l'appelle » (extrême droite)
import * as K from './toon3d.js';
const { V, THREE, F } = K;
window.EP_TITLE = ['DIDIER : « TOUS À L\'ARMÉE ! »', '… IL PLEURE QUAND ON L\'APPELLE'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // surcouche visible entre a et b (2,5 s max)

// ---- décors ----
K.sky('day');
const ST = K.SETS.street(0, { party: 15 });
const HOME = K.SETS.home(1000, { tvText: ['LOI VOTÉE !', 'SERVICE 18-55 ANS'] });
const BED = K.SETS.bedroom(1100, { wall: 0x2a3a6a });
const OFF = K.SETS.office(1200, { banner: ['VISITE MÉDICALE'], board: ['APTE', 'APTE', 'TRÈS APTE'] });
const FAC = K.SETS.fac(2000, { title: 'PRÉFECTURE', banners: ['SERVICE OBLIGATOIRE', 'LES JEUNES AU PAS !'] });

const tricolor = (parent, w, h, x, y, z, ry = 0) => { const G = new THREE.Group(); (parent || K.STATIC).add(G);
  [['#1f3a8a', -1], ['#f4f4f4', 0], ['#d42a2a', 1]].forEach(([c, i]) => { const p = K.panel(G, w / 3, h, [''], { bg: c }); p.position.set(i * w / 3, 0, 0); });
  G.position.set(x, y, z); G.rotation.y = ry; return G; };

// ===== chambre de Didier à 30 ans : drapeau au mur, gros commentaire en majuscules
tricolor(K.STATIC, 5.4, 3.2, BED.x - 5, 6.4, -10.6);
const COMMENT = K.panel(null, 6.4, 2.6, ['LES JEUNES,', 'AU GARDE-À-VOUS !!!'], { bg: '#ffffff', fg: '#1f3a8a', border: '#1f3a8a' }); K.scene.add(COMMENT); COMMENT.position.set(BED.x + 5, 7.3, -10.5);
{ const p = K.panel(K.STATIC, 2.4, 1.4, ['AIRSOFT', 'DIMANCHE'], { bg: '#4a5a32', fg: '#f5cd30' }); p.position.set(BED.x - 11.7, 5.2, -4); p.rotation.y = Math.PI / 2; }

// ===== salon (18 ans) : la convocation et la ventoline vide sur la table basse
const CONV = K.panel(null, 2.6, 1.6, ['CONVOCATION', 'SERVICE NATIONAL'], { bg: '#f4f1ea', fg: '#1f3a8a', border: '#1f3a8a' }); K.scene.add(CONV);
CONV.position.set(HOME.x - 7, 2.3, -3.2); CONV.rotation.x = -.5;

// ===== caserne (x = 5000) : cour, bâtiment, mât et drapeau ; dortoir ouvert à x = 5060
const CX = 5000;
K.plane(K.STATIC, 700, 700, K.mat(0x7f9a5a, { map: 'grass', r: 1 }), CX, 0, 0, { map: true, tile: 5 });
K.plane(K.STATIC, 140, 40, K.mat(0xb8b2a6, { map: 'concrete', r: 1 }), CX + 30, .02, 0, { map: true, tile: 4 });
K.box(K.STATIC, 54, 9, 10, K.mat(0xd8cdb0, { map: 'brick' }), CX, 4.5, -16, { map: true, tile: 3 });
K.box(K.STATIC, 56, .8, 11, 0x6a4a3a, CX, 9.3, -16);
for (let i = -6; i <= 6; i++) for (let f = 0; f < 2; f++) if (!(i === 0 && f === 0)) K.box(K.STATIC, 2.2, 2, .2, K.GLASS, CX + i * 4, 2.6 + f * 3.6, -10.95, { cast: false });
K.box(K.STATIC, 3.6, 4.6, .3, 0x3a4a2a, CX, 2.3, -10.9);
{ const p = K.panel(K.STATIC, 10, 1.4, ['CASERNE'], { bg: '#d8cdb0', fg: '#2a2a2a', font: 'Slab', weight: 400 }); p.position.set(CX, 8.1, -10.85); }
{ const p = K.panel(K.STATIC, 8.6, 1.8, ['TOUS À L\'ARMÉE !'], { bg: '#1f3a8a', fg: '#ffffff' }); p.position.set(CX - 12, 5.4, -10.8); }
{ const p = K.panel(K.STATIC, 8.6, 1.8, ['RECRUES 18-55 ANS'], { bg: '#f4f4f4', fg: '#d42a2a', border: '#d42a2a' }); p.position.set(CX + 12, 5.4, -10.8); }
K.cyl(K.STATIC, .15, .18, 13, 0xdddddd, CX + 22, 6.5, -6, { seg: 8 }); tricolor(K.STATIC, 3.6, 2.2, CX + 23.9, 11.6, -6);
for (const dx of [-34, 34]) F.tree(CX + dx, -4, 1.3);
for (let i = 0; i < 3; i++) K.box(K.STATIC, 3, 1.4, 5, 0x4a5a32, CX - 28 + i * 3.6, .7, 6, { round: .1 });
F.hills(CX, 0, { r: 170, seed: 5 });
// dortoir ouvert (façade sans mur), lits de camp en rang
const DX = CX + 60;
K.box(K.STATIC, 34, 8, .5, K.mat(0x8a9070, { map: 'concrete' }), DX, 4, -7, { map: true, tile: 3 });
for (const s of [-1, 1]) K.box(K.STATIC, .5, 8, 12, K.mat(0x8a9070, { map: 'concrete' }), DX + s * 17, 4, -1, { map: true, tile: 3 });
K.box(K.STATIC, 35, .5, 13, 0x5a5f4a, DX, 8.2, -1);
for (let i = -3; i <= 3; i++) { const x = DX + i * 4.4; K.box(K.STATIC, 2.4, .3, 4.6, 0x4a5a32, x, 1.5, -3.5); K.box(K.STATIC, 2.2, .25, 3, 0x6a7a4a, x, 1.75, -3); K.box(K.STATIC, 1.6, .35, .9, 0xe8e2d6, x, 1.8, -5.2, { round: .12 });
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) K.box(K.STATIC, .12, 1.4, .12, 0x333333, x + a * 1.05, .7, -3.5 + b * 2.1); }
{ const p = K.panel(K.STATIC, 7, 1.4, ['RÉVEIL 5 H 00'], { bg: '#2a2a2a', fg: '#f5cd30' }); p.position.set(DX, 6.3, -6.7); }
K.cyl(K.STATIC, .5, .9, .6, K.BULB, DX, 7.7, -2, { seg: 12, cast: false }); K.lamp(DX, 7, -1, 0xfff0d0, 50, 22); K.lamp(DX - 8, 6, 4, 0xbfd0ff, 20, 18);

// ---- personnages ----
const d18O = { outfit: 'tee', shirt: 0x2457c9, print: 'FRANCE', printColor: '#ffffff', pants: 0x3a4a6a, shoes: 0xf4f1ea, hat: 'hair', hairColor: 0x6a4a2a };
const d18 = K.avatar({ ...d18O, face: 'smug' });
const d18p = K.avatar({ ...d18O, hat: 'party', hatColor: 0xff6fa8, prop: 'glass', face: 'laugh' });
const d30 = K.avatar({ outfit: 'jacket', shirt: 0x5a6a3a, print: 'PATRIOTE', printColor: '#f5cd30', pants: 0x4a5a32, shoes: 0x2a2a2a, hat: 'cap', hatColor: 0x4a5a32, face: 'shout' });
const d40 = K.avatar({ outfit: 'polo', shirt: 0x1f3a8a, pants: 0xc8b48a, shoes: 0x3a2a1a, hat: 'hair', hairColor: 0x6a5a4a, beard: 0x6a5a4a, face: 'angry' });
const d50O = { outfit: 'jacket', shirt: 0x1f3a8a, vest: 0xf4f4f4, pants: 0xb02a2a, shoes: 0x2a2a2a, hat: 'bald', beard: 0x8a8a8a };
const d50 = K.avatar({ ...d50O, prop: 'megaphone', face: 'shout' });
const d50h = K.avatar({ ...d50O, prop: 'glass', face: 'happy' });
const d52v = K.avatar({ outfit: 'tee', shirt: 0xf4f4f4, pants: 0x4a5a32, shoes: 0x2a2a2a, hat: 'bald', beard: 0x8a8a8a, face: 'worried' });
const d52uO = { outfit: 'jacket', shirt: 0x5a6a3a, pants: 0x4a5a32, shoes: 0x2a2a2a, hat: 'helmet', hatColor: 0x4a5a32, beard: 0x8a8a8a };
const d52 = K.avatar({ ...d52uO, face: 'cry' });
const d52b = K.avatar({ ...d52uO, hat: 'bald', face: 'cry' });
const enzoK = K.avatar({ outfit: 'hoodie', shirt: 0x6b3fa0, pants: 0x2a2f3a, shoes: 0xf4f1ea, hat: 'headphones', hairColor: 0x3a2a1a, prop: 'phone', scale: .78, face: 'flat' });
const enzoS = K.avatar({ outfit: 'jacket', shirt: 0x4a5a32, print: 'SERGENT', printColor: '#f5cd30', pants: 0x4a5a32, shoes: 0x111111, hat: 'cap', hatColor: 0x3a4a2a, face: 'smug' });
const doc = K.avatar({ outfit: 'jacket', shirt: 0xf4f4f4, print: 'MÉDECIN', printColor: '#2457c9', pants: 0x3a3f4a, shoes: 0x2a2a2a, hat: 'hair', hairColor: 0x8a8a8a, glasses: 'round', prop: 'laptop', face: 'smug' });
const voisins = K.crowd(5, ST.party.x, 1.5, 2.6, { hats: ['hair', 'long', 'bun', 'cap', 'curly'], props: ['glass', '', 'glass', '', 'glass'], face: 'laugh' });
const manifs = K.crowd(9, FAC.x, 3.5, 3, { hats: ['cap', 'bald', 'hair', 'beanie', 'cap'], props: ['flag:#1f3a8a', 'sign:AU PAS !', 'flag:#d42a2a', '', 'flag:#f4f4f4', 'sign:SERVICE|OBLIGATOIRE'], face: 'shout' });
const recrues = K.crowd(6, CX, 2.5, 2.6, { hats: ['helmet', 'helmet', 'helmet', 'helmet'], face: 'sad' });
const dormeurs = [0, 1, 2].map(i => K.avatar({ ...d52uO, hat: i % 2 ? 'bald' : 'hair', hairColor: 0x9a9a9a, beard: i === 1 ? 0x9a9a9a : undefined, face: 'sleepy' }));
const all = [d18, d18p, d30, d40, d50, d50h, d52v, d52, d52b, enzoK, enzoS, doc, ...voisins, ...manifs, ...recrues, ...dormeurs];
const hideAll = () => { all.forEach(a => a.hide(true)); COMMENT.visible = false; CONV.visible = false; };
const put = (av, x, z, ry = 0) => av.hide(false).at(x, z, ry);
const shot = (x, y, z, lx, ly, lz, k, fov = 56, d = [.6, 0, -.8]) => K.drone(V(x, y, z), V(x + d[0], y + d[1], z + d[2]), V(lx, ly, lz), V(lx + d[0] * .5, ly, lz), k, fov);
const casWide = (k, fov = 56) => shot(CX + 1.5, 6.2, 20, CX, 3.6, 0, k, fov, [-.8, -.2, -1]);
const dorm = (k, fov = 56) => shot(DX - 2.5, 5.4, 13, DX - 4.4, 2.6, -3, k, fov, [-.8, -.2, -1]);

const SC = {
  // ouverture : Didier, 52 ans, en treillis et casque dans la cour de la caserne… sous sa propre banderole « tous à l'armée »
  hook(t, lt) { hideAll();
    recrues.forEach((a, i) => a.hide(false).at(CX - 8 + (i % 3) * 2.8 + (i > 2 ? 10 : 0), -3 - (i % 2) * 1.4, 0).pose('idle', t + i * .3));
    put(d52, CX - .5, 4.5, .1).pose(t < W('aujourd\'hui') - .1 ? [[0, 'proud']] : [[0, 'cry']], t)
      .setFace(t < W('aujourd\'hui') - .1 ? 'smug' : t < W('chut') - .1 ? 'cry' : t < W('comment') - .1 ? 'shh' : 'cry', t);
    K.cuts([[0, (l, k) => casWide(k)],
            [W('chut') - .1, (l, k) => K.push(d52, 'medium', k, { h: 'eye', yaw: .15 })],
            [W('comment') - .1, (l, k) => shot(CX - 7, 6.2, 19, CX - 2, 3.8, -1, k, 58, [.8, -.2, -.8])]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 52); },
  // 18 ans : la convocation, asthmatique le matin même, ventoline vide, réformé
  conv(t, lt) { hideAll(); CONV.visible = true;
    const sp = HOME.sofa[1];
    put(d18, sp.x, sp.z, 0).pose([[0, 'sit'], [W('devient') - .1, 'sitTalk'], [W('réformé') - .1, 'sit']], t)
      .setFace(t < W('devient') - .1 ? 'shock' : t < W('réformé') - .1 ? 'worried' : 'grin', t);
    K.cuts([[0, (l, k) => K.push(d18, 'full', k, { h: 'high', yaw: .25, fov: 56 })],
            [rel('ventoline', 0, 'conv'), (l, k) => K.orbit(d18, 'full', -.2, .05, k, { h: 'eye' })],
            [rel('réformé', 0, 'conv'), (l, k) => K.push(d18, 'full', k, { h: 'eye', yaw: -.2 })]], lt, dur('conv'));
    return K.ageBadge(t, r0('conv'), 830, 620, 18)
      + (on(t, W('ventoline'), W('ventoline') + 1.6) ? K.card(t, W('ventoline'), 490, 1400, 500, ['💨 VENTOLINE VIDE']) : '')
      + (on(t, W('réformé'), W('réformé') + 2.2) ? K.stamp(t, W('réformé'), 490, 530, 'RÉFORMÉ !', K.C.red, -5, 56) : ''); },
  // 18 ans, le soir : il fête ça au barbecue des voisins
  bbq(t, lt) { hideAll();
    const P = ST.party;
    voisins.forEach((a, i) => a.hide(false).at(P.x - 5 + i * 2.4, P.z + 2.2 + (i % 2) * .8, 0).pose(i % 2 ? 'cheer' : 'dance', t + i * .3));
    put(d18p, P.x, P.z + 4.4, 0).pose('dance', t).setFace('laugh', t);
    shot(P.x + 4, 6.5, P.z + 20, P.x, 2.8, P.z + 2, lt / dur('bbq'), 58, [-.8, -.2, -1]);
    return K.ageBadge(t, r0('conv'), 830, 620, 18); },
  // 30 ans : drapeau, treillis à 15 €, airsoft le dimanche ; commentaires en majuscules
  trente(t, lt) { hideAll(); COMMENT.visible = t >= W('majuscules') - .2;
    const dk = BED.desk;
    put(d30, dk.x, dk.z, Math.PI).pose([[0, 'proud'], [W('treillis') - .1, 'flex'], [W('majuscules') - .2, 'point'], [W('l\'armée', 2) - .1, 'shout']], t)
      .setFace(t < W('majuscules') - .2 ? 'proud' : 'shout', t);
    if (t < W('majuscules') - .2) d30.at(BED.x - 2, -2, 0); else d30.at(BED.x + 5, -6, .15);
    K.cuts([[0, (l, k) => K.push(d30, 'full', k, { h: 'high', yaw: .3, fov: 58 })],
            [rel('treillis', 0, 'trente'), (l, k) => K.orbit(d30, 'full', -.3, -.1, k, { h: 'eye' })],
            [rel('majuscules', 0, 'trente'), (l, k) => shot(BED.x + 6, 5.2, 8, BED.x + 5, 5, -8, k, 58, [-.6, 0, -.4])],
            [rel('l\'armée', 2, 'trente'), (l, k) => K.push(d30, 'medium', k, { h: 'eye', yaw: .5 })]], lt, dur('trente'));
    return K.ageBadge(t, r0('trente'), 830, 620, 30)
      + (on(t, W('treillis'), W('treillis') + 2.2) ? K.card(t, W('treillis'), 490, 1400, 480, ['🪖 TREILLIS 15 €']) : ''); },
  // 40 ans : il traite Enzo, le petit voisin gamer, de feignasse
  enzo(t, lt) { hideAll();
    const X = ST.front.x, Z = ST.front.z;
    put(d40, X - 2.4, Z, .6).pose([[0, 'idle'], [W('traite') - .1, 'point'], [W('deux') - .1, 'shout']], t).setFace('angry', t);
    put(enzoK, X + 2.2, Z + .3, -.6).pose([[0, 'phone'], [W('feignasse') + .2, 'shrug'], [W('bien') + .2, 'phone']], t).setFace(t < W('feignasse') ? 'flat' : 'sad', t);
    K.cuts([[0, (l, k) => shot(X + 6, 7, 20, X, 2.6, Z, k, 58, [-.8, -.2, -.6])],
            [rel('feignasse', 0, 'enzo'), (l, k) => K.push(enzoK, 'full', k, { h: 'eye', yaw: -.3 })],
            [rel('deux', 0, 'enzo'), (l, k) => K.push(d40, 'medium', k, { h: 'eye', yaw: .35 })]], lt, dur('enzo'));
    return K.ageBadge(t, r0('enzo'), 830, 620, 40)
      + (on(t, W('feignasse'), W('feignasse') + 2) ? K.stamp(t, W('feignasse'), 490, 530, 'FEIGNASSE !', K.C.red, -5, 56) : ''); },
  // 50 ans : manif pour le service obligatoire, gilet tricolore, mégaphone
  manif(t, lt) { hideAll();
    const X = FAC.x;
    manifs.forEach((a, i) => a.hide(false).pose(i % 2 ? 'cheer' : 'armsUp', t + i * .3));
    put(d50, X - 1, 8, .2).pose([[0, 'cheer'], [W('mégaphone') - .1, 'shout']], t).setFace('shout', t);
    K.cuts([[0, (l, k) => shot(X, 10, 32, X, 4, 2, k, 58, [-.6, -.2, -1])],
            [rel('gilet', 0, 'manif'), (l, k) => K.push(d50, 'full', k, { h: 'eye', yaw: .3 })]], lt, dur('manif'));
    return K.ageBadge(t, r0('manif'), 830, 620, 50); },
  // la loi passe : service pour tous, de 18 à 55 ans
  loi(t, lt) { hideAll();
    const sp = HOME.sofa[1];
    put(d50h, sp.x, sp.z, 0).pose([[0, 'sit'], [W('passe') - .2, 'sitTalk'], [W('dix-huit', 1) - .1, 'sit']], t)
      .setFace(t < W('dix-huit', 1) - .1 ? 'happy' : t < W('chut', 3) - .1 ? 'shock' : 'shh', t);
    K.cuts([[0, (l, k) => shot(HOME.x + 1, 7, 8, HOME.x - 10, 3, -5, k, 58, [-.6, -.2, -.4])],
            [rel('dix-huit', 1, 'loi'), (l, k) => K.push(d50h, 'full', k, { h: 'eye', yaw: .3 })],
            [rel('chut', 3, 'loi'), (l, k) => K.push(d50h, 'medium', k, { h: 'eye', yaw: .1 })]], lt, dur('loi'));
    return K.ageBadge(t, r0('loi'), 830, 620, 50)
      + (on(t, W('dix-huit', 1), W('dix-huit', 1) + 2.3) ? K.card(t, W('dix-huit', 1), 490, 1400, 440, ['📜 18 À 55 ANS']) : ''); },
  // 52 ans, visite médicale : il ressort l'asthme ; le médecin sort ses vidéos d'airsoft ; apte
  visite(t, lt) { hideAll();
    const F0 = OFF.front;
    put(d52v, F0.x - 2.6, F0.z, .5).pose([[0, 'idle'], [W('ressort') - .1, 'facepalm'], [W('vidéos') - .1, 'scared'], [W('apte') - .1, 'cry']], t)
      .setFace(t < W('vidéos') - .1 ? 'worried' : t < W('apte') - .1 ? 'shock' : 'cry', t);
    put(doc, F0.x + 2.6, F0.z, -.5).pose([[0, 'cross'], [W('sort') - .1, 'present'], [W('apte') - .1, 'point']], t).setFace('smug', t);
    K.cuts([[0, (l, k) => K.push(d52v, 'wide', k, { h: 'high', yaw: -.35, fov: 58 })],
            [rel('médecin', 0, 'visite'), (l, k) => K.push(doc, 'full', k, { h: 'eye', yaw: -.35 })],
            [rel('apte', 0, 'visite'), (l, k) => K.push(d52v, 'full', k, { h: 'eye', yaw: .3 })]], lt, dur('visite'));
    return K.ageBadge(t, r0('visite'), 830, 620, 52)
      + (on(t, W('vidéos'), W('vidéos') + 2.2) ? K.card(t, W('vidéos'), 490, 1400, 480, ['🎯 3 H DE SPRINT']) : '')
      + (on(t, W('apte'), W('apte') + 1.6) ? K.stamp(t, W('apte'), 490, 530, 'APTE !', K.C.green, -6, 56) : ''); },
  // la chute : 5 h du matin, Didier pleure sur son lit de camp ; le sergent qui sonne le réveil, c'est Enzo
  chute(t, lt) { hideAll();
    dormeurs.forEach((a, i) => { a.sitY = -.1; a.hide(false).at(DX + [-13.2, -8.8, 8.8][i], -3.5, 0).pose(t < W('sergent') ? 'sit' : 'scared', t + i * .2).setFace(t < W('sergent') ? 'sleepy' : 'shock', t); });
    put(d52b, DX - 4.4, -3.2, 0).pose([[0, 'sit'], [W('sergent') - .1, 'scared'], [W('chut', 6) - .1, 'idle']], t)
      .setFace(t < W('sergent') - .1 ? 'cry' : t < W('chut', 6) - .1 ? 'shock' : 'shh', t);
    if (t < W('sergent') - .1) d52b.at(DX - 4.4, -3.5, 0);
    const walk = K.ss(K.seg(t, W('sergent') - .2, W('enzo', 1)));
    put(enzoS, DX + 9 - 9 * walk, 1.5, -1.2 + .5 * walk).pose([[0, 'walk'], [W('enzo', 1), 'shout'], [W('l\'armée', 3) - .1, 'cross']], t).setFace('smug', t);
    if (t < W('sergent') - .2) enzoS.hide(true);
    K.cuts([[0, (l, k) => dorm(k)],
            [rel('sergent', 0, 'chute'), (l, k) => shot(DX - 1, 5, 16, DX - 2.6, 2.8, -1, k, 58, [-.6, 0, -.6])],
            [rel('l\'armée', 3, 'chute'), (l, k) => K.push(enzoS, 'full', k, { h: 'eye', yaw: -.75 })],
            [rel('chut', 6, 'chute'), (l, k) => K.push(d52b, 'full', k, { h: 'eye', yaw: .2 })]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 830, 620, 52)
      + (on(t, W('cinq'), W('cinq') + 2) ? K.card(t, W('cinq'), 490, 1400, 460, ['⏰ RÉVEIL 5 H 00']) : ''); },
  // fin : retour à l'image d'ouverture, la cour et la banderole « tous à l'armée »
  fin(t, lt) { hideAll();
    recrues.forEach((a, i) => a.hide(false).at(CX - 8 + (i % 3) * 2.8 + (i > 2 ? 10 : 0), -3 - (i % 2) * 1.4, 0).pose('idle', t + i * .3));
    put(d52, CX - .5, 4.5, .1).pose('cry', t).setFace('cry', t);
    put(enzoS, CX + 3.5, 5, -.5).pose('shout', t).setFace('smug', t);
    casWide(lt / dur('fin'));
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'dusk', conv: 'interior', bbq: 'dusk', trente: 'interior', enzo: 'day', manif: 'golden', loi: 'interior', visite: 'interior', chute: 'night', fin: 'dusk' };
K.start({ scenes: SC, moods: MOODS });
