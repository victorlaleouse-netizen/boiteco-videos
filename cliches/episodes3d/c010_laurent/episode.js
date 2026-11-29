// Épisode 10 : « Laurent, 52 ans : beauf de droite ultime ?! » (droite)
import * as K from './toon3d.js';
const { P, V } = K;
window.EP_TITLE = ['LAURENT, 52 ANS :', 'BEAUF DE DROITE ULTIME ?!'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;

// ---- décors ----
K.sky('day');
const STREET = K.SETS.street(0, { party: 15 });
const HOSP = K.SETS.bedroom(1100, { wall: 0xd6ebe4 });
const SHOP = K.SETS.office(1200, { banner: ['LAURENT AUTOS'], board: ['4X4 : -10 %', 'OBJECTIF 50', 'ZÉRO ASSISTÉ'] });
const ECOLE = K.SETS.fac(2000, { title: 'ÉCOLE DE COMMERCE', banners: ['14 000 € / AN', 'WINNERS ONLY'] });
// hôpital : enseigne, perfusion
const hs = K.panel(K.scene, 7, 1.2, ['HÔPITAL PUBLIC'], { bg: '#ffffff', fg: '#2457c9' }); hs.position.set(1104, 8.2, -10.7);
K.cyl(K.STATIC, .06, .06, 6, 0xcfcfcf, 1098.6, 3, -6.6, { seg: 6 }); K.box(K.STATIC, .7, 1, .3, mat2(0xe8f4ff), 1098.6, 5.6, -6.6);
function mat2(c) { return c; }
// barbecue dans le jardin de la fête
K.box(K.STATIC, 2.6, 1.2, 1.4, 0x222222, 10.5, 2.3, .8, { round: .1 });
for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) K.box(K.STATIC, .12, 1.8, .12, 0x333333, 10.5 + a * 1.1, .9, .8 + b * .5);
for (let i = 0; i < 4; i++) K.cyl(K.STATIC, .14, .14, 1.6, 0x9a4a2a, 10.5, 3.0, .4 + i * .28, { rz: Math.PI / 2, seg: 8 });
K.F.bunting(V(9, 6.2, -2.8), V(21, 6.2, -2.8), { colors: [0x2457c9, 0xffffff, 0xc4281c] });
// le 4x4 noir de Laurent + autocollant à l'arrière + panneau « Belgique »
const suv = K.F.car(-30, 5.6, Math.PI / 2, 0x151515, { parent: K.scene }); suv.scale.setScalar(1.3);
const stick = K.panel(suv, 2.1, .7, ['LA FRANCE :', 'AIME-LA OU QUITTE-LA'], { bg: '#ffffff', fg: '#c4281c' }); stick.position.set(-1.23, 1.05, -.6); stick.rotation.y = -Math.PI / 2;
K.box(K.STATIC, .18, 4.2, .18, 0x888888, -19, 2.1, 2.4);
const bel = K.panel(K.scene, 3.6, 1.3, ['BELGIQUE ➜'], { bg: '#2457c9', fg: '#ffffff' }); bel.position.set(-19, 4.2, 2.52);
// le 4x4 en vitrine à la concession
K.F.car(1192, 9.5, -.6, 0x151515);

// ---- personnages ----
const base = { hat: 'hair', hairColor: 0xc9a24a, pants: 0xc8b48a, shoes: P.brown, face: 'smug' };
const l22 = K.avatar({ ...base, outfit: 'polo', shirt: 0x9ec8f0, vest: 0x1f2a55, vestLogo: 'ESC' });
const l30 = K.avatar({ ...base, outfit: 'suit', shirt: 0x2a3550, tie: P.red, pants: 0x2a3550, prop: 'money' });
const l30p = K.avatar({ ...base, outfit: 'suit', shirt: 0x2a3550, tie: P.red, pants: 0x2a3550, prop: 'phone', glasses: 'sun' });
const l40 = K.avatar({ ...base, outfit: 'polo', shirt: 0xf2b8c8, vest: 0x1f2a55, beard: 0xc9a24a, prop: 'glass' });
const l40p = K.avatar({ ...base, outfit: 'polo', shirt: 0xf2b8c8, vest: 0x1f2a55, beard: 0xc9a24a, prop: 'phone', glasses: 'sun' });
const old = { ...base, hairColor: 0x9a9a9a, beard: 0x9a9a9a };
const l52 = K.avatar({ ...old, outfit: 'polo', shirt: 0xf2f2f2, vest: 0x1f2a55, glasses: 'sun', prop: 'flag:#2457c9' });
const lH = K.avatar({ ...old, outfit: 'tee', shirt: 0xa8d0e0, pants: 0xa8d0e0, shoes: 0xffffff, face: 'sad' });
K.box(lH.legL, .95, 1.5, .95, 0xffffff, 0, -1.0, 0);
const nurse = K.avatar({ outfit: 'tee', shirt: 0x5fb0d8, pants: 0x5fb0d8, shoes: 0xffffff, hat: 'bun', hairColor: 0x3a2a1a, print: 'SOINS', printColor: '#ffffff', skin: P.skin2, face: 'smile' });
const etud = K.crowd(4, 2000, -.5, 3, { outfits: ['polo', 'jacket', 'polo', 'suit'], hats: ['hair', 'hair', 'long', 'hair'], seed: 14, face: 'laugh' });
const famille = K.crowd(4, 17, -1, 2.3, { hats: ['cap', 'long', 'hair', 'bun'], seed: 7, props: ['glass', '', 'glass', ''] });
const clients = K.crowd(2, 1200, 4, 3, { seed: 3, face: 'shock' });
const all = [l22, l30, l30p, l40, l40p, l52, lH, nurse, ...etud, ...famille, ...clients];
const hideAll = () => all.forEach(a => a.hide(true));
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const inBed = (t, pose = 'sit') => { put(lH, { ...HOSP.bed, ry: .35 }); lH.sitY = .45; lH.pose(pose, t); lH.legL.rotation.x = lH.legR.rotation.x = -1.55; lH.root.position.y = .45; return lH; };
const CAR = { x: -26.5, z: 3.4, ry: .15 };

const SC = {
  // ouverture à froid : à l'hôpital public, opéré gratis
  hook(t, lt) { hideAll(); inBed(t, t < W('gratis') ? 'sitTalk' : 'phone').setFace(t < W('gratis') - .1 ? 'smug' : 'grin', t);
    put(nurse, HOSP.bed, 3.2, 2, -.5).pose(t < W('opérer') ? 'present' : 'shrug', t).setFace('flat', t);
    K.cuts([[0, (l, k) => K.push(lH, 'medium', k, { h: 'eye', side: .15, dist: 1.1 })],
            [W('france') - .1, (l, k) => K.orbit(lH, 'full', -.5, -.2, k, { h: 'high' })],
            [W('opérer') - .1, (l, k) => K.push(nurse, 'medium', k, { h: 'low', side: -.2 })],
            [W('gratis') - .1, (l, k) => K.push(lH, 'medium', k, { h: 'eye', side: .1, dist: .8 })]], lt, dur('hook'));
    return K.stamp(t, W('beauf'), 490, 640, 'BEAUF DE DROITE', K.C.red, -7, 64)
      + (t < W('fui') - .1 ? K.card(t, 0, 490, 1020, 560, ['🏥 HÔPITAL PUBLIC', 'OPÉRATION : 0 €']) : '')
      + (t >= W('fui') - .1 && t < W('gratis') - .1 ? K.card(t, W('fui'), 490, 1020, 560, ['✈️ EXILÉ FISCAL', 'EN BELGIQUE']) : '')
      + (t >= W('gratis') - .1 ? K.card(t, W('gratis'), 490, 1020, 560, ['🏥 OPÉRÉ GRATIS', 'PAR LA FRANCE']) : ''); },
  // comment on en arrive là ?
  question(t, lt) { hideAll(); put(l52, CAR).pose('proud', t).setFace('cool', t);
    K.drone(V(-20, 14, 18), V(-23, 8, 14), V(-27, 2, 2), V(-27.5, 2, 3), lt / dur('question'), 58);
    return K.card(t, r0('question'), 490, 640, 640, ['COMMENT ON', 'EN ARRIVE LÀ ?']) + K.stamp(t, W('retour'), 490, 1040, '⏪ RETOUR À 22 ANS', K.C.red, -5, 62); },
  // 22 ans : école de commerce, gilet sans manches
  ecole(t, lt) { hideAll(); etud.forEach((v, i) => v.hide(false).pose(t >= W('traite') - .1 ? 'laugh' : (i % 2 ? 'clap' : 'idle'), t + i * .4).setFace(t >= W('traite') - .1 ? 'laugh' : 'smile', t));
    put(l22, ECOLE.square, 0, 1.5, 0).pose([[0, 'proud'], [W('devise') - .1, 'present'], [W('traite') - .1, 'point'], [W('redoublé') - .1, 'shrug']], t)
      .setFace(t < W('traite') - .1 ? 'smug' : t < W('redoublé') - .1 ? 'grin' : 'flat', t);
    K.cuts([[0, (l, k) => K.drone(V(2014, 12, 26), V(2006, 7, 17), V(2000, 5, -6), V(2000, 2.5, 2), k, 56)],
            [rel('mocassins', 0, 'ecole'), (l, k) => K.crane(l22, 'full', 'high', 'low', k, { side: .2 })],
            [rel('gilet', 0, 'ecole'), (l, k) => K.push(l22, 'medium', k, { h: 'low', side: -.2 })],
            [rel('commerce', 0, 'ecole'), (l, k) => K.move(l22, 'full', 'wide', k, { h: 'eye', side: .3 }, { h: 'high', side: .2, fov: 60 })],
            [rel('devise', 0, 'ecole'), (l, k) => K.push(l22, 'close', k, { h: 'low', side: .15 })],
            [rel('traite', 0, 'ecole'), (l, k) => K.orbit(l22, 'full', .4, .1, k, { h: 'eye' })],
            [rel('redoublé', 0, 'ecole'), (l, k) => K.push(l22, 'medium', k, { h: 'low', side: -.25 })]], lt, dur('ecole'));
    return K.ageBadge(t, r0('ecole'), 800, 600, 22)
      + (t < W('gilet') - .1 ? K.card(t, W('mocassins'), 490, 1020, 560, ['👞 MOCASSINS', 'À GLANDS : 280 €']) : '')
      + (t >= W('gilet') - .1 && t < W('commerce') - .1 ? K.card(t, W('gilet'), 490, 1020, 560, ['🧥 GILET SANS', 'MANCHES « ESC »']) : '')
      + (t >= W('commerce') - .1 && t < W('devise') - .1 ? K.card(t, W('commerce'), 490, 1020, 600, ['🎓 14 000 € / AN', 'PAYÉ PAR PAPA']) : '')
      + (t >= W('devise') - .1 && t < W('traite') - .1 ? K.card(t, W('devise'), 490, 1060, 560, ['SA DEVISE :', '« IMPÔTS = VOL »']) : '')
      + (t >= W('traite') - .1 && t < W('redoublé') - .1 ? K.stamp(t, W('feignasses'), 490, 1030, 'PROFS = FEIGNASSES', K.C.red, -5, 58) : '')
      + (t >= W('redoublé') - .1 ? K.card(t, W('redoublé'), 490, 1020, 520, ['📉 A REDOUBLÉ', '2 FOIS']) : ''); },
  // 30 ans : vendeur de 4x4, « assistés », jet-ski en frais de société
  vente(t, lt) { hideAll(); const js = t >= W('jet-ski') - .1; const A = js ? l30p : l30; put(A, SHOP.front, 0, 0, 0);
    clients.forEach((v, i) => v.hide(false).at(1200 + (i ? 4 : -4), 4.5, i ? -.4 : .4).pose(i ? 'scared' : 'cross', t).setFace('shock', t));
    A.pose(js ? [[0, 'phone'], [W('société') - .1, 'laugh']] : [[0, 'present'], [W('hurle') - .1, 'shout'], [W('assistés') - .1, 'angry']], t)
      .setFace(js ? 'grin' : t < W('hurle') - .1 ? 'smile' : 'shout', t);
    K.cuts([[0, (l, k) => K.orbit(l30, 'wide', -.5, -.2, k, { h: 'high' })],
            [rel('quatre-quatre', 0, 'vente'), (l, k) => K.push(l30, 'medium', k, { h: 'eye', side: .3 })],
            [rel('hurle', 0, 'vente'), (l, k) => K.push(l30, 'close', k, { h: 'low', side: -.2 })],
            [rel('jet-ski', 0, 'vente'), (l, k) => K.orbit(l30p, 'full', .5, .2, k, { h: 'eye' })],
            [rel('société', 0, 'vente'), (l, k) => K.push(l30p, 'medium', k, { h: 'low', side: .2 })]], lt, dur('vente'));
    return K.ageBadge(t, r0('vente'), 800, 600, 30)
      + (t < W('hurle') - .1 ? K.card(t, W('quatre-quatre'), 490, 1020, 540, ['🚙 VENDEUR DE 4X4', '2,5 TONNES']) : '')
      + (t >= W('hurle') - .1 && t < W('jet-ski') - .1 ? K.stamp(t, W('assistés'), 490, 1030, '« ASSISTÉS ! »', K.C.red, -6, 70) : '')
      + (t >= W('jet-ski') - .1 && t < W('société') - .1 ? K.card(t, W('jet-ski'), 490, 1020, 540, ['🌊 JET-SKI', '18 000 €']) : '')
      + (t >= W('société') - .1 ? K.card(t, W('société'), 490, 1020, 600, ['PAYÉ PAR', 'LA BOÎTE 🤫']) : ''); },
  // 40 ans : barbecue « des flics partout », puis flashé à 160
  bbq(t, lt) { hideAll(); const fl = t >= W('lendemain') - .1;
    if (!fl) { famille.forEach((v, i) => v.hide(false).pose(i % 2 ? 'drink' : 'clap', t + i * .3).setFace(t >= W('flics') - .1 ? 'shock' : 'smile', t));
      put(l40, { x: 13, z: 2.2, ry: .2 }).pose([[0, 'drink'], [W('flics') - .1, 'shout'], [W('partout') - .1, 'armsUp']], t).setFace(t < W('flics') - .1 ? 'smile' : 'shout', t);
      K.cuts([[0, (l, k) => K.orbit(l40, 'wide', -.4, -.1, k, { h: 'high', fov: 60 })],
              [rel('flics', 0, 'bbq'), (l, k) => K.push(l40, 'close', k, { h: 'low', side: .2 })]], lt, W('lendemain') - .1 - r0('bbq'));
    } else { put(l40p, CAR).pose([[0, 'phone'], [W('racket') - .1, 'angry']], t).setFace(t < W('flashé') ? 'cool' : t < W('racket') - .1 ? 'shock' : 'shout', t);
      K.cuts([[0, (l, k) => K.drone(V(-19, 8, 17), V(-23, 5.5, 13.5), V(-28, 2, 4), V(-27, 2, 3.4), k, 56)],
              [W('flashé') - .1 - W('lendemain'), (l, k) => K.push(l40p, 'medium', k, { h: 'low', side: -.2 })],
              [W('racket') - .1 - W('lendemain'), (l, k) => K.push(l40p, 'close', k, { h: 'low', side: .2 })]], lt - (W('lendemain') - .1 - r0('bbq')), S.bbq[1] - W('lendemain')); }
    return K.ageBadge(t, r0('bbq'), 800, 600, 40)
      + (t < W('flics') - .1 ? K.card(t, W('barbecue'), 490, 1020, 520, ['🍖 BARBECUE', 'EN FAMILLE']) : '')
      + (t >= W('flics') - .1 && !fl ? K.card(t, W('flics'), 490, 1020, 560, ['👮 « DES FLICS', 'PARTOUT ! »']) : '')
      + (fl && t < W('racket') - .1 ? K.card(t, W('flashé'), 490, 1020, 520, ['📸 FLASHÉ À 160', 'SUR UNE 80']) : '')
      + (t >= W('racket') - .1 ? K.stamp(t, W('racket'), 490, 1030, 'RACKET D\'ÉTAT !', K.C.red, 6, 66) : ''); },
  // 52 ans : le fisc, l'autocollant, direction la Belgique
  depart(t, lt) { hideAll(); put(l52, CAR).pose([[0, 'phone'], [W('patriote') - .1, 'proud'], [W('colle') - .1, 'point'], [W('belgique') - .1, 'wave']], t)
      .setFace(t < W('fisc') ? 'cool' : t < W('patriote') - .1 ? 'shock' : 'smug', t);
    K.cuts([[0, (l, k) => K.push(l52, 'medium', k, { h: 'eye', side: .25 })],
            [rel('fisc', 0, 'depart'), (l, k) => K.push(l52, 'close', k, { h: 'low', side: -.2 })],
            [rel('patriote', 0, 'depart'), (l, k) => K.orbit(l52, 'medium', -.5, -.1, k, { h: 'low' })],
            [rel('colle', 0, 'depart'), (l, k) => K.drone(V(-27.5, 3.2, 13), V(-28.5, 2.9, 12.3), V(-30.5, 1.6, 5.6), V(-30.7, 1.5, 5.6), k, 50)],
            [rel('quatre-quatre', 1, 'depart'), (l, k) => K.push(l52, 'medium', k, { h: 'eye', side: -.3 })],
            [rel('belgique', 0, 'depart'), (l, k) => K.drone(V(-32, 10, 17), V(-24, 12, 18), V(-27, 2, 4), V(-19, 3, 3), k, 58)]], lt, dur('depart'));
    return K.ageBadge(t, r0('depart'), 800, 600, 52)
      + (t < W('patriote') - .1 ? K.card(t, W('fisc'), 490, 1090, 520, ['📩 LE FISC :', '300 000 €']) : '')
      + (t >= W('patriote') - .1 && t < W('colle') - .1 ? K.stamp(t, W('patriote'), 490, 1030, 'LE PATRIOTE', K.C.red, -6, 70) : '')
      + (t >= W('colle') - .1 && t < W('belgique') - .1 ? K.card(t, W('colle'), 490, 650, 700, ['« LA FRANCE, TU', 'L\'AIMES OU TU LA QUITTES »']) : '')
      + (t >= W('belgique') - .1 ? K.stamp(t, W('belgique'), 490, 1030, 'BELGIQUE ➜', K.C.red, 6, 76) : ''); },
  // 6 mois plus tard : hanche cassée, hôpital public, gratis
  chute(t, lt) { hideAll(); inBed(t, t < W('opération') - .1 ? 'sit' : t < W('vol', 1) - .1 ? 'sitTalk' : 'facepalm')
      .setFace(t < W('retour', 1) - .1 ? 'cry' : t < W('opération') - .1 ? 'worried' : t < W('vol', 1) - .1 ? 'grin' : 'smug', t);
    put(nurse, HOSP.bed, 3.2, 2, -.5).pose(t < W('opération') - .1 ? 'idle' : t < W('chut', 6) - .1 ? 'present' : 'cross', t).setFace(t < W('chut', 6) ? 'flat' : 'angry', t);
    K.cuts([[0, (l, k) => K.orbit(lH, 'full', -.4, -.1, k, { h: 'high' })],
            [rel('retour', 1, 'chute'), (l, k) => K.push(lH, 'medium', k, { h: 'low', side: .25 })],
            [rel('opération', 0, 'chute'), (l, k) => K.push(nurse, 'medium', k, { h: 'low', side: -.2 })],
            [rel('impôts', 1, 'chute'), (l, k) => K.orbit(lH, 'full', -.4, -.1, k, { h: 'eye' })],
            [rel('vol', 1, 'chute'), (l, k) => K.push(lH, 'medium', k, { h: 'eye', side: .15, dist: 1.1 })]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 800, 600, 52)
      + (t < W('retour', 1) - .1 ? K.card(t, W('hanche'), 490, 1020, 540, ['⛳ HANCHE CASSÉE', 'AU GOLF']) : '')
      + (t >= W('retour', 1) - .1 && t < W('opération') - .1 ? K.card(t, W('retour', 1), 490, 1020, 560, ['🏥 HÔPITAL', 'PUBLIC FRANÇAIS']) : '')
      + (t >= W('opération') - .1 && t < W('impôts', 1) - .1 ? K.card(t, W('zéro'), 490, 1020, 480, ['OPÉRATION :', '0 €']) : '')
      + (t >= W('impôts', 1) - .1 && t < W('vol', 1) - .1 ? K.stamp(t, W('impôts', 1), 490, 1030, 'PAYÉ PAR TES IMPÔTS', K.C.red, -5, 56) : '')
      + (t >= W('vol', 1) - .1 && t < W('chut', 6) - .1 ? K.card(t, W('vol', 1), 490, 1020, 560, ['« LES IMPÔTS,', 'C\'EST DU VOL »']) : '')
      + (t >= W('chut', 6) - .1 ? K.stamp(t, W('chut', 6), 490, 1030, 'ASSISTÉ !', K.C.red, -6, 92) : ''); },
  fin(t, lt) { hideAll(); inBed(t, 'facepalm').setFace('shock', t); put(nurse, HOSP.bed, 3.2, 2, -.5).pose('laugh', t).setFace('laugh', t);
    K.orbit(lH, 'wide', -.3, -.6, lt / dur('fin'), { h: 'high' });
    return K.stamp(t, W('abonne-toi'), 490, 720, ' ABONNE-TOI ', K.C.red, -6, 74) + K.card(t, W('demain'), 490, 1020, 560, ['DEMAIN :', 'UN AUTRE CLICHÉ']); },
};
const MOODS = { hook: 'interior', question: 'golden', ecole: 'day', vente: 'interior', bbq: 'golden', depart: 'day', chute: 'interior', fin: 'interior' };
K.start({ scenes: SC, moods: MOODS });
