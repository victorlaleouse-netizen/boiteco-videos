// Épisode 26 : « Gilles crache sur les écrans… et scrolle 9 h par jour » (réac)
import * as K from './toon3d.js';
const { V, THREE, F } = K;
window.EP_TITLE = ['GILLES CRACHE SUR LES ÉCRANS', '… ET SCROLLE 9 H PAR JOUR'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/’/g, '\'').replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => Math.max(0, W(k, i) - r0(n) - .1);
const on = (t, a, b) => t >= a && t < b;   // surcouche visible entre a et b (2,5 s max)

// ---- décors ----
K.sky('day');
const ST = K.SETS.street(0);
const HOME = K.SETS.home(1000, { tvText: ['JT 20 H', 'LES ÉCRANS TUENT'] });
const BED = K.SETS.bedroom(1100, { night: true, wall: 0x2a3358 });

// ===== la commode et SON tiroir (dans la salle à manger, contre le mur du fond)
const CMX = HOME.x + 3.6, CMZ = -11.2;
K.box(K.STATIC, 3.6, 2.4, 1.5, 0x7a4e2e, CMX, 1.2, CMZ, { round: .05 });
K.box(K.STATIC, 3.2, .6, .1, 0x6a4026, CMX, .7, CMZ + .76);
K.box(K.STATIC, 3.9, .15, 1.7, 0x5a3a22, CMX, 2.45, CMZ);
const DRAWER = new THREE.Group(); K.scene.add(DRAWER);
K.box(DRAWER, 3.2, .7, 1.4, 0x8a5a36, 0, 0, 0, { round: .03 });
K.box(DRAWER, .9, .14, .18, 0xd8c070, 0, 0, .76);
DRAWER.position.set(CMX, 1.7, CMZ + .1);
const DPHONE = new THREE.Group(); DRAWER.add(DPHONE); K.box(DPHONE, .5, .06, .9, 0x222222, 0, .4, 0); K.box(DPHONE, .42, .02, .78, K.SCREEN || 0x6fc3ff, 0, .44, 0, { cast: false });
const drawer = (open, ph = false) => { DRAWER.position.z = CMZ + .1 + open * 1.1; DPHONE.visible = ph; };
{ const p = K.panel(K.STATIC, 2.2, .8, ['LE TIROIR'], { bg: '#f4f1ea', fg: '#7a4e2e', border: '#7a4e2e' }); p.position.set(CMX, 3.4, CMZ - .3); }

// ===== le bâton (le même au début et à la fin)
const STICK = new THREE.Group(); K.scene.add(STICK);
K.box(STICK, .2, .2, 3.4, 0x8a6a3a, 0, 0, 0, { round: .08 }); K.box(STICK, .14, .14, .9, 0x7a5a2a, .3, 0, .9, { round: .06 });
const stick = (x, y, z, rx = 0, ry = 0, rz = 0) => { STICK.visible = true; STICK.position.set(x, y, z); STICK.rotation.set(rx, ry, rz); };

// ===== l'abribus « ZÉRO ÉCRAN » (trottoir nord)
const AX = ST.x + 29.5, AZ = 1.2;
K.box(K.STATIC, 6.4, .25, 2.6, 0x3a3f4a, AX, 4.3, AZ);
for (const s of [-1, 1]) K.box(K.STATIC, .2, 4.2, .2, 0x3a3f4a, AX + s * 3, 2.1, AZ - 1.1);
K.box(K.STATIC, 6, 3.4, .1, K.GLASS, AX, 2.3, AZ - 1.15, { cast: false });
K.box(K.STATIC, 4, .25, .8, 0x6a6f7a, AX, 1, AZ - .6);
{ const p = K.panel(K.STATIC, 1.6, .7, ['BUS 12'], { bg: '#2457c9', fg: '#ffffff' }); p.position.set(AX + 3, 4.9, AZ); }
const POSTER = K.panel(null, 2.8, 3.2, ['ZÉRO', 'ÉCRAN !', 'c\'était', 'mieux avant'], { bg: '#ffffff', fg: '#c4281c', border: '#c4281c' }); K.scene.add(POSTER);
POSTER.position.set(AX - 1.2, 2.5, AZ - 1.05);

// ===== chambre : réveil « 4:00 » et le commentaire en majuscules
const CLOCK = K.panel(null, 2.6, 1.2, ['04:00'], { bg: '#111111', fg: '#ff4f4f' }); K.scene.add(CLOCK); CLOCK.position.set(BED.x - 2, 4.2, -10.6);
const COMMENT = K.panel(null, 6.8, 2.8, ['C\'ÉTAIT MIEUX', 'AVANT !!! 😡'], { bg: '#ffffff', fg: '#c4281c', border: '#c4281c' }); K.scene.add(COMMENT); COMMENT.position.set(BED.x - 5.5, 7.2, -10.5);
const CATV = K.panel(null, 3.6, 4.4, ['VIDÉO', 'DE CHAT', '1 / ∞'], { bg: '#6fc3ff', fg: '#ffffff', border: '#ffffff' }); K.scene.add(CATV); CATV.position.set(BED.x + 4.5, 5.6, -10.4);
K.lamp(BED.x - 4, 6, -1, 0x9ad0ff, 6, 10);   // la lueur du téléphone

// ===== Noël : sapin et guirlande dans la salle à manger
F.tree(HOME.x + 12.5, 8, .55);
F.bunting(V(HOME.x + 2, 8.4, -12.4), V(HOME.x + 13, 8.4, -12.4), { seed: 6 });
F.balloons(HOME.x + 14, .2, 9, { seed: 3 });

// ---- personnages ----
const g45O = { outfit: 'polo', shirt: 0x8a6a4a, pants: 0x4a4f5a, shoes: 0x3a2a1a, hat: 'hair', hairColor: 0x5a3a22, beard: 0x5a3a22 };
const g45 = K.avatar({ ...g45O, face: 'angry' });
const g45p = K.avatar({ ...g45O, prop: 'phone', face: 'smug' });
const chl15 = K.avatar({ outfit: 'hoodie', shirt: 0xe7a9b8, pants: 0x2a3a6a, shoes: 0xf4f1ea, hat: 'long', hairColor: 0x6a4a2a, prop: 'phone', scale: .8, face: 'happy' });
const chl15n = K.avatar({ outfit: 'hoodie', shirt: 0xe7a9b8, pants: 0x2a3a6a, shoes: 0xf4f1ea, hat: 'long', hairColor: 0x6a4a2a, scale: .8, face: 'sad' });
const g55 = K.avatar({ outfit: 'jacket', shirt: 0x7a5a3a, pants: 0x4a4f5a, shoes: 0x2a2a2a, hat: 'cap', hatColor: 0x3a4a2a, beard: 0x7a6a5a, prop: 'sign:ZÉRO|ÉCRAN', face: 'shout' });
const passants = K.crowd(5, AX - 6, 4.6, 2.8, { hats: ['hair', 'long', 'cap', 'bun', 'curly'], props: ['phone', 'phone', 'phone', 'phone', 'phone'], face: 'flat' });
const g62O = { outfit: 'jacket', shirt: 0x8a8f98, pants: 0x5a4a3a, shoes: 0x2a2a2a, hat: 'hair', hairColor: 0xa8a8a8, beard: 0xa8a8a8, glasses: 'round' };
const g62 = K.avatar({ ...g62O, face: 'smug' });
const chl30O = { outfit: 'dress', shirt: 0x2fa89a, shoes: 0x2a2a2a, hat: 'long', hairColor: 0x6a4a2a };
const chl30p = K.avatar({ ...chl30O, prop: 'phone', face: 'smile' });
const chl30 = K.avatar({ ...chl30O, face: 'smug' });
const gPyO = { outfit: 'tee', shirt: 0x6a8ac8, print: 'MIEUX AVANT', printColor: '#ffffff', pants: 0x6a8ac8, shoes: 0x8a5a3a, hat: 'hair', hairColor: 0xb8b8b8, beard: 0xb8b8b8, glasses: 'round' };
const gN = K.avatar({ ...gPyO, prop: 'phone', face: 'laugh' });
const g64O = { outfit: 'jacket', shirt: 0x9a3a3a, pants: 0x5a4a3a, shoes: 0x2a2a2a, hat: 'hair', hairColor: 0xc8c8c8, beard: 0xc8c8c8, glasses: 'round' };
const g64p = K.avatar({ ...g64O, prop: 'phone', face: 'shout' });
const g64 = K.avatar({ ...g64O, face: 'angry' });
const famille = K.crowd(3, HOME.x + 7, -.2, 2.2, { hats: ['party', 'party', 'party'], face: 'smile' });
const all = [g45, g45p, chl15, chl15n, g55, ...passants, g62, chl30p, chl30, gN, g64p, g64, ...famille];
const hideAll = () => { all.forEach(a => a.hide(true)); POSTER.visible = false; CLOCK.visible = false; COMMENT.visible = false; CATV.visible = false; STICK.visible = false; drawer(0, false); };
const put = (av, x, z, ry = 0) => av.hide(false).at(x, z, ry);
const shot = (x, y, z, lx, ly, lz, k, fov = 56, d = [.6, 0, -.8]) => K.drone(V(x, y, z), V(x + d[0], y + d[1], z + d[2]), V(lx, ly, lz), V(lx + d[0] * .5, ly, lz), k, fov);
const living = (k, fov = 58) => shot(HOME.x - 3, 7.4, 10, HOME.x - 7, 3.2, -3, k, fov, [-.8, -.2, -.6]);
const dining = (k, fov = 58) => shot(HOME.x + 1, 9, 7, HOME.x + 7.5, 2.6, -6, k, fov, [.6, -.2, -.6]);
const side = (k, d = 1, fov = 54) => shot(HOME.x + 7 - 6 * d, 5.2, -7.6 + .3 * d, HOME.x + 7.6, 4, -7, k, fov, [.4, 0, .1]);
const room = (k, fov = 58) => shot(BED.x + 2, 6.4, 9, BED.x - 3, 3, -5, k, fov, [-.8, -.2, -.6]);

const SC = {
  // ouverture : Gilles, 64 ans, hurle contre les écrans… le téléphone à la main
  hook(t, lt) { hideAll();
    const L = HOME.living;
    const scroll = t >= W('aujourd\'hui') - .1;
    put(g64p, L.x, L.z - 1, .15).pose(scroll ? [[0, 'phone']] : [[0, 'shout'], [W('écrans') - .1, 'point']], t)
      .setFace(!scroll ? 'shout' : t < W('chut') - .1 ? 'happy' : t < W('comment') - .1 ? 'shh' : 'laugh', t);
    K.cuts([[0, (l, k) => living(k)],
            [W('chut') - .1, (l, k) => K.push(g64p, 'medium', k, { h: 'eye', yaw: .15 })],
            [W('comment') - .1, (l, k) => K.orbit(g64p, 'full', .3, .1, k, { h: 'eye' })]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 64); },
  // 45 ans : repas de famille, il confisque le portable de Chloé et l'enferme dans le tiroir
  repas(t, lt) { hideAll();
    const tb = HOME.table;
    const took = t >= W('confisque') + .2, locked = t >= W('tiroir') - .1;
    drawer(locked && t < W('tiroir') + 1.2 ? 1 : 0, locked && t < W('tiroir') + 1.2);
    put(took ? chl15n : chl15, tb[0].x, tb[0].z, 0).pose(took ? 'sit' : [[0, 'phone']], t);
    if (took) chl15n.pose('sit', t).setFace('sad', t); else chl15.setFace('happy', t);
    if (!took) put(g45, tb[1].x + .6, tb[1].z - 1.6, -.3).pose([[0, 'idle'], [W('confisque') - .3, 'point']], t).setFace('angry', t);
    else if (!locked) put(g45p, tb[1].x + .6, tb[1].z - 1.6, -.3).pose('present', t).setFace('smug', t);
    else put(g45, CMX + .4, CMZ + 2.6, -.2).pose([[0, 'idle'], [W('mon') - .1, 'shout'], [W('bâton') - .1, 'point']], t).setFace('shout', t);
    K.cuts([[0, (l, k) => dining(k)],
            [rel('tiroir', 0, 'repas'), (l, k) => K.push(g45, 'full', k, { h: 'high', yaw: -.35 })],
            [rel('bâton', 0, 'repas'), (l, k) => K.push(g45, 'medium', k, { h: 'eye', yaw: -.4 })]], lt, dur('repas'));
    return K.ageBadge(t, r0('repas'), 830, 620, 45)
      + (on(t, W('confisque'), W('confisque') + 2) ? K.stamp(t, W('confisque'), 490, 530, 'CONFISQUÉ !', K.C.red, -5, 56) : ''); },
  // 55 ans : les passants sont des zombies, « zéro écran » sur l'abribus
  rue(t, lt) { hideAll(); POSTER.visible = t >= W('colle') - .1;
    passants.forEach((a, i) => a.hide(false).at(AX - 9 + i * 2.6, 2.4 + (i % 2) * .9, .1 * (i - 2)).pose('phone', t + i * .3));
    put(g55, AX + 1.5, 2.6, -.4).pose([[0, 'point'], [W('zombies') - .1, 'shout'], [W('colle') - .1, 'proud']], t).setFace(t < W('colle') ? 'shout' : 'smug', t);
    K.cuts([[0, (l, k) => shot(AX - 2, 14, 20, AX - 2, 2.2, 1.5, k, 56, [-.8, -.2, -.6])],
            [rel('colle', 0, 'rue'), (l, k) => shot(AX + 1, 11, 15, AX, 2.4, 1, k, 52, [.6, -.2, -.5])]], lt, dur('rue'));
    return K.ageBadge(t, r0('rue'), 830, 620, 55)
      + (on(t, W('zombies'), W('zombies') + 1.8) ? K.stamp(t, W('zombies'), 490, 530, 'ZOMBIES !', K.C.red, -5, 56) : ''); },
  // 62 ans : Chloé lui offre un smartphone ; « gadget de crétin », direction le tiroir
  cadeau(t, lt) { hideAll();
    const thrown = t >= W('jette') - .1;
    drawer(thrown ? 1 : 0, thrown);
    put(thrown ? chl30 : chl30p, thrown ? CMX + 4 : HOME.living.x + 2.4, thrown ? CMZ + 3.4 : HOME.living.z - 1, thrown ? -.4 : -.5).pose(thrown ? 'facepalm' : 'present', t).setFace(thrown ? 'sad' : 'smile', t);
    put(g62, thrown ? CMX + .6 : HOME.living.x - 1.6, thrown ? CMZ + 2.6 : HOME.living.z - 1, thrown ? -.1 : .5).pose([[0, 'cross'], [W('gadget') - .1, 'shrug'], [W('jette') - .1, 'point']], t).setFace(t < W('gadget') - .1 ? 'flat' : 'smug', t);
    K.cuts([[0, (l, k) => living(k)],
            [rel('gadget', 0, 'cadeau'), (l, k) => K.push(g62, 'medium', k, { h: 'eye', yaw: .3 })],
            [rel('jette', 0, 'cadeau'), (l, k) => K.push(g62, 'full', k, { h: 'high', yaw: -.2 })]], lt, dur('cadeau'));
    return K.ageBadge(t, r0('cadeau'), 830, 620, 62)
      + (on(t, W('urgences'), W('urgences') + 2) ? K.card(t, W('urgences'), 490, 1400, 520, ['📱 « URGENCES »']) : ''); },
  // une nuit : un chat tombe d'un canapé, deuxième vidéo, troisième… 4 h du matin
  nuit(t, lt) { hideAll(); CATV.visible = t >= W('chat') - .1; CLOCK.visible = t >= W('quatre') - .2;
    const b = BED.bed; gN.sitY = .45;
    put(gN, b.x - 1.5, b.z, Math.PI / 2 - .5).pose([[0, 'sit'], [W('rit') - .1, 'laugh'], [W('deuxième') - .1, 'sit']], t)
      .setFace(t < W('chat') ? 'flat' : t < W('chut', 3) - .1 ? 'laugh' : 'shh', t);
    K.cuts([[0, (l, k) => room(k)],
            [rel('rit', 0, 'nuit'), (l, k) => K.push(gN, 'full', k, { h: 'eye', yaw: .2 })],
            [rel('quatre', 0, 'nuit'), (l, k) => room(.6 + k * .4, 56)],
            [rel('chut', 3, 'nuit'), (l, k) => K.push(gN, 'medium', k, { h: 'eye', yaw: .1 })]], lt, dur('nuit'));
    return K.ageBadge(t, r0('nuit'), 830, 620, 62)
      + (on(t, W('chat'), W('chat') + 2.2) ? K.card(t, W('chat'), 490, 1400, 500, ['🐱 CHAT QUI TOMBE']) : ''); },
  // 64 ans : neuf heures d'écran par jour, batterie externe, « C'ÉTAIT MIEUX AVANT » sous chaque vidéo de chat
  accro(t, lt) { hideAll(); COMMENT.visible = t >= W('majuscules') - .2; CATV.visible = true;
    const dk = BED.desk;
    put(gN, BED.x - 1, -2.5, .2).pose([[0, 'phone'], [W('majuscules') - .2, 'typing'], [W('c\'était', 1) - .1, 'shout']], t)
      .setFace(t < W('majuscules') - .2 ? 'happy' : 'shout', t);
    K.cuts([[0, (l, k) => room(k)],
            [rel('batterie', 0, 'accro'), (l, k) => K.orbit(gN, 'full', -.3, -.1, k, { h: 'eye' })],
            [rel('majuscules', 0, 'accro'), (l, k) => shot(BED.x - 3, 5.2, 9, BED.x - 4.5, 4.6, -8, k, 58, [.6, 0, -.4])]], lt, dur('accro'));
    return K.ageBadge(t, r0('accro'), 830, 620, 64)
      + (on(t, W('neuf', 1), W('neuf', 1) + 2.2) ? K.card(t, W('neuf', 1), 490, 1400, 520, ['9 H D\'ÉCRAN/JOUR']) : '')
      + (on(t, W('batterie'), W('batterie') + 2) ? K.stamp(t, W('batterie'), 490, 530, '🔋 BATTERIE AUX WC', K.C.red, -4, 48) : ''); },
  // la chute : Noël, Chloé l'enferme dans le tiroir et lui tend un bâton
  noel(t, lt) { hideAll();
    const tb = HOME.table;
    famille.forEach((a, i) => a.hide(false).at(...(i === 0 ? [tb[0].x, tb[0].z, 0] : i === 1 ? [HOME.x + 12, -8.6, -.4] : [HOME.x + 13, -1, -1.2])).pose('sit', t + i * .3).setFace(t < W('hurle', 1) ? 'smile' : 'shock', t));
    const taken = t >= W('prend') + .1, locked = t >= W('l\'enferme', 1) - .1, given = t >= W('tend') - .1;
    drawer(locked && !given ? 1 : 0, locked && !given);
    if (!taken) put(g64p, tb[1].x, tb[1].z, 0).pose('sit', t).setFace('happy', t);
    else if (t < W('hurle', 1) - .1) put(g64, tb[1].x, tb[1].z, 0).pose('sit', t).setFace(given ? 'shock' : 'worried', t);
    else put(g64, tb[1].x, tb[1].z - 1.3, 0).pose([[0, 'shout'], [W('chut', 6) - .1, 'cry']], t).setFace(t < W('chut', 6) - .1 ? 'shout' : 'shh', t);
    if (!taken) put(chl30, HOME.x + 11.8, -6.4, -.7).pose('cross', t).setFace('flat', t);
    else if (!given) put(chl30p, CMX + .4, CMZ + 2.6, 0).pose('point', t).setFace('smug', t);
    else { put(chl30, HOME.x + 11.8, -6.4, -.9).pose('present', t).setFace('smug', t); stick(HOME.x + 10.6, 2.6, -6, .2, -1.2, .5); }
    K.cuts([[0, (l, k) => dining(k)],
            [rel('l\'enferme', 1, 'noel'), (l, k) => shot(HOME.x + 1, 5.5, 0, CMX + .3, 3.2, -10, k, 54, [.3, 0, -.4])],
            [rel('tend', 0, 'noel'), (l, k) => shot(HOME.x + 9.4, 5.6, 5, HOME.x + 9.4, 3.8, -6.5, k, 64, [-.3, 0, -.4])],
            [rel('hurle', 1, 'noel'), (l, k) => shot(HOME.x + 7, 5.4, 3, HOME.x + 7, 4.2, -7, k, 56, [-.2, 0, -.4])],
            [rel('chut', 6, 'noel'), (l, k) => shot(HOME.x + 7, 5.2, 1, HOME.x + 7, 4.6, -7, k, 42, [-.2, 0, -.3])]], lt, dur('noel'));
    return K.ageBadge(t, r0('noel'), 830, 620, 64)
      + (on(t, W('papa'), W('papa') + 2) ? K.card(t, W('papa'), 490, 1400, 520, ['JOUE DEHORS !']) : ''); },
  // fin : retour à l'image d'ouverture, le salon… avec un bâton à la place du téléphone
  fin(t, lt) { hideAll();
    const L = HOME.living;
    put(g64, L.x, L.z - 1, .15).pose('cry', t).setFace('cry', t); stick(L.x + 1.4, 3, L.z - .2, .5, .3, .9);
    living(lt / dur('fin'));
    return K.ageBadge(t, r0('fin'), 830, 620, 64)
      + (on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''); },
};
const MOODS = { hook: 'interior', repas: 'interior', rue: 'day', cadeau: 'interior', nuit: 'night', accro: 'night', noel: 'interior', fin: 'interior' };
K.start({ scenes: SC, moods: MOODS });
