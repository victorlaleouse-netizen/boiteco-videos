// Épisode 24 : « Théo déteste la police… et appelle le 17 chaque jour » (extrême gauche)
import * as K from './toon3d.js';
const { V, THREE, F } = K;
window.EP_TITLE = ['THÉO DÉTESTE LA POLICE', '… ET APPELLE LE 17 CHAQUE JOUR'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // surcouche visible entre a et b (2,5 s max)

// ---- décors ----
K.sky('day');
const ST = K.SETS.street(0);
const FAC = K.SETS.fac(2000, { title: 'UNIVERSITÉ', banners: ['FAC OCCUPÉE', 'GRÈVE ILLIMITÉE'] });

// ===== la rue du bar « Le Grand Soir » (x = 5000) : route en z = 8, bar au nord
const CX = 5000;
K.plane(K.STATIC, 700, 700, K.mat(0x8a8f86, { map: 'concrete', r: 1 }), CX, 0, 0, { map: true, tile: 6 });
K.plane(K.STATIC, 700, 8, K.mat(0x4a4e57, { map: 'asphalt', r: .95 }), CX, .03, 8, { map: true, tile: 6 });
for (let i = -60; i < 60; i++) K.plane(K.STATIC, 2.4, .25, K.mat(0xf2f2f2, { r: .6 }), CX + i * 5, .05, 8);
K.box(K.STATIC, 700, .3, 5.6, K.mat(0xcfcac2, { map: 'concrete' }), CX, .15, 1.3, { map: true, tile: 2.6, cast: false });
K.box(K.STATIC, 700, .3, 2.6, K.mat(0xcfcac2, { map: 'concrete' }), CX, .15, 13.2, { map: true, tile: 2.6, cast: false });
// immeubles voisins (nord et sud)
{ const r = K.rng(24); const cols = [0xd9c7a8, 0xb5533f, 0xe9dcc6, 0x9aa7b5, 0xc98f5a, 0xe7d6b0];
  for (let i = -6; i <= 6; i++) { if (i === 0) continue; const h = 10 + r() * 7, c = cols[(i + 12) % cols.length];
    K.box(K.STATIC, 15.6, h, 10, K.mat(c, { map: i % 2 ? 'brick' : 'concrete' }), CX + i * 16, h / 2, -6, { map: true, tile: 3 });
    for (let f = 0; f < 3; f++) for (const dx of [-4.5, 0, 4.5]) K.box(K.STATIC, 2.2, 2, .2, K.GLASS, CX + i * 16 + dx, 3 + f * 3.4, -.95, { cast: false });
    const h2 = 10 + r() * 7; K.box(K.STATIC, 15.6, h2, 10, K.mat(cols[(i + 15) % cols.length], { map: 'concrete' }), CX + i * 16 + 6, h2 / 2, 21, { map: true, tile: 3 }); }
  for (const dx of [-24, 9, 26, -9]) F.tree(CX + dx, -.2, .9);
  F.streetLamp(CX - 12, 3.6, 0); F.streetLamp(CX + 20, 3.6, 0);
  F.car(CX - 22, 10.5, -Math.PI / 2, 0x2457c9); F.car(CX + 30, 5.5, Math.PI / 2, 0x333333); F.bin(CX + 12, 3.4, 0x2a4a8a); }
// le bar : façade rouge, grande vitrine, enseigne néon
const BX = CX, BZ = -1;
K.box(K.STATIC, 16, 9, 10, K.mat(0x8a1f1c, { map: 'brick' }), BX, 4.5, BZ - 5, { map: true, tile: 3 });
K.box(K.STATIC, 16.4, .6, 1, 0x2a2a2a, BX, 5.9, BZ + .2);
K.box(K.STATIC, 9, 4.2, .2, K.GLASS, BX - 2.3, 2.6, BZ + .05, { cast: false });
K.box(K.STATIC, 9.4, .3, .4, 0x2a2a2a, BX - 2.3, .55, BZ + .1); K.box(K.STATIC, 9.4, .3, .4, 0x2a2a2a, BX - 2.3, 4.75, BZ + .1);
K.box(K.STATIC, 2.4, 4.6, .3, 0x3a2a1a, BX + 4.8, 2.3, BZ + .05);
{ const n = F.neon(K.STATIC, 10, 1.7, ['LE GRAND SOIR'], '#ff4f6a'); n.position.set(BX, 7.3, BZ + .25); }
// l'ancienne banderole de fac de Théo, accrochée en déco dans sa vitrine
{ const b = K.panel(K.STATIC, 7.6, 1.5, ['TOUT LE MONDE DÉTESTE LA POLICE'], { bg: '#c4281c', fg: '#ffffff' }); b.position.set(BX - 2.3, 3.7, BZ + .22); }
K.lamp(BX, 9, BZ + 10, 0xffc890, 28, 26);
// terrasse
const TERR = new THREE.Group(); K.scene.add(TERR);
for (const [dx, dz] of [[-6, 2.2], [-1.5, 2.6], [8.5, 2.3]]) { F.table(BX + dx, BZ + dz, 2, 2, 2.4, 0x2a2a2a); }
{ const ch = K.panel(K.STATIC, 2.4, 2.4, ['MOJITO', 'LÉNINE', '14 €'], { bg: '#1e2a22', fg: '#ffffff', border: '#7a5a3a' }); ch.position.set(BX + 3.2, 1.6, BZ + 1.2); ch.rotation.y = -.3; }
// le tag n°1 (sur le mur) et le grand tag final (sur la vitrine)
const TAG1 = K.panel(null, 3.6, 1.6, ['ZBRAH'], { bg: 'none', fg: '#3ad0ff', font: 'Slab', weight: 400 }); K.scene.add(TAG1); TAG1.position.set(BX + 6.3, 6.2, BZ + .3); TAG1.rotation.z = .12;
const TAG2 = K.panel(null, 8.6, 2.2, ['TOUT LE MONDE DÉTESTE', 'LES BOURGEOIS'], { bg: 'none', fg: '#ff3bd0', font: 'Slab', weight: 400 }); K.scene.add(TAG2); TAG2.position.set(BX - 2.3, 1.8, BZ + .3); TAG2.rotation.z = -.05;
// douze caméras + panneau « voisins vigilants »
const CAMS = new THREE.Group(); K.scene.add(CAMS);
for (let i = 0; i < 12; i++) { const x = BX - 7.4 + (i % 6) * 2.9, y = 5.2 + Math.floor(i / 6) * 2.6; K.box(CAMS, .9, .5, .5, 0xeeeeee, x, y, BZ + .5, { round: .1 }); K.box(CAMS, .3, .3, .2, 0x111111, x, y, BZ + .8); }
{ K.box(CAMS, .15, 4, .15, 0x555555, BX - 9.6, 2, BZ + 3.6); const p = K.panel(CAMS, 2.6, 1.6, ['VOISINS', 'VIGILANTS'], { bg: '#f5cd30', fg: '#111111', border: '#111111' }); p.position.set(BX - 9.6, 3.6, BZ + 3.7); }
// trottinette
const TROT = new THREE.Group(); K.scene.add(TROT);
{ K.box(TROT, .4, .15, 1.8, 0x222222, 0, .3, 0); K.cyl(TROT, .06, .06, 2.4, 0x888888, 0, 1.5, .8, { seg: 6 }); K.box(TROT, 1, .1, .1, 0x222222, 0, 2.7, .8);
  for (const z of [-.8, .8]) K.cyl(TROT, .25, .25, .15, 0x111111, 0, .25, z, { rz: Math.PI / 2, seg: 12 }); }
TROT.position.set(BX + 10.8, .3, BZ + 2.8); TROT.rotation.y = .4;
// voiture de police
const PC = new THREE.Group(); K.scene.add(PC);
F.car(0, 0, 0, 0xf4f4f4, { parent: PC });
K.box(PC, 2.46, .3, 4.4, 0x1f3a8a, 0, 1.05, 0, { cast: false });
K.box(PC, 1.6, .25, .5, 0x2a6aff, 0, 2.6, -.3); K.box(PC, .4, .26, .52, 0xe03030, .55, 2.61, -.3);
{ const p = K.panel(PC, 1.8, .45, ['POLICE'], { bg: '#1f3a8a', fg: '#ffffff' }); p.position.set(1.25, 1.05, 0); p.rotation.y = Math.PI / 2; }
// vélo (scène des 22 ans)
const BIKE = new THREE.Group(); K.scene.add(BIKE);
{ for (const z of [-1, 1]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.7, .08, 8, 24), K.mat(0x111111)); w.position.set(0, .8, z); w.rotation.y = Math.PI / 2; BIKE.add(w); }
  K.box(BIKE, .12, .12, 2, 0xc4281c, 0, 1.4, 0, { rx: .1 }); K.box(BIKE, .12, 1, .12, 0xc4281c, 0, 1.1, -.5); K.box(BIKE, .12, 1.1, .12, 0xc4281c, 0, 1.3, .9);
  K.box(BIKE, .5, .12, .6, 0x222222, 0, 1.9, -.5); K.box(BIKE, 1, .1, .1, 0x222222, 0, 1.9, 1); }

// ---- personnages ----
const tHead = { hat: 'curly', hairColor: 0x5a3a22 };
const t19 = K.avatar({ outfit: 'hoodie', shirt: 0xc4281c, print: 'CHE', printColor: '#111111', pants: 0x2a2f3a, shoes: 0xf4f1ea, ...tHead, prop: 'megaphone', face: 'shout' });
const t22 = K.avatar({ outfit: 'tee', shirt: 0x2a2a2a, print: 'NO POLICE', printColor: '#ff4f6a', pants: 0x3a4a6a, shoes: 0xf4f1ea, ...tHead, prop: 'money', face: 'smile' });
const t30O = { outfit: 'jacket', shirt: 0x3a3f4a, pants: 0x2a2f3a, shoes: 0x3a2a1a, ...tHead, beard: 0x5a3a22, glasses: 'round' };
const t30 = K.avatar({ ...t30O, prop: 'glass', face: 'proud' });
const t34 = K.avatar({ ...t30O, prop: 'phone', face: 'angry' });
const copO = { outfit: 'jacket', shirt: 0x1f2a4a, print: 'POLICE', printColor: '#ffffff', pants: 0x1f2a4a, shoes: 0x111111, hat: 'cap', hatColor: 0x1f2a4a };
const bruno20 = K.avatar({ ...copO, hairColor: 0x2a2a2a, face: 'worried' });
const bruno34 = K.avatar({ ...copO, beard: 0x3a3a3a, face: 'smug' });
const voleur = K.avatar({ outfit: 'hoodie', shirt: 0x3a3a3a, pants: 0x2a2a2a, shoes: 0x111111, hat: 'beanie', hatColor: 0x222222, glasses: 'sun', face: 'grin' });
const tagueur = K.avatar({ outfit: 'hoodie', shirt: 0x2f6a3a, pants: 0x2a2f3a, shoes: 0xf4f1ea, hat: 'beanie', hatColor: 0xc4281c, prop: 'phone', face: 'grin' });
const chanteur = K.avatar({ outfit: 'polo', shirt: 0xf2c230, pants: 0x3a3f4a, shoes: 0xf4f1ea, hat: 'hair', hairColor: 0x8a5a32, prop: 'glass', face: 'laugh' });
const serveur1 = K.avatar({ outfit: 'tee', shirt: 0x111111, print: 'BÉNÉVOLE', printColor: '#ffffff', pants: 0x2a2a2a, shoes: 0x111111, hat: 'bun', hairColor: 0x4a3020, face: 'sad' });
const serveur2 = K.avatar({ outfit: 'tee', shirt: 0x111111, print: 'BÉNÉVOLE', printColor: '#ffffff', pants: 0x2a2a2a, shoes: 0x111111, hat: 'hair', hairColor: 0x222222, face: 'flat' });
const etudiants = K.crowd(9, FAC.x, 3.5, 3, { hats: ['beanie', 'curly', 'long', 'hair', 'bun'], props: ['sign:GRÈVE !', '', 'flag:#c4281c', '', 'sign:FAC|OCCUPÉE', ''], face: 'shout' });
const clients = K.crowd(4, BX, BZ + 3, 2.5, { hats: ['hair', 'long', 'bun', 'curly'], props: ['glass', 'glass', '', 'glass'], face: 'laugh' });
const all = [t19, t22, t30, t34, bruno20, bruno34, voleur, tagueur, chanteur, serveur1, serveur2, ...etudiants, ...clients];
const hideAll = () => { all.forEach(a => a.hide(true)); PC.visible = false; BIKE.visible = false; TAG1.visible = false; TAG2.visible = false; CAMS.visible = false; TROT.visible = false; TERR.visible = false; };
const put = (av, x, z, ry = 0) => av.hide(false).at(x, z, ry);
const shot = (x, y, z, lx, ly, lz, k, fov = 56, d = [.6, 0, -.8]) => K.drone(V(x, y, z), V(x + d[0], y + d[1], z + d[2]), V(lx, ly, lz), V(lx + d[0] * .5, ly, lz), k, fov);
const barWide = (k, fov = 58) => shot(BX + 2, 8.5, 26, BX, 3.2, 0, k, fov, [-1.2, -.3, -1]);
const nightBar = (after) => { TAG1.visible = true; CAMS.visible = after; };
const policeCar = () => { PC.visible = true; PC.position.set(BX + 7.5, 0, 6.6); PC.rotation.y = Math.PI / 2; };

const SC = {
  // ouverture : Théo, 34 ans, devant son bar et sa vieille banderole « tout le monde déteste la police »… au téléphone avec la police
  hook(t, lt) { hideAll(); nightBar(true); TAG2.visible = t >= W('aujourd\'hui') - .1; policeCar();
    put(t34, BX + 2.8, BZ + 3.4, -.2).pose(t < W('aujourd\'hui') - .1 ? [[0, 'proud']] : [[0, 'phone']], t)
      .setFace(t < W('aujourd\'hui') - .1 ? 'smug' : t < W('chut') - .1 ? 'shout' : t < W('comment') - .1 ? 'shh' : 'worried', t);
    K.cuts([[0, (l, k) => shot(BX + .5, 5.4, 21, BX + .5, 3.6, 0, k, 58, [.5, -.1, -.8])],
            [W('chut') - .1, (l, k) => shot(BX + 2.4, 4.2, 15.5, BX + 2.8, 3.2, BZ + 3.4, k, 54, [-.4, 0, -.6])],
            [W('comment') - .1, (l, k) => barWide(k)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 34); },
  // 19 ans : fac occupée, sweat du Che, mégaphone payé par papa ; il hurle sur Bruno, 20 ans, premier jour
  fac(t, lt) { hideAll();
    const X = FAC.x;
    etudiants.forEach((a, i) => a.hide(false).pose(i % 2 ? 'cheer' : 'armsUp', t + i * .3));
    put(t19, X - 3, 8, .5).pose([[0, 'shout'], [W('théo', 1) - .1, 'point'], [W('tout', 1) - .1, 'shout']], t).setFace('shout', t);
    put(bruno20, X + 5, 6, -1.2).pose([[0, 'idle'], [W('tout', 1), 'scared']], t).setFace(t < W('tout', 1) ? 'worried' : 'shock', t);
    K.cuts([[0, (l, k) => shot(X, 10, 32, X, 4, 2, k, 58, [-.6, -.2, -1])],
            [rel('théo', 1, 'fac'), (l, k) => shot(X - 1.5, 4.6, 20, X - 1, 3, 7.5, k, 56, [-.6, 0, -.6])],
            [rel("s'appelle", 0, 'fac'), (l, k) => shot(X + 3.5, 4.2, 17, X + 5, 2.9, 6, k, 54, [.5, 0, -.6])]], lt, dur('fac'));
    return K.ageBadge(t, r0('fac'), 830, 620, 19)
      + (on(t, W('mégaphone'), W('mégaphone') + 2.3) ? K.card(t, W('mégaphone'), 490, 1400, 520, ['📢 PAYÉ PAR PAPA']) : '')
      + (on(t, W('bruno'), W('bruno') + 2.4) ? K.card(t, W('bruno'), 490, 1400, 540, ['👮 BRUNO, 1ER JOUR']) : ''); },
  // 22 ans : on lui vole son vélo ; pas de flics : il le rachète 300 € au voleur
  velo(t, lt) { hideAll();
    const X = ST.front.x, Z = ST.front.z; const give = K.ss(K.seg(t, W('rachète') - .1, W('rachète') + 1.2));
    put(t22, X - 2.2, Z, .5).pose([[0, 'shrug'], [W('jamais') - .2, 'cross'], [W('rachète') - .1, 'present']], t).setFace(t < W('jamais') - .2 ? 'worried' : t < W('rachète') - .1 ? 'smug' : 'smile', t);
    put(voleur, X + 2.4, Z, -.5).pose([[0, 'idle'], [W('rachète'), 'laugh']], t).setFace('grin', t);
    BIKE.visible = true; BIKE.position.set(X + 3.6 - 3.2 * give, 0, Z + 1.2); BIKE.rotation.y = Math.PI / 2;
    K.cuts([[0, (l, k) => shot(X + 11, 7, 18, X, 2.6, 2, k, 58, [-.8, -.2, -.6])],
            [rel('rachète', 0, 'velo'), (l, k) => shot(X + 8.5, 5.4, 17.5, X, 2.8, Z, k, 58, [-.6, 0, -.6])]], lt, dur('velo'));
    return K.ageBadge(t, r0('velo'), 830, 620, 22)
      + (on(t, W('rachète'), W('rachète') + 2.4) ? K.card(t, W('rachète'), 490, 1400, 480, ['🚲 RACHETÉ 300 €']) : ''); },
  // 30 ans : il ouvre « Le Grand Soir » : mojito Lénine à 14 €, serveurs payés en expérience militante
  bar(t, lt) { hideAll(); TERR.visible = true; TROT.visible = true;
    clients.forEach((a, i) => a.hide(false).at(BX - 6 + (i % 2) * 4.5 + (i > 1 ? 1 : 0), BZ + 3.8 + (i > 1 ? .6 : 0), .2).pose(i % 2 ? 'drink' : 'laugh', t + i * .4));
    put(t30, BX + 1.8, BZ + 3.4, -.2).pose([[0, 'present'], [W('mojito') - .1, 'proud']], t).setFace('proud', t);
    put(serveur1, BX - 4, BZ + 5.6, .3).pose('idle', t).setFace(t < W('serveurs') - .1 ? 'flat' : 'sad', t);
    put(serveur2, BX + 5.8, BZ + 4.8, -.4).pose('idle', t).setFace(t < W('serveurs') - .1 ? 'flat' : 'cry', t);
    K.cuts([[0, (l, k) => barWide(k, 56)],
            [rel('mojito', 0, 'bar'), (l, k) => K.push(t30, 'full', k, { h: 'eye', yaw: -.25 })],
            [rel('serveurs', 0, 'bar'), (l, k) => K.push(serveur1, 'full', k, { h: 'eye', yaw: .3 })]], lt, dur('bar'));
    return K.ageBadge(t, r0('bar'), 830, 620, 30)
      + (on(t, W('mojito'), W('mojito') + 2.3) ? K.card(t, W('mojito'), 490, 1400, 560, ['🍹 MOJITO LÉNINE 14 €']) : '')
      + (on(t, W('expérience'), W('expérience') + 2.2) ? K.stamp(t, W('expérience'), 490, 530, 'SALAIRE : 0 €', K.C.red, -5, 56) : ''); },
  // le tag, la trottinette, le client qui chante : 17, 17, 17 ; douze caméras, voisins vigilants
  dixsept(t, lt) { hideAll(); TERR.visible = true;
    TAG1.visible = true; TROT.visible = t < W('volée') - .1; CAMS.visible = t >= W('installe') - .1;
    const ph = [[0, 'angry'], [W('dix-sept', 1) - .3, 'phone'], [W('une') - .1, 'angry'], [W('dix-sept', 2) - .3, 'phone'], [W('client') - .3, 'angry'], [W('dix-sept', 3) - .3, 'phone'], [W('installe') - .1, 'proud'], [W('chut', 3) - .1, 'idle']];
    put(t34, BX + 1, BZ + 3.6, 0).pose(ph, t).setFace(t < W('installe') - .1 ? 'angry' : t < W('chut', 3) - .1 ? 'smug' : 'shh', t);
    if (on(t, W('client') - .2, W('installe'))) put(chanteur, BX - 5.5, BZ + 4.2, .3).pose('dance', t).setFace('laugh', t);
    K.cuts([[0, (l, k) => shot(BX + 3, 7, 22, BX + 3, 4, 0, k, 56, [-.6, -.1, -.6])],
            [rel('trottinette', 0, 'dixsept'), (l, k) => K.push(t34, 'full', k, { h: 'eye', yaw: -.45 })],
            [rel('client', 0, 'dixsept'), (l, k) => shot(BX - 1, 4.8, 15, BX - 2, 2.6, 2, k, 58, [.6, 0, -.6])],
            [rel('installe', 0, 'dixsept'), (l, k) => shot(BX, 6.5, 19, BX - 1, 4.4, 0, k, 58, [-.5, -.2, -.6])],
            [rel('chut', 3, 'dixsept'), (l, k) => K.push(t34, 'medium', k, { h: 'eye', yaw: .2 })]], lt, dur('dixsept'));
    return K.ageBadge(t, r0('dixsept'), 830, 620, 33)
      + (on(t, W('dix-sept', 2), W('dix-sept', 2) + 2) ? K.stamp(t, W('dix-sept', 2), 490, 530, '📞 17 ! 17 ! 17 !', K.C.red, -5, 52) : '')
      + (on(t, W('douze'), W('douze') + 2.3) ? K.card(t, W('douze'), 490, 1400, 500, ['📹 12 CAMÉRAS']) : ''); },
  // 34 ans : un étudiant tague « tout le monde déteste les bourgeois » ; Théo hurle au téléphone
  tag(t, lt) { hideAll(); nightBar(true);
    const k2 = K.ss(K.seg(t, W('tague') - .1, W('bourgeois') + .3));
    TAG2.visible = k2 > .02; TAG2.scale.set(Math.max(.02, k2), 1, 1);
    put(tagueur, BX - 2.3 + 3 * (1 - k2), BZ + 3, Math.PI - .15).pose(k2 < 1 ? 'point' : 'laugh', t).setFace('grin', t);
    put(t34, BX + 4.8, BZ + 2.6, -.5).pose([[0, 'idle'], [W('téléphone') - .3, 'phone'], [W('bordel') - .2, 'shout']], t).setFace(t < W('hurle', 2) - .1 ? 'shock' : 'shout', t);
    K.cuts([[0, (l, k) => shot(BX, 6.5, 21, BX - 1, 3, 0, k, 58, [-.6, -.2, -.6])],
            [rel('théo', 3, 'tag'), (l, k) => K.push(t34, 'full', k, { h: 'eye', yaw: -.35 })],
            [rel('flics', 1, 'tag'), (l, k) => K.push(t34, 'medium', k, { h: 'eye', yaw: -.2 })]], lt, dur('tag'));
    return K.ageBadge(t, r0('tag'), 830, 620, 34)
      + (on(t, W('ils'), W('ils') + 2.4) ? K.stamp(t, W('ils'), 490, 530, 'OÙ SONT LES FLICS ?!', K.C.red, -4, 50) : ''); },
  // la chute : le policier qui arrive, c'est Bruno : « Tout le monde déteste la police, hein ? »
  chute(t, lt) { hideAll(); nightBar(true); TAG2.visible = true; TAG2.scale.set(1, 1, 1); policeCar();
    put(bruno34, BX + 6, BZ + 4.6, -.6).pose([[0, 'walk'], [W('sourit') - .2, 'cross']], t).setFace('smug', t);
    put(t34, BX + 1.6, BZ + 3.6, .5).pose([[0, 'phone'], [W('bruno', 1) - .2, 'scared'], [W('chut', 6) - .1, 'idle']], t)
      .setFace(t < W('bruno', 1) - .2 ? 'angry' : t < W('chut', 6) - .1 ? 'shock' : 'shh', t);
    K.cuts([[0, (l, k) => shot(BX + 3, 6, 20, BX + 4, 3, 2, k, 58, [-.5, -.1, -.7])],
            [rel('sourit', 0, 'chute'), (l, k) => K.push(bruno34, 'full', k, { h: 'eye', yaw: -.45 })],
            [rel('chut', 6, 'chute'), (l, k) => shot(BX + 2.4, 4.4, 14, BX + 1.6, 3.4, BZ + 3.6, k, 52, [.3, 0, -.6])]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 830, 620, 34); },
  // fin : retour à l'image d'ouverture, la banderole, Bruno qui prend la plainte
  fin(t, lt) { hideAll(); nightBar(true); TAG2.visible = true; policeCar();
    put(t34, BX + 2.8, BZ + 3.4, -.2).pose('phone', t).setFace('sad', t);
    put(bruno34, BX + 6.6, BZ + 4.4, -.5).pose('cross', t).setFace('laugh', t);
    shot(BX + .5, 5.4, 21, BX + .5, 3.6, 0, lt / dur('fin'), 58, [1, 1.6, 4]);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'dusk', fac: 'day', velo: 'day', bar: 'golden', dixsept: 'night', tag: 'night', chute: 'night', fin: 'night' };
K.start({ scenes: SC, moods: MOODS });
