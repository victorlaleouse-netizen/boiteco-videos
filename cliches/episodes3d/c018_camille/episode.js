// Épisode 18 : « Camille hurle "la pub tue"… et pose pour une pub de SUV » (militant)
import * as K from './toon3d.js';
const { P, V, THREE } = K;
window.EP_TITLE = ['CAMILLE HURLE « LA PUB TUE »', '… ET POSE POUR UNE PUB DE SUV'];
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
const ROOM = K.SETS.bedroom(1100, { podcast: true, neon: 'DÉCROISSANCE', wall: 0xcfe0c0 });
const OFF = K.SETS.office(1200, { banner: ['AGENCE PATRICK & CO'], board: ['CLIENT : SUV HYBRIDE', 'CIBLE : ÉCOLOS', 'BUDGET : 30 000 €'] });
const LYC = K.SETS.fac(2500, { title: 'LYCÉE DES TILLEULS', banners: ['BAC BLANC LUNDI', 'CANTINE : FRITES'] });

// sapin de Noël dans le salon
K.cyl(K.STATIC, .3, .3, 1, 0x6a4a2a, HOME.x + 12.5, .5, -9.5, { seg: 8 });
K.cyl(K.STATIC, .05, 2.2, 5.2, 0x2f7a3a, HOME.x + 12.5, 3.6, -9.5, { seg: 10 });
for (let k = 0; k < 9; k++) K.ball(K.STATIC, .25, [0xc4281c, 0xffd84a, 0x2457c9][k % 3], HOME.x + 12.5 + Math.cos(k * 2.1) * (1.9 - k * .17), 1.8 + k * .45, -9.5 + Math.sin(k * 2.1) * (1.9 - k * .17));

// ---- le panneau d'affichage devant le lycée (callback : même panneau au début et à la fin) ----
const BX = LYC.x, BZ = 4.5;
for (const dx of [-6, 6]) K.box(K.STATIC, .5, 3.4, .5, 0x4a4f5a, BX + dx, 1.7, BZ - .3);
K.box(K.STATIC, 18.8, 7, .5, 0x2a2a2a, BX, 6.3, BZ - .35);
const BB = new THREE.Group(); K.scene.add(BB);
const burger = K.panel(BB, 18, 6.3, ['MÉGA BURGER', '2,99 € SEULEMENT'], { bg: '#ffd84a', fg: '#c4281c', border: '#111111' }); burger.position.set(BX, 6.3, BZ - .05);
const suvAd = K.panel(BB, 18, 6.3, ['SUV HYBRIDE', 'ROULEZ ENGAGÉ', 'CODE CAMILLE15'], { bg: '#2f9e5a', fg: '#ffffff', border: '#111111' }); suvAd.position.set(BX, 6.3, BZ - .04);
const tag1 = K.panel(BB, 14, 2.4, ['LA PUB TUE'], { bg: 'none', fg: '#e0201a' }); tag1.position.set(BX + .5, 6.4, BZ + .02); tag1.rotation.z = .08;
const tag2 = K.panel(BB, 6.5, 1.5, ['LA PUB TUE'], { bg: 'none', fg: '#e0201a' }); tag2.rotation.z = -.07;
BB.traverse(m => { if (m.isMesh) m.userData.dyn = true; });
// le visage géant de Camille, découpé au-dessus du panneau
const camO = { outfit: 'jacket', shirt: 0xf4f1ea, pants: 0xd8c8a8, shoes: 0x8a6a4a, hat: 'long', hairColor: 0x6a3a22 };
const giant = K.avatar({ ...camO, scale: 2.4, face: 'smile' });
tag2.position.set(BX, 2.4 * 4.5, BZ - 2.6 + 2.15);
function billboard(kind, tagged) { burger.visible = kind === 'burger'; suvAd.visible = kind === 'suv'; tag1.visible = kind === 'burger' && tagged; tag2.visible = kind === 'suv' && tagged;
  if (kind === 'suv') giant.hide(false).at(BX, BZ - 2.6, 0).pose('idle', 0).setFace('smile', 0); else giant.hide(true); }

// petits accessoires attachés à la main
function spray(av, c = 0xc4281c) { K.cyl(av.propObj, .22, .22, .9, c, 0, .1, .5, { seg: 12 }); K.cyl(av.propObj, .12, .12, .2, 0xeeeeee, 0, .65, .5, { seg: 10 }); av.propObj.traverse(m => { if (m.isMesh) m.userData.dyn = true; }); return av; }
function gourde(av) { K.cyl(av.propObj, .26, .26, 1.1, 0xc9a86a, 0, .15, .5, { seg: 12 }); K.cyl(av.propObj, .2, .2, .25, 0x2f7a3a, 0, .8, .5, { seg: 10 }); av.propObj.traverse(m => { if (m.isMesh) m.userData.dyn = true; }); return av; }

// ---- personnages ----
const c17 = spray(K.avatar({ outfit: 'hoodie', shirt: 0x2f2f2f, print: 'NO PUB', printColor: '#ff4f4f', pants: 0x2a3550, shoes: 0xffffff, hat: 'long', hairColor: 0x6a3a22, face: 'angry' }));
const c20 = K.avatar({ outfit: 'jacket', shirt: 0x5a6a3a, pants: 0x2a3550, shoes: 0x3a2a1a, hat: 'long', hairColor: 0x6a3a22, prop: 'megaphone', face: 'shout' });
const c20p = K.avatar({ outfit: 'jacket', shirt: 0x5a6a3a, pants: 0x2a3550, shoes: 0x3a2a1a, hat: 'long', hairColor: 0x6a3a22, prop: 'phone', face: 'smug' });
const c24 = K.avatar({ outfit: 'tee', shirt: 0x2f2f2f, print: 'ZÉRO PUB', printColor: '#ff4f4f', pants: 0x2a3550, shoes: 0xffffff, hat: 'bun', hairColor: 0x6a3a22, face: 'angry' });
const c27 = gourde(K.avatar({ outfit: 'dress', shirt: 0xe8d8b8, pants: 0xe8d8b8, shoes: 0x8a6a4a, hat: 'long', hairColor: 0x6a3a22, glasses: 'round', face: 'smile' }));
const c30 = K.avatar({ ...camO, prop: 'phone', face: 'smug' });
const c30s = K.avatar({ ...camO, face: 'smug' });
const patO = { outfit: 'suit', shirt: 0x1d2a4a, pants: 0x1d2a4a, shoes: 0x111111, tie: 0xffd84a, hat: 'bald', beard: 0x9a9a9a, glasses: true };
const patN = K.avatar({ ...patO, prop: 'glass', face: 'smile' });
const patB = K.avatar({ ...patO, prop: 'money', face: 'smug' });
const mamie = K.avatar({ outfit: 'dress', shirt: 0x7a3aa0, pants: 0x7a3aa0, shoes: 0x3a2a1a, hat: 'bun', hairColor: 0xcccccc, glasses: 'round', face: 'worried' });
const gamine = spray(K.avatar({ outfit: 'hoodie', shirt: 0x2457c9, print: 'NO PUB', printColor: '#ffffff', pants: 0x222222, shoes: 0xffffff, hat: 'cap', hatColor: 0xc4281c, hairColor: 0x222222, scale: .88, face: 'angry' }));
const manif = K.crowd(6, ST.x, 8, 3, { hats: ['beanie', 'long', 'curly', 'hair', 'bun', 'cap'], seed: 18, props: ['sign:ZÉRO|PUB', 'flag:#2f9e5a', 'sign:LA PUB|TUE', 'megaphone', 'sign:PUB =|POISON', ''], outfits: ['hoodie', 'tee', 'jacket', 'hoodie', 'tee', 'polo'] });
const eleves = K.crowd(4, LYC.x, 4, 3, { hats: ['cap', 'long', 'hair', 'curly'], seed: 28, props: ['phone', 'phone', '', 'phone'], outfits: ['hoodie', 'tee', 'hoodie', 'polo'] });
const all = [giant, c17, c20, c20p, c24, c27, c30, c30s, patN, patB, mamie, gamine, ...manif, ...eleves];
const hideAll = () => all.forEach(a => a.hide(true));
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const crowdAt = (arr, pts, pose, t, face) => arr.forEach((v, i) => v.hide(false).at(pts[i][0], pts[i][1], pts[i][2]).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t));
// plan d'ensemble du panneau (personnage en pied devant, visage géant au-dessus)
const boardWide = (k, a = 0) => K.drone(V(BX + .3 + a, 8, 34), V(BX + .8 + a, 8, 32.5), V(BX + 1, 8.6, 6), V(BX + 1, 8.6, 6), k, 58);

const SC = {
  // ouverture : Camille, 30 ans, fière devant SON affiche géante de SUV
  hook(t, lt) { hideAll(); billboard('suv', false);
    put(c30, { x: BX - 1.8, z: 8.5, ry: .15 }).pose([[0, 'phone'], [W('pub') - .1, 'proud'], [W('chut') - .1, 'idle'], [W('comment') - .1, 'phone']], t)
      .setFace(t < W('chut') - .1 ? 'smug' : t < W('comment') - .1 ? 'shh' : 'smug', t);
    K.cuts([[0, (l, k) => boardWide(k)],
            [W('aujourd\'hui') - .1, (l, k) => K.push(c30, 'full', k, { h: 'eye', yaw: .25 })],
            [W('chut') - .1, (l, k) => K.push(c30, 'medium', k, { h: 'eye', yaw: -.1 })],
            [W('comment') - .1, (l, k) => boardWide(k, 2)],
            [W('retour') - .1, (l, k) => K.drone(V(LYC.x, 12, 34), V(LYC.x, 11, 32), V(LYC.x, 6, -6), V(LYC.x, 6, -6), k, 58)]], lt, dur('hook'));
    return t < W('retour') - .1 ? K.ageBadge(t, 0, 830, 620, 30) : ''; },
  // 17 ans : elle tague « LA PUB TUE » sur la pub de burger
  lycee(t, lt) { hideAll(); billboard('burger', t >= W('tue', 1));
    put(c17, { x: BX - 4, z: 7, ry: 2.9 }).pose([[0, 'walk'], [W('tague') - .1, 'point'], [W('sa') - .1, 'idle']], t).setFace(t < W('sa') - .1 ? 'angry' : 'smug', t);
    if (t >= W('sa') - .1) c17.at(BX - 4, 8, .2);
    K.cuts([[0, (l, k) => K.drone(V(BX - 9, 6.5, 24), V(BX - 8.4, 6.4, 23), V(BX - 2, 5, 5), V(BX - 2, 5, 5), k, 58)],
            [rel('sa', 0, 'lycee'), (l, k) => K.push(c17, 'full', k, { h: 'eye', yaw: .3 })]], lt, dur('lycee'));
    return K.ageBadge(t, r0('lycee'), 830, 620, 17)
      + (on(t, W('instagram'), W('instagram') + 2.3) ? K.card(t, W('instagram'), 490, 1400, 560, ['📱 VUE SUR INSTAGRAM']) : ''); },
  // 20 ans : collectif Zéro Pub, manif… boostée par une pub sponsorisée
  manif(t, lt) { hideAll();
    const ph = t >= W('paie') - .1;
    put(ph ? c20p : c20, { x: ST.x, z: 10.5, ry: 0 }).pose(ph ? 'phone' : [[0, 'shout'], [W('pour') - .1, 'armsUp']], t).setFace(ph ? (t < W('chut', 3) - .1 ? 'smug' : 'shh') : 'shout', t);
    crowdAt(manif, [[ST.x - 5, 7.2, .2], [ST.x - 3, 6, .1], [ST.x - 1, 7.6, 0], [ST.x + 1.2, 6.2, 0], [ST.x + 3.2, 7.2, -.1], [ST.x + 5, 6.4, -.2]], i => i % 2 ? 'armsUp' : 'cheer', t, 'shout');
    K.cuts([[0, (l, k) => K.drone(V(ST.x - 1.5, 16, 23), V(ST.x - 1, 15.4, 22), V(ST.x, 3, 8), V(ST.x, 3, 8), k, 58)],
            [rel('pour', 0, 'manif'), (l, k) => K.push(c20, 'medium', k, { h: 'eye', yaw: .25 })],
            [rel('paie', 0, 'manif'), (l, k) => K.push(c20p, 'medium', k, { h: 'eye', yaw: .3 })]], lt, dur('manif'));
    return K.ageBadge(t, r0('manif'), 830, 620, 20)
      + (on(t, W('trois'), W('trois') + 2.3) ? K.card(t, W('trois'), 490, 1400, 560, ['📱 PUB PAYÉE : 300 €']) : ''); },
  // 24 ans : Noël, elle traite l'oncle Patrick, publicitaire, de vendu
  noel(t, lt) { hideAll();
    put(patN, HOME.table[0]).pose([[0, 'sit'], [W('vendu') - .1, 'sitTalk']], t).setFace(t < W('vendu') - .1 ? 'smile' : 'shock', t);
    put(mamie, HOME.table[2]).pose('sit', t).setFace('worried', t);
    put(c24, { x: HOME.x + 11, z: -1.2, ry: -.9 }).pose([[0, 'talk'], [W('vendu') - .1, 'point'], [W('vent') - .1, 'shout']], t).setFace('angry', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x + 3, 6, 9), V(HOME.x + 3.3, 5.9, 8.6), V(HOME.x + 7, 3, -5), V(HOME.x + 7, 3, -4.8), k, 58)],
            [rel('vendu', 0, 'noel'), (l, k) => K.push(c24, 'medium', k, { h: 'eye', yaw: .35 })]], lt, dur('noel'));
    return K.ageBadge(t, r0('noel'), 830, 620, 24)
      + (on(t, W('vendu'), W('vendu') + 2) ? K.stamp(t, W('vendu'), 490, 530, '« VENDU ! »', K.C.red, -5, 56) : ''); },
  // 27 ans : influenceuse décroissance, gourde en bambou, code promo
  influence(t, lt) { hideAll();
    put(c27, ROOM.mic, 0, 0, 0).pose([[0, 'present'], [W('code') - .1, 'talk'], [W('partage') - .3, 'wave']], t).setFace(t < W('partage') - .3 ? 'happy' : 'wink', t);
    K.cuts([[0, (l, k) => K.push(c27, 'wide', k, { h: 'high', fov: 56 })],
            [rel('code', 0, 'influence'), (l, k) => K.push(c27, 'medium', k, { h: 'eye', yaw: .35 })]], lt, dur('influence'));
    return K.ageBadge(t, r0('influence'), 830, 620, 27)
      + (on(t, W('code'), W('code') + 2.4) ? K.card(t, W('code'), 490, 1400, 560, ['🎋 CODE CAMILLE15']) : '')
      + (on(t, W('partage') - .2, W('partage') + 1.9) ? K.stamp(t, W('partage') - .2, 490, 530, 'SPONSORISÉ', K.C.red, -4, 54) : ''); },
  // 30 ans : la marque de SUV, le contrat… chez Patrick
  contrat(t, lt) { hideAll();
    const d = OFF.desks[2];
    put(c30s, { x: OFF.x - 1.4, z: 6.5, ry: .25 }).pose([[0, 'think'], [W('signe') - .1, 'proud']], t).setFace(t < W('signe') - .1 ? 'flat' : 'grin', t);
    const pIn = t >= W('patrick', 2) - .2;
    if (pIn) put(patB, { x: OFF.x + 1.6, z: 6.3, ry: -.35 }).pose([[W('patrick', 2) - .2, 'walk'], [W('bienvenue') - .1, 'present']], t).setFace('smug', t);
    K.cuts([[0, (l, k) => K.drone(V(OFF.x + .5, 7.5, 15.6), V(OFF.x + .3, 7.3, 15.3), V(OFF.x, 3.4, 5), V(OFF.x, 3.4, 5.2), k, 66)],
            [rel('signe', 0, 'contrat'), (l, k) => K.drone(V(OFF.x, 5.2, 15.6), V(OFF.x, 5.1, 15.3), V(OFF.x, 3.6, 6.4), V(OFF.x, 3.6, 6.4), k, 64)]], lt, dur('contrat'));
    return K.ageBadge(t, r0('contrat'), 830, 620, 30)
      + (on(t, W('trente', 1), W('trente', 1) + 2.4) ? K.card(t, W('trente', 1), 490, 1400, 560, ['✍️ 30 000 €']) : '')
      + (on(t, W('bienvenue'), W('bienvenue') + 1.9) ? K.stamp(t, W('bienvenue'), 490, 530, '« VENDUE »', K.C.red, -5, 56) : ''); },
  // la chute : une gamine tague « LA PUB TUE » sur la bouche du visage géant ; Camille appelle la police
  chute(t, lt) { hideAll(); billboard('suv', t >= W('tue', 2));
    put(c30, { x: BX - 3, z: 8.5, ry: .5 }).pose([[0, 'phone'], [W('hurle') - .1, 'angry'], [W('vandale') - .1, 'shout'], [W('chut', 6) - .1, 'idle']], t)
      .setFace(t < W('hurle') - .1 ? 'smug' : t < W('chut', 6) - .1 ? 'shout' : 'shh', t);
    put(gamine, { x: BX + 2.5, z: 7.2, ry: t < W('camille', 3) - .1 ? 3 : -.4 }).pose([[0, 'walk'], [W('tague', 1) - .1, 'point'], [W('camille', 3) - .1, 'laugh']], t).setFace(t < W('camille', 3) - .1 ? 'angry' : 'laugh', t);
    crowdAt(eleves, [[BX - 9, 11, .4], [BX - 7.5, 13, .2], [BX + 6.5, 12.5, -.3], [BX + 8.5, 11, -.4]], i => t < W('camille', 3) - .1 ? 'phone' : (i % 2 ? 'laugh' : 'phone'), t, 'laugh');
    K.cuts([[0, (l, k) => boardWide(k)],
            [rel('gamine', 0, 'chute'), (l, k) => K.drone(V(BX + 5, 7, 27), V(BX + 4.4, 7.2, 26), V(BX + 1.5, 9.2, 5), V(BX + 1.5, 9.4, 5), k, 56)],
            [rel('camille', 3, 'chute'), (l, k) => K.push(c30, 'medium', k, { h: 'eye', yaw: -.2 })],
            [rel('chut', 6, 'chute'), (l, k) => K.push(c30, 'close', k, { h: 'eye', yaw: -.1 })]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 830, 620, 30)
      + (on(t, W('vandale'), W('vandale') + 2) ? K.stamp(t, W('vandale'), 490, 530, 'VANDALE !', K.C.red, -5, 56) : ''); },
  // fin : retour sur l'affiche taguée, comme au début
  fin(t, lt) { hideAll(); billboard('suv', true);
    put(c30s, { x: BX - 2, z: 8.5, ry: .15 }).pose('cross', t).setFace('angry', t);
    put(gamine, { x: BX + 3, z: 9.5, ry: -.3 }).pose('laugh', t).setFace('laugh', t);
    K.drone(V(BX + 1, 8, 30), V(BX + 1, 9, 35), V(BX + 1, 8.8, 6), V(BX + 1, 9, 6), lt / dur('fin'), 58);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'golden', lycee: 'day', manif: 'day', noel: 'interior', influence: 'interior', contrat: 'interior', chute: 'golden', fin: 'dusk' };
K.start({ scenes: SC, moods: MOODS });
