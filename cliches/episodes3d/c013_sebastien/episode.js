// Épisode 13 : « Sébastien : "Tous voleurs !"… et il fraude le fisc » (« apolitique » / anti-système)
import * as K from './toon3d.js';
const { P, V } = K;
window.EP_TITLE = ['SÉBASTIEN : « TOUS VOLEURS ! »', '… ET IL FRAUDE LE FISC'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // overlay visible between a and b (2,5 s max)

// ---- décors ----
K.sky('day');
const STREET = K.SETS.street(0);
const HOME = K.SETS.home(1000, { tvText: ['DIRECT', 'LE DÉPUTÉ', 'PARLE'] });
const MAIRIE = K.SETS.fac(2000, { title: 'MAIRIE', banners: ['KERMESSE', 'DE LA MAIRIE'] });
const VILLA = K.SETS.villa(3000, { gate: false });

// tag sur la mairie
const tag = K.panel(K.scene, 7, 1.6, ['TOUS DES VOLEURS'], { bg: 'none', fg: '#e5322d' }); tag.position.set(2000 - 1.8, 3.6, -9.3);
// stand de la kermesse avec sa caisse
K.F.table(2000 + 8, 3.5, 5, 2.4, 2.4, 0xf4f1ea, { cloth: 0xff6fa8 });
const caisse = new K.THREE.Group(); K.box(caisse, 1.3, .6, .9, 0x2457c9, 0, .3, 0, { round: .06 }); K.box(caisse, 1.1, .1, .7, 0xF5CD30, 0, .62, 0); caisse.position.set(2000 + 8, 2.55, 3.5); K.scene.add(caisse);
const cpan = K.panel(K.scene, 3.4, .8, ['CAISSE'], { bg: '#ffffff', fg: '#2457c9' }); cpan.position.set(2000 + 8, 1.6, 4.75);

// garage (x 5000) : sol béton, murs, voiture sur cales, établi
const GX = 5000;
K.plane(K.STATIC, 500, 500, P.grass, GX, 0, 0);
K.plane(K.STATIC, 34, 30, K.mat(0xbdbdbd, { map: 'concrete' }), GX, .02, -2, { map: true, tile: 4 });
K.box(K.STATIC, 34, 10, .4, 0xd8d2c4, GX, 5, -16, { cast: false });
for (const s of [-1, 1]) K.box(K.STATIC, .4, 10, 28, 0xd8d2c4, GX + s * 17, 5, -2, { cast: false });
K.box(K.STATIC, 34.8, .5, 28, 0x8a8a8a, GX, 10.2, -2, { cast: false });
const gsign = K.panel(K.scene, 12, 1.8, ['GARAGE SÉB'], { bg: '#F5CD30', fg: '#111111' }); gsign.position.set(GX, 8, -15.7);
const cash = K.panel(K.scene, 6, 1.3, ['PAIEMENT : LIQUIDE'], { bg: '#ffffff', fg: '#e5322d' }); cash.position.set(GX + 7, 5.6, -15.7);
K.F.car(GX - 6, -6, .35, 0xc4281c);
K.F.shelf(GX - 16.2, -10, Math.PI / 2, { w: 4.5, seed: 6 });
K.F.desk(GX + 7, -12.4, 0, { w: 7, c: 0x8a6a4a });
for (let i = 0; i < 4; i++) K.box(K.STATIC, .9, .5, .9, 0x555555, GX - 12 + i * 1.6, .25, -14);
K.F.hills(GX, 0, { r: 170, seed: 6 });
K.lamp(GX, 8.5, -6, 0xfff1dc, 40, 26);

// la boîte à chaussures (fermée / ouverte pleine de billets)
function shoebox() { const G = new K.THREE.Group(); K.box(G, 1.8, .8, 1.1, 0xc98a4a, 0, .4, 0, { round: .04 });
  const lid = new K.THREE.Group(); K.box(lid, 1.9, .14, 1.2, 0xe0a060, 0, 0, .6); lid.position.set(0, .85, -.6); G.add(lid);
  const bills = new K.THREE.Group(); for (let i = 0; i < 9; i++) K.box(bills, .6, .12, .32, i % 3 ? 0x6fbf6a : 0x9a7ad0, -.55 + (i % 3) * .55, .86 + (i % 2) * .06, -.3 + Math.floor(i / 3) * .3, { ry: (i % 4) * .2 }); G.add(bills);
  G.userData.set = open => { lid.rotation.x = open ? -1.9 : 0; bills.visible = open; }; G.userData.set(true); K.scene.add(G); return G; }
const box1 = shoebox(); box1.position.set(GX + 6, 2.72, -12.2);
const box2 = shoebox(); box2.position.set(3000 - 11, 0, 3.2); box2.scale.setScalar(1.4);
// piscine : panneau « ABRI DE JARDIN »
const abri = K.panel(K.scene, 5.4, 1.3, ['ABRI DE JARDIN'], { bg: '#ffffff', fg: '#2f6a3a' }); abri.position.set(3000 + 10.5, 2.6, 3.2); abri.rotation.y = -.4;
K.cyl(K.STATIC, .15, .15, 2.4, 0x555555, 3000 + 10.5, 1.2, 3.1, { seg: 6 });

// ---- personnages ----
const base = { hat: 'cap', hatColor: 0xc4281c, beard: 0x4a3a2a, skin: P.skin };
const s18 = K.avatar({ hat: 'cap', hatColor: 0x222222, outfit: 'hoodie', shirt: 0x333333, pants: 0x3a5a8a, shoes: 0xffffff, prop: 'sign:TOUS DES VOLEURS', face: 'angry' });
const s18b = K.avatar({ hat: 'cap', hatColor: 0x222222, outfit: 'hoodie', shirt: 0x333333, pants: 0x3a5a8a, shoes: 0xffffff, prop: 'money', face: 'grin' });
const s25 = K.avatar({ ...base, outfit: 'jacket', shirt: 0x2457c9, pants: 0x2457c9, shoes: 0x333333, print: 'GARAGE SÉB', printColor: '#F5CD30', prop: 'money', face: 'smug' });
const sHook = K.avatar({ ...base, outfit: 'jacket', shirt: 0x2457c9, pants: 0x2457c9, shoes: 0x333333, print: 'GARAGE SÉB', printColor: '#F5CD30', prop: 'sign:TOUS DES VOLEURS', face: 'angry' });
const s32 = K.avatar({ ...base, outfit: 'tee', shirt: 0xe05a4a, print: 'ANTI-SYSTÈME', printColor: '#ffffff', pants: 0x3a3a3a, prop: 'money', face: 'angry' });
const s40 = K.avatar({ ...base, hat: 'cap', outfit: 'tee', shirt: 0xf5cd30, pants: 0x3a5a8a, glasses: 'sun', face: 'smug' });
const tong = { ...base, outfit: 'tee', shirt: 0xffffff, print: 'HONNÊTE', printColor: '#e5322d', pants: 0x6fc3ff, shoes: 0xd9a066, glasses: 'sun' };
const s45 = K.avatar({ ...tong, prop: 'phone', face: 'shout' });
const s45b = K.avatar({ ...tong, glasses: false, face: 'smile' });
const ctrl = K.avatar({ outfit: 'suit', shirt: 0x2a3550, tie: 0x8a8a8a, pants: 0x2a3550, shoes: 0x111111, hat: 'bald', glasses: true, skin: P.skin2, prop: 'briefcase', face: 'flat' });
const famille = K.crowd(4, 1000, 0, 3, { hats: ['bald', 'long', 'curly', 'hair'], seed: 13, props: ['glass', '', 'glass', ''] });
const kermesse = K.crowd(4, 2000, 0, 3, { hats: ['long', 'hair', 'party', 'bun'], seed: 37, outfits: ['dress', 'tee', 'tee', 'jacket'] });
const voisins = K.crowd(2, 0, 0, 3, { hats: ['curly', 'hair'], seed: 52, props: ['phone', 'phone'] });
const all = [s18, s18b, s25, sHook, s32, s40, s45, s45b, ctrl, ...famille, ...kermesse, ...voisins];
const hideAll = () => { all.forEach(a => a.hide(true)); box2.visible = false; };
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const crowdAt = (arr, x0, z0, dx, dz, ry, pose, t, face) => arr.forEach((v, i) => v.hide(false).at(x0 + i * dx, z0 + (i % 2) * dz, ry).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t));
const TW = (pt, kind, k, o = {}) => { const [p1, l1, f] = K.frame(pt, kind, { ...o, dist: (o.dist ?? 1) * 1.12 }); const [p2, l2] = K.frame(pt, kind, { ...o, dist: (o.dist ?? 1) * .97 }); K.drone(p1, p2, l1, l2, k, f); };
const BENCH = { x: GX + 3.4, z: -9.6, ry: .25 };

const SC = {
  // ouverture : au garage, pancarte « TOUS DES VOLEURS » et boîte à chaussures pleine de billets
  hook(t, lt) { hideAll(); box1.userData.set(true);
    put(sHook, BENCH).pose([[0, 'shout'], [W('lui') - .1, 'present'], [W('comment') - .1, 'shrug']], t).setFace(t < W('lui') - .1 ? 'shout' : t < W('comment') - .1 ? 'smug' : 'grin', t);
    K.cuts([[0, (l, k) => K.push(sHook, 'full', k, { h: 'eye', side: .35, fov: 55, dx: 1.2 })],
            [W('lui') - .1, (l, k) => K.move(sHook, 'full', 'medium', k, { h: 'high', side: .6, dx: 1.6 }, { h: 'eye', side: .55, dx: 1.6 })],
            [W('chut') - .1, (l, k) => K.push(sHook, 'medium', k, { h: 'eye', side: .2, dx: .8 })],
            [W('comment') - .1, (l, k) => K.drone(V(GX + 9, 8, 5), V(GX + 7, 7.5, 4), V(BENCH.x, 2.5, BENCH.z), V(BENCH.x + 1, 2.5, BENCH.z), k, 58)]], lt, dur('hook'));
    return on(t, W('fraude'), W('chut') - .05) ? K.stamp(t, W('fraude'), 490, 530, 'ZÉRO FACTURE', K.C.red, -4, 56) : ''; },
  // 18 ans : il tague la mairie, puis pique la caisse de la kermesse
  mairie(t, lt) { hideAll(); const vol = t >= W('soir') - .1; caisse.visible = !(t >= W('caisse') + .3);
    crowdAt(kermesse, 2000 + 4, 7, 3.2, 1, -.2, i => i % 2 ? 'clap' : 'talk', t, 'happy');
    if (!vol) put(s18, MAIRIE.square, -2, -3.5, -.2).pose([[0, 'walk'], [W('tague') - .1, 'armsUp']], t).setFace('angry', t);
    else put(s18b, { x: 2000 + 8, z: 6, ry: Math.PI - .3 }).pose([[0, 'idle'], [W('caisse') - .1, 'run']], t).setFace(t < W('caisse') ? 'smug' : 'grin', t);
    K.cuts([[0, (l, k) => K.drone(V(2010, 12, 28), V(2004, 9, 22), V(2000, 5, -8), V(1999, 4, -4), k, 58)],
            [rel('tague', 0, 'mairie'), (l, k) => K.orbit(s18, 'full', .5, .3, k, { h: 'eye', dist: 1.1 })],
            [rel('soir', 0, 'mairie'), (l, k) => K.drone(V(2016, 7, 17), V(2014, 6.5, 15), V(2008, 2.5, 4), V(2008, 2.5, 4.5), k, 56)],
            [rel('caisse', 0, 'mairie'), (l, k) => K.push(s18b, 'full', k, { h: 'eye', side: .3 })]], lt, dur('mairie'));
    return K.ageBadge(t, r0('mairie'), 830, 620, 18)
      + (on(t, W('caisse'), W('caisse') + 2.4) ? K.card(t, W('caisse'), 490, 1400, 520, ['💰 LA CAISSE…']) : ''); },
  // 25 ans : il ouvre son garage, jamais de facture
  garage(t, lt) { hideAll(); box1.userData.set(t >= W('liquide') - .1);
    put(s25, { x: GX + 2.5, z: -7.5, ry: .3 }).pose([[0, 'present'], [W('règle') - .1, 'point'], [W('liquide') - .1, 'proud']], t).setFace(t < W('règle') ? 'happy' : 'smug', t);
    K.cuts([[0, (l, k) => K.drone(V(GX + 6, 12, 22), V(GX + 3, 10, 18), V(GX + 2, 3, -9), V(GX + 3, 3, -8), k, 58)],
            [rel('règle', 0, 'garage'), (l, k) => K.orbit(s25, 'full', .3, .1, k, { h: 'eye' })],
            [rel('liquide', 0, 'garage'), (l, k) => K.orbit(s25, 'full', -.5, -.35, k, { h: 'high', dist: 1.3 })]], lt, dur('garage'));
    return K.ageBadge(t, r0('garage'), 830, 620, 25)
      + (on(t, W('facture'), W('facture') + 2.3) ? K.stamp(t, W('facture'), 490, 530, 'JAMAIS DE FACTURE', K.C.red, -4, 52) : ''); },
  // repas de famille : le député à la télé, « Escrocs ! », gigot payé en billets de 500
  famille(t, lt) { hideAll(); const shout = t >= W('hurle') - .1 && t < W('paie') - .1;
    famille.forEach((v, i) => put(v, HOME.table[[0, 1, 3, 5][i]]).pose(shout ? 'sit' : (i % 2 ? 'drink' : 'sitTalk'), t + i * .3).setFace(shout ? 'shock' : 'smile', t));
    put(s32, HOME.table[2]).pose(t < W('hurle') - .1 ? 'sitTalk' : shout ? 'shout' : 'present', t).setFace(t < W('hurle') - .1 ? 'flat' : shout ? 'shout' : 'smug', t);
    K.cuts([[0, (l, k) => K.drone(V(1010, 11, 12), V(1008, 10.5, 11), V(1006, 2.5, -4), V(1005, 2.5, -3.5), k, 58)],
            [rel('député', 0, 'famille'), (l, k) => K.drone(V(1006, 5.5, 2), V(1004, 5.3, 1.5), V(985, 3.6, -3), V(985, 3.4, -3), k, 50)],
            [rel('hurle', 0, 'famille'), (l, k) => K.push(s32, 'medium', k, { h: 'eye', yaw: .35 })],
            [rel('paie', 0, 'famille'), (l, k) => K.drone(V(1005, 10, 9), V(1006, 9.6, 8.5), V(1007, 2.5, -4), V(1007, 2.5, -4), k, 58)]], lt, dur('famille'));
    return K.ageBadge(t, r0('famille'), 830, 620, 32)
      + (on(t, W('billets'), W('billets') + 2.4) ? K.card(t, W('billets'), 490, 1400, 540, ['💶 BILLETS DE 500 €']) : ''); },
  // 40 ans : la piscine déclarée « abri de jardin »
  piscine(t, lt) { hideAll(); put(s40, { x: 3000 + 7, z: 4.5, ry: -.5 }).pose([[0, 'proud'], [W('déclarée') - .1, 'present'], [W('chut', 3) - .1, 'think']], t).setFace(t < W('chut', 3) - .1 ? 'smug' : 'shh', t);
    K.cuts([[0, (l, k) => K.drone(V(3014, 13, 26), V(3008, 10, 22), V(3001, 1, -2), V(3003, 1.5, 2), k, 58)],
            [rel('déclarée', 0, 'piscine'), (l, k) => K.orbit(s40, 'wide', -.3, -.55, k, { h: 'high', fov: 56, dx: 1.5 })],
            [rel('chut', 3, 'piscine'), (l, k) => K.push(s40, 'close', k, { h: 'eye', side: .1 })]], lt, dur('piscine'));
    return K.ageBadge(t, r0('piscine'), 830, 620, 40)
      + (on(t, W('abri'), W('abri') + 2.4) ? K.stamp(t, W('abri'), 490, 530, '« ABRI DE JARDIN »', K.C.red, -4, 52) : ''); },
  // 45 ans : il se filme en tongs, la boîte de billets derrière lui
  video(t, lt) { hideAll(); box2.visible = true; box2.userData.set(t >= W('ouverte') - .1 || t < W('derrière') - .1);
    put(s45, { x: 3000 - 9, z: 5.2, ry: .15 }).pose([[0, 'phone'], [W('politiques') - .1, 'shout'], [W('moi') - .1, 'proud'], [W('quatre') - .1, 'cheer']], t)
      .setFace(t < W('moi') - .1 ? 'shout' : t < W('quatre') - .1 ? 'smug' : 'happy', t);
    K.cuts([[0, (l, k) => K.orbit(s45, 'wide', .2, .4, k, { h: 'high', fov: 56 })],
            [rel('politiques', 0, 'video'), (l, k) => K.push(s45, 'medium', k, { h: 'eye', side: .15 })],
            [rel('derrière', 0, 'video'), (l, k) => K.orbit(s45, 'wide', -.15, -.3, k, { h: 'high', fov: 55 })],
            [rel('quatre', 0, 'video'), (l, k) => K.orbit(s45, 'full', -.3, -.1, k, { h: 'high', dist: 1.2 })]], lt, dur('video'));
    return K.ageBadge(t, r0('video'), 830, 620, 45)
      + (on(t, W('quatre'), W('quatre') + 2.4) ? K.stamp(t, W('quatre'), 490, 530, '4 MILLIONS DE VUES', K.C.red, -4, 52) : ''); },
  // le lendemain : le contrôleur des impôts sonne
  porte(t, lt) { hideAll(); const F0 = STREET.front;
    put(s45b, F0, -1.7, -1.2, .5).pose([[0, 'idle'], [W('bonjour') - .1, 'shrug'], [W('doit') - .1, 'shrug'], [W('hurle', 1) - .1, 'angry'], [W('sourit') - .1, 'cry']], t)
      .setFace(t < W('compté') - .1 ? 'smile' : t < W('hurle', 1) - .1 ? 'shock' : t < W('sourit') - .1 ? 'shout' : 'cry', t);
    put(ctrl, F0, 1.7, -1.2, -.5).pose([[0, 'walk'], [W('bonjour') - .1, 'talk'], [W('compté') - .1, 'present'], [W('sourit') - .1, 'cross']], t).setFace(t < W('sourit') - .1 ? 'flat' : 'smug', t);
    crowdAt(voisins, F0.x - 9, F0.z + .5, 2.4, .6, .5, t < W('hurle', 1) - .1 ? 'phone' : 'laugh', t, t < W('hurle', 1) - .1 ? 'smile' : 'laugh');
    K.cuts([[0, (l, k) => K.drone(V(-6, 12, 22), V(-3, 10, 19), V(0, 3, -4), V(0, 2.5, 1), k, 58)],
            [rel('bonjour', 0, 'porte'), (l, k) => TW({ x: 0, z: 2, ry: 0 }, 'full', k, { h: 'high', dist: 1.05 })],
            [rel('sébastien', 3, 'porte'), (l, k) => K.push(s45b, 'medium', k, { h: 'eye', yaw: -.2 })],
            [rel('hurle', 1, 'porte'), (l, k) => TW({ x: 0, z: 2, ry: .15 }, 'full', k, { h: 'high', dist: 1.05 })],
            [rel('sourit', 0, 'porte'), (l, k) => K.push(ctrl, 'close', k, { h: 'eye', yaw: .3 })],
            [rel('chut', 6, 'porte'), (l, k) => K.push(s45b, 'medium', k, { h: 'eye', yaw: -.3, dist: 1.2 })]], lt, dur('porte'));
    return on(t, W('doit'), W('doit') + 2.4) ? K.card(t, W('doit'), 490, 1400, 560, ['🧾 À PAYER : 180 000 €']) : ''; },
  fin(t, lt) { hideAll(); const F0 = STREET.front;
    put(s45b, F0, -1.7, -1.2, .5).pose('facepalm', t).setFace('cry', t); put(ctrl, F0, 1.7, -1.2, -.5).pose('cross', t).setFace('smug', t);
    crowdAt(voisins, F0.x - 9, F0.z + .5, 2.4, .6, .5, 'laugh', t, 'laugh');
    K.drone(V(6, 10, 19), V(-3, 9, 18), V(0, 2.5, 2), V(0, 2.5, 2), lt / dur('fin'), 58);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'interior', mairie: 'day', garage: 'interior', famille: 'interior', piscine: 'golden', video: 'golden', porte: 'day', fin: 'day' };
K.start({ scenes: SC, moods: MOODS });
