// Épisode 19 : « Mathieu veut taxer l'héritage… sauf celui de sa mamie » (gauche)
import * as K from './toon3d.js';
const { P, V, THREE } = K;
window.EP_TITLE = ['MATHIEU VEUT TAXER L\'HÉRITAGE', '… SAUF CELUI DE SA MAMIE'];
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
const ROOM = K.SETS.bedroom(1100, { podcast: true, neon: 'ABOLISSONS LES HÉRITIERS', wall: 0x8a3a3a });
const CAB = K.SETS.office(1200, { banner: ['CABINET MAÎTRES & ASSOCIÉS'], board: ['SCI MAMIE 1', 'SCI MAMIE 2', 'LOCATAIRE : LE CHAT'] });
const NOT = K.SETS.office(1300, { banner: ['ÉTUDE DE MAÎTRE DUVAL'], board: ['NOUVELLE TAXE', 'HÉRITAGE : 100 %', 'PÉTITION : MATHIEU'] });
const FAC = K.SETS.fac(2000, { title: 'FAC DE SOCIOLOGIE', banners: ['TAXONS', "L'HÉRITAGE"] });

// sapin de Noël dans le salon
K.cyl(K.STATIC, .3, .3, 1, 0x6a4a2a, HOME.x + 12.5, .5, -9.5, { seg: 8 });
K.cyl(K.STATIC, .05, 2.2, 5.2, 0x2f7a3a, HOME.x + 12.5, 3.6, -9.5, { seg: 10 });
for (let k = 0; k < 9; k++) K.ball(K.STATIC, .25, [0xc4281c, 0xffd84a, 0x2457c9][k % 3], HOME.x + 12.5 + Math.cos(k * 2.1) * (1.9 - k * .17), 1.8 + k * .45, -9.5 + Math.sin(k * 2.1) * (1.9 - k * .17));

// ---- la maison de mamie (callback : même maison, même pancarte au début et à la fin) ----
const BX = 45;
K.box(K.STATIC, .25, 3.4, .25, 0x6a4a2a, BX - 4.5, 1.7, .6);
const mamieSign = K.panel(K.scene, 5.4, 1.6, ['MAISON DE MAMIE'], { bg: '#f4f1ea', fg: '#2457c9', border: '#6a4a2a' }); mamieSign.position.set(BX - 4.5, 3.6, .78);
const sold = K.panel(K.scene, 4.2, 1.1, ['TAXÉE 100 %'], { bg: '#c4281c', fg: '#ffffff' }); sold.position.set(BX - 4.5, 2.4, .84); sold.rotation.z = -.12;
[mamieSign, sold].forEach(m => m.traverse(o => { if (o.isMesh) o.userData.dyn = true; }));
// la Twingo jaune offerte par mamie
const TX = -45;
const twingo = K.F.car(TX, 5.6, Math.PI / 2, 0xf5cd30, { parent: K.scene });
const bow = K.panel(twingo, 2.2, .7, ['MERCI MAMIE ♥'], { bg: '#ff6fa8', fg: '#ffffff' }); bow.position.set(0, 2.6, -.3); bow.rotation.y = Math.PI / 2;
twingo.traverse(o => { if (o.isMesh) o.userData.dyn = true; });

// ---- personnages ----
const mB = { hat: 'curly', hairColor: 0x3a2a1a, skin: undefined };
const m19 = K.avatar({ ...mB, outfit: 'hoodie', shirt: 0xb0202a, print: 'TAXEZ !', printColor: '#ffffff', pants: 0x2a3550, shoes: 0xffffff, prop: 'megaphone', face: 'shout' });
const m19k = K.avatar({ ...mB, outfit: 'hoodie', shirt: 0xb0202a, print: 'TAXEZ !', printColor: '#ffffff', pants: 0x2a3550, shoes: 0xffffff, prop: 'megaphone', face: 'happy' });
const m23 = K.avatar({ ...mB, outfit: 'tee', shirt: 0x8a1c1c, print: 'RENTIERS = PARASITES', printColor: '#ffd84a', pants: 0x2a3550, shoes: 0xffffff, beard: 0x3a2a1a, face: 'angry' });
const m28 = K.avatar({ ...mB, outfit: 'hoodie', shirt: 0x5a1a1a, pants: 0x333333, shoes: 0xffffff, beard: 0x3a2a1a, glasses: 'round', prop: 'laptop', face: 'smug' });
const m33o = { ...mB, outfit: 'jacket', shirt: 0xc9b48a, pants: 0x3a3a3a, shoes: 0x3a2a1a, beard: 0x3a2a1a, glasses: 'round' };
const m33s = K.avatar({ ...m33o, prop: 'sign:PROPRIÉTÉ|PRIVÉE', face: 'smug' });
const m33 = K.avatar({ ...m33o, face: 'worried' });
const lawO = { outfit: 'suit', pants: 0x1d2a4a, shoes: 0x111111, prop: 'briefcase', face: 'smug' };
const laws = [K.avatar({ ...lawO, shirt: 0x1d2a4a, tie: 0xc4281c, hat: 'bald', beard: 0x777777 }), K.avatar({ ...lawO, shirt: 0x222222, tie: 0xffd84a, hat: 'bun', hairColor: 0x222222, glasses: true }), K.avatar({ ...lawO, shirt: 0x3a3a4a, tie: 0x2457c9, hat: 'hair', hairColor: 0xc9a24a, glasses: 'sun' })];
const mamO = { outfit: 'dress', shirt: 0x7a3aa0, pants: 0x7a3aa0, shoes: 0x3a2a1a, hat: 'bun', hairColor: 0xd8d8d8, glasses: 'round' };
const mamie = K.avatar({ ...mamO, face: 'smile' });
const mamieM = K.avatar({ ...mamO, prop: 'money', face: 'smile' });
const bernard = K.avatar({ outfit: 'jacket', shirt: 0x2457c9, pants: 0x2457c9, shoes: 0x222222, hat: 'cap', hatColor: 0xc4281c, beard: 0x7a5a3a, prop: 'glass', face: 'smile' });
const notaire = K.avatar({ outfit: 'suit', shirt: 0x2a2a2a, pants: 0x2a2a2a, shoes: 0x111111, tie: 0x7a1a1a, hat: 'bald', beard: 0xaaaaaa, glasses: true, prop: 'sign:« ABOLISSONS|LES HÉRITIERS »', face: 'smug' });
const fac = K.crowd(6, FAC.x, 2, 3, { hats: ['beanie', 'long', 'curly', 'hair', 'bun', 'cap'], seed: 19, props: ['sign:TAXE|100 %', 'flag:#c4281c', 'sign:À BAS LES|HÉRITIERS', '', 'sign:ÉGALITÉ', 'flag:#c4281c'], outfits: ['hoodie', 'tee', 'jacket', 'hoodie', 'tee', 'polo'] });
const all = [m19, m19k, m23, m28, m33s, m33, ...laws, mamie, mamieM, bernard, notaire, ...fac];
const hideAll = () => all.forEach(a => a.hide(true));
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const crowdAt = (arr, pts, pose, t, face) => arr.forEach((v, i) => v.hide(false).at(pts[i][0], pts[i][1], pts[i][2]).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t));
// plan d'ensemble devant la maison de mamie
const houseWide = (k, a = 0) => K.drone(V(BX - 1 + a, 10.5, 19.6), V(BX - .7 + a, 10.2, 19.2), V(BX, 2.2, 1.8), V(BX, 2.2, 2), k, 60);
function lawyersAt(t, cheer) { crowdAt(laws, [[BX + 1.2, 3.4, -.3], [BX + 3, 2.9, -.4], [BX + 4.6, 3.7, -.5]], i => cheer ? (i === 1 ? 'cross' : 'proud') : 'cross', t, 'smug'); }

const SC = {
  // ouverture : Mathieu, 33 ans, pancarte « propriété privée » devant la maison de mamie, trois avocats derrière lui
  hook(t, lt) { hideAll(); sold.visible = false; twingo.visible = false;
    put(m33s, { x: BX - 1.4, z: 3.8, ry: .1 }).pose([[0, 'proud'], [W('chut') - .1, 'idle'], [W('comment') - .1, 'proud']], t)
      .setFace(t < W('chut') - .1 ? 'smug' : t < W('comment') - .1 ? 'shh' : 'smug', t);
    lawyersAt(t, true);
    K.cuts([[0, (l, k) => houseWide(k)],
            [W('aujourd\'hui') - .1, (l, k) => K.drone(V(BX - 3, 6.5, 16.5), V(BX - 2.6, 6.4, 16), V(BX + 1, 2.6, 3.6), V(BX + 1, 2.6, 3.6), k, 56)],
            [W('chut') - .1, (l, k) => K.push(m33s, 'medium', k, { h: 'eye', yaw: 0 })],
            [W('comment') - .1, (l, k) => houseWide(k, 2)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 33)
      + (on(t, W('avocats'), W('avocats') + 2.2) ? K.card(t, W('avocats'), 490, 1400, 520, ['⚖️ 3 AVOCATS']) : ''); },
  // 19 ans : AG à la fac, mégaphone
  fac(t, lt) { hideAll(); sold.visible = false;
    put(m19, FAC.steps, 0, 0, 0).pose([[0, 'walk'], [W('mégaphone') - .3, 'shout'], [W('taxe') - .1, 'armsUp']], t).setFace('shout', t);
    crowdAt(fac, [[FAC.x - 7, 3.5, Math.PI - .3], [FAC.x - 4, 5, Math.PI - .15], [FAC.x - 1, 4, Math.PI], [FAC.x + 2, 5.2, Math.PI], [FAC.x + 5, 4, Math.PI + .15], [FAC.x + 7.5, 3.4, Math.PI + .3]], i => i % 2 ? 'cheer' : 'armsUp', t, 'shout');
    K.cuts([[0, (l, k) => K.drone(V(FAC.x + 10, 12, 26), V(FAC.x + 6, 10.5, 23), V(FAC.x, 5, -8), V(FAC.x, 4.5, -6), k, 58)],
            [rel('l\'héritage', 2, 'fac'), (l, k) => K.orbit(m19, 'full', .35, .15, k, { h: 'eye', dist: 1.15 })]], lt, dur('fac'));
    return K.ageBadge(t, r0('fac'), 830, 620, 19)
      + (on(t, W('vol'), W('vol') + 2.2) ? K.stamp(t, W('vol'), 490, 530, '« C\'EST DU VOL ! »', K.C.red, -4, 54) : ''); },
  // le soir : il rentre dans la Twingo offerte par mamie
  twingo(t, lt) { hideAll(); twingo.visible = true;
    put(m19k, { x: TX + .8, z: 3.6, ry: .2 }).pose([[0, 'walk'], [W('offerte') - .1, 'wave'], [W('chut', 3) - .1, 'idle']], t).setFace(t < W('chut', 3) - .1 ? 'happy' : 'shh', t);
    put(mamie, { x: TX - 3.4, z: 3.2, ry: .5 }).pose([[0, 'wave']], t).setFace('happy', t);
    K.cuts([[0, (l, k) => K.drone(V(TX - 1, 9, 24), V(TX - .5, 8.6, 22.5), V(TX - 1, 2.6, 3.5), V(TX - 1, 2.6, 3.8), k, 58)],
            [rel('offerte', 0, 'twingo'), (l, k) => K.push(m19k, 'full', k, { h: 'eye', yaw: -.35 })]], lt, dur('twingo'));
    return K.ageBadge(t, r0('twingo'), 830, 620, 19)
      + (on(t, W('offerte'), W('offerte') + 1.6) ? K.card(t, W('offerte'), 490, 1400, 560, ['🎁 PAYÉE PAR MAMIE']) : ''); },
  // 23 ans : Noël, « rentier parasite » à tonton Bernard ; mamie lui glisse 200 €
  noel(t, lt) { hideAll(); twingo.visible = false;
    put(bernard, HOME.table[0]).pose([[0, 'sit'], [W('parasite') - .1, 'sitTalk']], t).setFace(t < W('parasite') - .1 ? 'smile' : 'shock', t);
    const cash = t >= W('glisse') - .2;
    put(cash ? mamieM : mamie, cash ? { x: HOME.x + 9.2, z: -1.4, ry: .9 } : HOME.table[2]).pose(cash ? 'present' : 'sit', t).setFace('smile', t);
    put(m23, { x: HOME.x + 11, z: -.6, ry: cash ? -1.4 : -.9 }).pose([[0, 'talk'], [W('rentier') - .1, 'point'], [W('glisse') - .1, 'idle'], [W('prend') - .1, 'proud']], t).setFace(cash ? 'smug' : 'angry', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x + 5, 6.5, 10), V(HOME.x + 5.3, 6.4, 9.6), V(HOME.x + 8.5, 3, -3.5), V(HOME.x + 8.5, 3, -3.3), k, 60)],
            [rel('parasite', 0, 'noel'), (l, k) => K.push(m23, 'medium', k, { h: 'eye', yaw: .35 })],
            [rel('mamie', 3, 'noel'), (l, k) => K.drone(V(HOME.x + 8, 6, 9), V(HOME.x + 8.3, 5.8, 8.6), V(HOME.x + 10, 3, -1.5), V(HOME.x + 10, 3, -1.3), k, 58)]], lt, dur('noel'));
    return K.ageBadge(t, r0('noel'), 830, 620, 23)
      + (on(t, W('parasite'), W('parasite') + 2) ? K.stamp(t, W('parasite'), 490, 530, '« PARASITE ! »', K.C.red, -5, 56) : '')
      + (on(t, W('deux'), W('deux') + 2.3) ? K.card(t, W('deux'), 490, 1400, 520, ['💶 200 € DE MAMIE']) : ''); },
  // 28 ans : studio gratuit chez mamie, tweet, pétition
  studio(t, lt) { hideAll();
    put(m28, ROOM.mic, 0, 0, 0).pose([[0, 'typing'], [W('douze') - .1, 'cheer'], [W('pétition') - .1, 'present']], t).setFace(t < W('douze') - .1 ? 'smug' : 'happy', t);
    K.cuts([[0, (l, k) => K.push(m28, 'wide', k, { h: 'high', fov: 56 })],
            [rel('douze', 0, 'studio'), (l, k) => K.push(m28, 'medium', k, { h: 'eye', yaw: .35 })],
            [rel('pétition', 0, 'studio'), (l, k) => K.push(m28, 'full', k, { h: 'eye', yaw: -.3 })]], lt, dur('studio'));
    return K.ageBadge(t, r0('studio'), 830, 620, 28)
      + (on(t, W('douze'), W('douze') + 2.2) ? K.card(t, W('douze'), 490, 1400, 520, ['❤️ 12 000 LIKES']) : ''); },
  // 33 ans : donation, trois avocats, sociétés écrans, faux bail au nom du chat
  avocats(t, lt) { hideAll();
    put(m33, { x: CAB.x - 1.6, z: 3, ry: .25 }).pose([[0, 'think'], [W('découvre') - .1, 'scared'], [W('trois', 1) - .1, 'proud']], t).setFace(t < W('trois', 1) - .1 ? 'shock' : 'smug', t);
    if (t >= W('trois', 1) - .2) crowdAt(laws, [[CAB.x + 1.2, 2.6, -.3], [CAB.x + 3, 1.6, -.35], [CAB.x + 4.8, 2.8, -.45]], i => i === 0 ? 'present' : 'cross', t, 'smug');
    K.cuts([[0, (l, k) => K.drone(V(CAB.x + .5, 7.5, 15.6), V(CAB.x + .3, 7.3, 15.3), V(CAB.x + 1, 3.4, 1.5), V(CAB.x + 1, 3.4, 1.7), k, 62)],
            [rel('découvre', 0, 'avocats'), (l, k) => K.push(m33, 'full', k, { h: 'eye', yaw: .2 })],
            [rel('trois', 1, 'avocats'), (l, k) => K.drone(V(CAB.x + 1.5, 6, 15.6), V(CAB.x + 1.3, 5.9, 15.3), V(CAB.x + 1.6, 3.2, 2), V(CAB.x + 1.6, 3.2, 2), k, 62)]], lt, dur('avocats'));
    return K.ageBadge(t, r0('avocats'), 830, 620, 33)
      + (on(t, W('faux'), W('faux') + 2.4) ? K.card(t, W('faux'), 490, 1400, 540, ['🐱 BAIL : LE CHAT']) : ''); },
  // la chute : chez le notaire, la taxe à 100 % de sa propre pétition
  notaire(t, lt) { hideAll();
    put(m33, { x: NOT.x - 1.8, z: 3.2, ry: .45 }).pose([[0, 'idle'], [W('marché') - .1, 'scared'], [W('hurle', 1) - .1, 'shout'], [W('chut', 6) - .1, 'idle']], t)
      .setFace(t < W('marché') - .1 ? 'smug' : t < W('hurle', 1) - .1 ? 'shock' : t < W('chut', 6) - .1 ? 'shout' : 'shh', t);
    put(notaire, { x: NOT.x + 1.8, z: 2.8, ry: -.45 }).pose([[0, 'idle'], [W('relit') - .2, 'present'], [W('hurle', 1) - .1, 'laugh']], t).setFace(t < W('hurle', 1) - .1 ? 'smug' : 'laugh', t);
    K.cuts([[0, (l, k) => K.drone(V(NOT.x + .5, 7.5, 15.6), V(NOT.x + .3, 7.3, 15.3), V(NOT.x, 3.4, 1.5), V(NOT.x, 3.4, 1.7), k, 62)],
            [rel('relit', 0, 'notaire'), (l, k) => K.push(notaire, 'medium', k, { h: 'eye', yaw: -.25 })],
            [rel('hurle', 1, 'notaire'), (l, k) => K.push(m33, 'medium', k, { h: 'eye', yaw: .2 })],
            [rel('chut', 6, 'notaire'), (l, k) => K.push(m33, 'close', k, { h: 'eye', yaw: .1 })]], lt, dur('notaire'));
    return K.ageBadge(t, r0('notaire'), 830, 620, 33)
      + (on(t, W('nouvelle'), W('nouvelle') + 2.2) ? K.stamp(t, W('nouvelle'), 490, 530, 'TAXE : 100 %', K.C.red, -5, 56) : '')
      + (on(t, W('vol', 1), W('vol', 1) + 1.8) ? K.stamp(t, W('vol', 1) - .1, 490, 530, '« C\'EST DU VOL ! »', K.C.red, -3, 48) : ''); },
  // fin : retour devant la maison de mamie, la pancarte est barrée « TAXÉE 100 % »
  fin(t, lt) { hideAll(); sold.visible = true;
    put(m33s, { x: BX - 1.4, z: 3.8, ry: .1 }).pose('cry', t).setFace('cry', t);
    put(mamie, { x: BX + 1.6, z: 3.6, ry: -.4 }).pose('laugh', t).setFace('laugh', t);
    K.drone(V(BX - 3, 8, 17), V(BX - 3, 10, 19.4), V(BX - 3, 2.6, 2), V(BX - 3, 2.6, 2), lt / dur('fin'), 60);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'golden', fac: 'day', twingo: 'dusk', noel: 'interior', studio: 'interior', avocats: 'interior', notaire: 'interior', fin: 'dusk' };
K.start({ scenes: SC, moods: MOODS });
