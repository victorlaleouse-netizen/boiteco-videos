// Épisode 21 : « Cédric veut tout ubériser… et finit livreur à 3 € » (centre / libéral)
import * as K from './toon3d.js';
const { V, THREE } = K;
window.EP_TITLE = ['CÉDRIC VEUT TOUT UBÉRISER', '… ET FINIT LIVREUR À 3 €'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // overlay visible between a and b (2,5 s max)

// ---- décors du kit ----
K.sky('night');
const ST = K.SETS.street(0);
const HOME = K.SETS.home(1000);
const OFF = K.SETS.office(1200, { banner: ['CÉDRIC CONSULTING'], board: ['SOYEZ FLEXIBLES', 'CDI = DINOSAURE', 'MODERNITÉ ↗'] });
const BIG = K.SETS.office(1300, { banner: ['GROSSE BOÎTE SA'], board: ['SALARIÉS → INDÉPENDANTS', 'COÛTS ↘', 'PRIME CÉDRIC : 50 K€'] });

// sapin de Noël dans la salle à manger
K.cyl(K.STATIC, .3, .3, 1, 0x6a4a2a, HOME.x + 12.5, .5, -9.5, { seg: 8 });
K.cyl(K.STATIC, .05, 2.2, 5.2, 0x2f7a3a, HOME.x + 12.5, 3.6, -9.5, { seg: 10 });
for (let k = 0; k < 9; k++) K.ball(K.STATIC, .25, [0xc4281c, 0xffd84a, 0x2457c9][k % 3], HOME.x + 12.5 + Math.cos(k * 2.1) * (1.9 - k * .17), 1.8 + k * .45, -9.5 + Math.sin(k * 2.1) * (1.9 - k * .17));

// ---- accessoires : vélo, cube de livreur, plateau de sushis ----
const TEAL = 0x19b5a5;
function addCube(av) { // sac cube sur le dos, logo de l'appli
  K.box(av.torso, 1.9, 1.9, 1.5, K.mat(TEAL, { r: .6 }), 0, 1.25, -1.3, { round: .1 });
  const l = K.panel(av.torso, 1.6, .7, ['LIVRTOUT'], { bg: '#19b5a5', fg: '#ffffff' }); l.position.set(0, 1.4, -2.07); l.rotation.y = Math.PI;
  const l2 = K.panel(av.torso, 1.2, .5, ['LIVRTOUT'], { bg: '#19b5a5', fg: '#ffffff' }); l2.position.set(.96, 1.4, -1.3); l2.rotation.y = Math.PI / 2;
  return av; }
function addBike(av) { // vélo sous le personnage (il roule debout sur les pédales)
  const G = new THREE.Group(); av.g.add(G); const fr = K.mat(0xd04040, { r: .4, m: .3 }), tyre = K.mat(0x151515, { r: .9 });
  for (const z of [2.3, -2.3]) { const w = new THREE.Mesh(new THREE.TorusGeometry(1.05, .13, 8, 24), tyre); w.rotation.y = Math.PI / 2; w.position.set(0, 1.18, z); w.castShadow = true; G.add(w);
    K.cyl(G, .08, .08, .3, 0x999999, 0, 1.18, z, { rz: Math.PI / 2, seg: 8 }); }
  K.box(G, .16, .16, 3.4, fr, 0, 1.95, -.1); K.box(G, .16, .16, 3.0, fr, 0, 1.45, .5, { rx: .55 }); K.box(G, .16, 1.6, .16, fr, 0, 1.6, -1.2, { rx: -.25 });
  K.box(G, .16, 2.2, .16, fr, 0, 2.2, 2.0, { rx: .3 }); K.box(G, 1.8, .14, .14, 0x222222, 0, 3.3, 1.75); K.box(G, .5, .18, .9, 0x222222, 0, 2.5, -1.5);
  return av; }
function addTray(av) { // plateau de sushis dans la main droite
  const p = av.propObj; K.box(p, 1.3, .18, .9, 0x111111, 0, -.15, .55);
  for (let i = 0; i < 6; i++) { K.cyl(p, .14, .14, .16, 0xf4f1ea, -.45 + (i % 3) * .45, .0, .35 + Math.floor(i / 3) * .4, { seg: 10 }); K.cyl(p, .09, .09, .17, 0xff7a3a, -.45 + (i % 3) * .45, .01, .35 + Math.floor(i / 3) * .4, { seg: 8 }); }
  return av; }

// ---- pluie (scènes de nuit dehors) ----
const RAIN = new THREE.Group(); K.scene.add(RAIN);
const rainMat = new THREE.MeshBasicMaterial({ color: 0xcfe4ff, transparent: true, opacity: .45 });
const drops = []; { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 520; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.035, 1.1, .035), rainMat); m.userData = { x: -26 + r() * 52, y: r() * 22, z: -4 + r() * 24 }; m.rotation.z = .12; RAIN.add(m); drops.push(m); } }
function rain(t, cx) { RAIN.visible = true; RAIN.position.x = cx; for (const d of drops) { const u = d.userData; d.position.set(u.x - ((u.y + 1000 - t * 30) % 22) * .12, (u.y + 1000 - t * 30) % 22, u.z); } }

// ---- personnages ----
const cHair = { hat: 'hair', hairColor: 0x5a3a20 };
const c52o = { outfit: 'suit', shirt: 0x2a3550, pants: 0x2a3550, shoes: 0x111111, tie: 0xc4281c, beard: 0x8a8a8a };
const c52b = addBike(addCube(K.avatar({ ...c52o, hat: 'helmet', hatColor: TEAL, face: 'sad' })));         // à vélo, cube, costard
const c52d = addTray(addCube(K.avatar({ ...c52o, hat: 'helmet', hatColor: TEAL, prop: 'mug', face: 'worried' }))); c52d.propObj.children[0].visible = false; // livre les sushis
const c52 = K.avatar({ ...c52o, hat: 'hair', hairColor: 0x8a8a8a, face: 'happy' });
const c26 = K.avatar({ outfit: 'suit', shirt: 0xbfc3c8, pants: 0xbfc3c8, shoes: 0x7a4a2a, tie: 0x19b5a5, ...cHair, prop: 'laptop', face: 'smug' });
const c30 = K.avatar({ outfit: 'polo', shirt: 0xf4f1ea, pants: 0x2a3550, shoes: 0xffffff, ...cHair, prop: 'phone', face: 'smug' });
const c35 = K.avatar({ outfit: 'jacket', shirt: 0x3a5a8a, pants: 0x2a3550, shoes: 0x3a2a1a, ...cHair, prop: 'glass', face: 'smug' });
const c45 = K.avatar({ outfit: 'suit', shirt: 0x222222, pants: 0x222222, shoes: 0x111111, tie: 0x19b5a5, hat: 'hair', hairColor: 0x6a5a4a, beard: 0x6a5a4a, prop: 'money', face: 'smug' });
const livreur = addCube(K.avatar({ outfit: 'hoodie', shirt: 0x3a4a5a, pants: 0x222222, shoes: 0x222222, hat: 'cap', hatColor: TEAL, prop: 'mug', face: 'sad' })); addTray(livreur); livreur.propObj.children[0].visible = false;
const cousin = K.avatar({ outfit: 'jacket', shirt: 0x222222, print: 'TAXI', printColor: '#ffd84a', pants: 0x2a3550, shoes: 0x222222, hat: 'cap', hatColor: 0x222222, beard: 0x3a2a1a, face: 'flat' });
const tata = K.avatar({ outfit: 'dress', shirt: 0xc0504d, pants: 0xc0504d, shoes: 0x3a2a1a, hat: 'bun', hairColor: 0xbbbbbb, glasses: true, face: 'smile' });
const vieux = K.avatar({ outfit: 'polo', shirt: 0x8a7a5a, pants: 0x4a4a4a, shoes: 0x3a2a1a, hat: 'bald', beard: 0xcccccc, glasses: true, prop: 'mug', face: 'flat' });
const chefO = { outfit: 'suit', shirt: 0x1d1d1d, pants: 0x1d1d1d, shoes: 0x111111, tie: 0xffd84a, hat: 'hair', hairColor: 0x222222, glasses: 'sun' };
const chef = K.avatar({ ...chefO, face: 'smug' });
const chefP = K.avatar({ ...chefO, prop: 'phone', face: 'smug' });
const staff = K.crowd(4, OFF.x, 4, 3, { hats: ['hair', 'bun', 'cap', 'long'], seed: 21, outfits: ['tee', 'polo', 'hoodie', 'jacket'], props: ['', 'mug', '', 'laptop'] });
const sala = K.crowd(4, BIG.x, 4, 3, { hats: ['hair', 'long', 'bald', 'cap'], seed: 33, outfits: ['polo', 'tee', 'jacket', 'polo'], props: ['mug', '', '', ''] });
const all = [c52b, c52d, c52, c26, c30, c35, c45, livreur, cousin, tata, vieux, chef, chefP, ...staff, ...sala];
const hideAll = () => { all.forEach(a => a.hide(true)); RAIN.visible = false; };
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);

// plans d'ensemble
const offWide = (X, k, a = 0, fov = 60) => K.drone(V(X + 5 + a, 8.6, 15.6), V(X + 4.4 + a, 8.3, 15.2), V(X + a * .3, 2.6, 2.4), V(X + a * .3, 2.6, 2.7), k, fov);
const streetWide = (cx, k) => K.drone(V(cx + 7.5, 7.2, 17.6), V(cx + 7, 7, 17.1), V(cx + .5, 2.8, 7.4), V(cx + .8, 2.8, 7.5), k, 58);
const RIDE = Math.PI / 2; // roule vers +x sur la route (z = 8)

const SC = {
  // ouverture : Cédric, 52 ans, en costard sous la pluie, à vélo avec son cube de livreur
  hook(t, lt) { hideAll();
    const x = -6 + 6 * K.ss(K.seg(t, 0, W('chut') - .2));
    put(c52b, { x, z: 7.6, ry: RIDE }).pose(t < W('chut') - .2 ? 'typing' : 'idle', t)
      .setFace(t < W('chut') - .1 ? 'sad' : t < W('comment') - .1 ? 'shh' : 'worried', t);
    rain(t, x);
    K.cuts([[0, (l, k) => streetWide(-6, k)],
            [W('aujourd\'hui') - .1, (l, k) => K.push(c52b, 'full', k, { h: 'eye', yaw: -.7 })],
            [W('chut') - .1, (l, k) => K.push(c52b, 'full', k, { h: 'eye', yaw: -.5 })],
            [W('comment') - .1, (l, k) => streetWide(0, k)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 52)
      + (on(t, W('trois'), W('chut') - .15) ? K.card(t, W('trois'), 490, 1400, 520, ['🚲 3 € LA COURSE']) : ''); },
  // 26 ans : consultant en modernité, « Soyez flexibles », le CDI est un dinosaure
  debut(t, lt) { hideAll();
    put(c26, { x: OFF.x, z: 4.2, ry: 0 }).pose([[0, 'walk'], [W('consultant') - .2, 'present'], [W('soyez') - .1, 'armsUp'], [W('cdi') - .1, 'point'], [W('dinosaure') - .1, 'laugh']], t)
      .setFace(t < W('dinosaure') - .1 ? 'smug' : 'laugh', t);
    const pts = [[OFF.x - 6.5, 3.2, .9], [OFF.x + 6.5, 3.4, -.9], [OFF.x - 5.2, 7.4, 1.9], [OFF.x + 5.4, 7.2, -1.9]];
    staff.forEach((v, i) => v.hide(false).at(pts[i][0], pts[i][1], pts[i][2]).pose(t < W('soyez') - .1 ? 'idle' : (i % 2 ? 'clap' : 'cheer'), t + i * .37).setFace('happy', t));
    put(vieux, { x: OFF.x + 3.4, z: 6.4, ry: -.6 }).pose(t < W('dinosaure') - .1 ? 'drink' : 'facepalm', t).setFace(t < W('cdi') - .1 ? 'flat' : 'sad', t);
    K.cuts([[0, (l, k) => offWide(OFF.x, k)],
            [rel('soyez', 0, 'debut'), (l, k) => K.push(c26, 'full', k, { h: 'eye', yaw: .15 })],
            [rel('cdi', 0, 'debut'), (l, k) => K.drone(V(OFF.x + 9, 7.5, 15), V(OFF.x + 8.6, 7.3, 14.6), V(OFF.x + 1.8, 2.8, 4.8), V(OFF.x + 1.8, 2.8, 5), k, 56)]], lt, dur('debut'));
    return K.ageBadge(t, r0('debut'), 830, 620, 26)
      + (on(t, W('soyez'), W('soyez') + 2.2) ? K.stamp(t, W('soyez'), 490, 530, 'SOYEZ FLEXIBLES', K.C.red, -5, 52) : ''); },
  // 30 ans : il commande tout sur l'appli, zéro pourboire, une étoile au livreur trempé
  appli(t, lt) { hideAll();
    put(c30, HOME.sofa[1]).pose([[0, 'sit'], [W('étoile') - .2, 'sitTalk']], t).setFace(t < W('étoile') - .2 ? 'smug' : 'grin', t);
    if (t >= W('livreur', 1) - .3) put(livreur, { x: HOME.x - 3, z: -4.6, ry: -1.3 }).pose([[0, 'present'], [W('étoile') - .1, 'cry']], t).setFace(t < W('étoile') - .1 ? 'sad' : 'cry', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x - 2, 6.8, 10), V(HOME.x - 2.4, 6.6, 9.4), V(HOME.x - 6.2, 2.6, -6.5), V(HOME.x - 6.2, 2.6, -6.2), k, 58)],
            [rel('zéro', 0, 'appli'), (l, k) => K.push(c30, 'full', k, { h: 'eye', yaw: .3 })],
            [rel('livreur', 1, 'appli'), (l, k) => K.drone(V(HOME.x - .5, 6.5, 9), V(HOME.x - .8, 6.3, 8.5), V(HOME.x - 5.2, 2.6, -6), V(HOME.x - 5.2, 2.6, -5.8), k, 58)],
            [rel('rapide', 0, 'appli'), (l, k) => K.push(c30, 'medium', k, { h: 'eye', yaw: .4 })]], lt, dur('appli'));
    return K.ageBadge(t, r0('appli'), 830, 620, 30)
      + (on(t, W('zéro'), W('zéro') + 2) ? K.card(t, W('zéro'), 490, 1400, 520, ['POURBOIRE : 0 €']) : '')
      + (on(t, W('étoile'), W('étoile') + 2.2) ? K.card(t, W('étoile'), 490, 1400, 400, ['⭐ 1 / 5']) : ''); },
  // 35 ans : Noël, il explique à son cousin taxi que les syndicats c'est pour les feignasses
  noel(t, lt) { hideAll();
    put(cousin, HOME.table[1]).pose([[0, 'sit'], [W('feignasses') - .1, 'sitTalk']], t).setFace(t < W('syndicats') ? 'flat' : 'angry', t);
    put(tata, HOME.table[0]).pose('sit', t).setFace(t < W('feignasses') ? 'smile' : 'shock', t);
    put(c35, { x: HOME.x + 10.6, z: -1, ry: -1.1 }).pose([[0, 'talk'], [W('cousin') - .1, 'point'], [W('feignasses') - .1, 'proud'], [W('chut', 3) - .1, 'drink']], t)
      .setFace(t < W('chut', 3) - .1 ? 'smug' : 'shh', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x + 5, 6.5, 10), V(HOME.x + 5.3, 6.4, 9.6), V(HOME.x + 8.5, 3, -3.5), V(HOME.x + 8.5, 3, -3.3), k, 60)],
            [rel('syndicats', 0, 'noel'), (l, k) => K.push(c35, 'full', k, { h: 'eye', yaw: .3 })],
            [rel('chut', 3, 'noel'), (l, k) => K.push(c35, 'full', k, { h: 'eye', yaw: .1 })]], lt, dur('noel'));
    return K.ageBadge(t, r0('noel'), 830, 620, 35)
      + (on(t, W('feignasses'), W('chut', 3) - .15) ? K.stamp(t, W('feignasses'), 490, 530, '« FEIGNASSES ! »', K.C.red, -4, 54) : ''); },
  // 45 ans : il conseille de remplacer tous les salariés par des indépendants, prime 50 000 €
  conseil(t, lt) { hideAll();
    put(c45, { x: BIG.x + 2, z: 5, ry: -.3 }).pose([[0, 'present'], [W('remplacer') - .1, 'point'], [W('cinquante') - .1, 'cheer']], t).setFace('smug', t);
    put(chef, { x: BIG.x - 2.4, z: 5.2, ry: .5 }).pose([[0, 'cross'], [W('indépendants') - .1, 'clap']], t).setFace(t < W('indépendants') ? 'flat' : 'grin', t);
    const pts = [[BIG.x - 7, 2.6, .7], [BIG.x - 6, 6.6, 1.4], [BIG.x + 6.4, 2.8, -.7], [BIG.x + 6.8, 6.8, -1.6]];
    sala.forEach((v, i) => v.hide(false).at(pts[i][0], pts[i][1], pts[i][2]).pose(t < W('salariés') ? 'idle' : (i % 2 ? 'facepalm' : 'scared'), t + i * .31).setFace(t < W('salariés') ? 'flat' : 'shock', t));
    K.cuts([[0, (l, k) => offWide(BIG.x, k)],
            [rel('remplacer', 0, 'conseil'), (l, k) => K.push(c45, 'full', k, { h: 'eye', yaw: .2 })],
            [rel('flexibles', 1, 'conseil'), (l, k) => offWide(BIG.x, k, 1.5, 58)]], lt, dur('conseil'));
    return K.ageBadge(t, r0('conseil'), 830, 620, 45)
      + (on(t, W('cinquante'), W('cinquante') + 2.2) ? K.card(t, W('cinquante'), 490, 1400, 460, ['💶 50 000 €']) : ''); },
  // 52 ans : la boîte applique son conseil, le premier remplacé c'est lui
  remplace(t, lt) { hideAll();
    put(c52, { x: BIG.x + 2, z: 5, ry: -.4 }).pose([[0, 'proud'], [W('remplacé') - .1, 'scared'], [W('flexible') - .1, 'cry']], t)
      .setFace(t < W('remplacé') - .1 ? 'happy' : t < W('flexible') - .1 ? 'shock' : 'cry', t);
    put(chef, { x: BIG.x - 2.4, z: 5.2, ry: .5 }).pose([[0, 'idle'], [W('remplacé') - .1, 'point'], [W('soyez', 1) - .1, 'present']], t).setFace(t < W('sourit') - .1 ? 'flat' : 'smug', t);
    K.cuts([[0, (l, k) => offWide(BIG.x, k)],
            [rel('remplacé', 0, 'remplace'), (l, k) => K.push(c52, 'full', k, { h: 'eye', yaw: -.2 })],
            [rel('sourit', 0, 'remplace'), (l, k) => K.push(chef, 'medium', k, { h: 'eye', yaw: .25 })]], lt, dur('remplace'));
    return K.ageBadge(t, r0('remplace'), 830, 620, 52)
      + (on(t, W('remplacé'), W('remplacé') + 1.8) ? K.stamp(t, W('remplacé'), 490, 530, 'REMPLACÉ', K.C.red, -5, 56) : ''); },
  // la nuit, sous la pluie, à vélo
  chute(t, lt) { hideAll();
    const x = -10 + 9 * K.seg(t, r0('chute'), S.chute[1]);
    put(c52b, { x, z: 7.6, ry: RIDE }).pose('typing', t).setFace('sad', t); rain(t, x);
    K.cuts([[0, (l, k) => streetWide(-6, k)],
            [rel('cube', 0, 'chute'), (l, k) => K.push(c52b, 'full', k, { h: 'eye', yaw: -.7 })]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 830, 620, 52); },
  // livraison des sushis à son ancien bureau : le client lui met une étoile
  livre(t, lt) { hideAll();
    const arr = K.ss(K.seg(t, r0('livre'), W('client') - .3));
    put(c52d, { x: BIG.x + 7 - 4.6 * arr, z: 5, ry: t < W('client') - .3 ? -1.4 : -.8 }).pose([[0, 'walk'], [W('client') - .3, 'present'], [W('étoile', 1) - .1, 'scared'], [W('chut', 6) - .1, 'cry']], t)
      .setFace(t < W('étoile', 1) - .1 ? 'worried' : 'cry', t);
    put(chefP, { x: BIG.x - 2.4, z: 5.2, ry: .8 }).pose([[0, 'phone'], [W('chut', 6) - .1, 'idle']], t).setFace(t < W('chut', 6) - .1 ? 'smug' : 'shh', t);
    K.cuts([[0, (l, k) => offWide(BIG.x, k, 1)],
            [rel('client', 0, 'livre'), (l, k) => K.push(chefP, 'medium', k, { h: 'eye', yaw: .2 })],
            [rel('rapide', 1, 'livre'), (l, k) => K.drone(V(BIG.x + .5, 7, 16), V(BIG.x + .3, 6.8, 15.4), V(BIG.x, 2.8, 4.8), V(BIG.x, 2.8, 5), k, 56)],
            [rel('chut', 6, 'livre'), (l, k) => K.push(chefP, 'close', k, { h: 'eye', yaw: .1 })]], lt, dur('livre'));
    return K.ageBadge(t, r0('livre'), 830, 620, 52)
      + (on(t, W('étoile', 1), W('rapide', 1) - .05) ? K.card(t, W('étoile', 1), 490, 1400, 400, ['⭐ 1 / 5']) : '')
      + (on(t, W('rapide', 1) - .3, W('chut', 6) - .1) ? K.stamp(t, W('rapide', 1) - .3, 490, 530, 'PAS ASSEZ RAPIDE', K.C.red, -4, 50) : ''); },
  // fin : même rue, même pluie, même costard, Cédric repart pédaler
  fin(t, lt) { hideAll();
    const x = -6 + 7 * K.seg(t, r0('fin'), S.fin[1]);
    put(c52b, { x, z: 7.6, ry: RIDE }).pose('typing', t).setFace('cry', t); rain(t, x);
    streetWide(x - 1, lt / dur('fin'));
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'dusk', debut: 'interior', appli: 'interior', noel: 'interior', conseil: 'interior', remplace: 'interior', chute: 'dusk', livre: 'interior', fin: 'dusk' };
K.start({ scenes: SC, moods: MOODS });
