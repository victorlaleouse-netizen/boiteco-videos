// Épisode 14 : « Nathan déteste les proprios… il loue un placard 900 € » (extrême gauche)
import * as K from './toon3d.js';
const { P, V } = K;
window.EP_TITLE = ['NATHAN DÉTESTE LES PROPRIOS', '… IL LOUE UN PLACARD 900 €'];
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
const HOME = K.SETS.home(1000, { wall: 0xf1e6d2, tvText: ['APPART', '80 M²', 'CENTRE'] });
const FAC = K.SETS.fac(2000, { title: 'FAC DE SOCIOLOGIE', banners: ['LA PROPRIÉTÉ', "C'EST LE VOL"] });

// porte de Nathan (maison x 0) : l'affiche « NATHAN PARASITE » apparaît à la fin
const affiche = K.panel(K.scene, 4.6, 1.3, ['NATHAN PARASITE'], { bg: '#ffffff', fg: '#e5322d' }); affiche.position.set(0, 3.4, -3.75);
// maison du pote (x -15) : panneau « VENDU »
const vendu = K.panel(K.scene, 3.6, 1.2, ['VENDU'], { bg: '#e5322d', fg: '#ffffff' }); vendu.position.set(-15 + 3.5, 1.9, -1.2);
K.cyl(K.STATIC, .1, .1, 1.6, 0x555555, -15 + 3.5, .8, -1.3, { seg: 6 });

// le placard sous l'escalier (x 5000) : couloir d'immeuble, escalier, réduit avec un matelas
const GX = 5000;
K.plane(K.STATIC, 500, 500, P.grass, GX, 0, 0);
K.plane(K.STATIC, 30, 26, K.mat(0xb9b2a6, { map: 'tiles' }), GX, .02, -2, { map: true, tile: 3 });
K.box(K.STATIC, 30, 11, .4, 0xd9cdb4, GX, 5.5, -12, { cast: false });
for (const s of [-1, 1]) K.box(K.STATIC, .4, 11, 22, 0xd9cdb4, GX + s * 15, 5.5, -1, { cast: false });
K.box(K.STATIC, 30.8, .5, 22, 0xeeeeee, GX, 11.2, -1, { cast: false });
for (let i = 0; i < 11; i++) { // marches qui montent de gauche à droite, au-dessus du placard
  K.box(K.STATIC, 1.2, .35, 3.4, 0x8a5a36, GX - 6 + i * 1.2, .6 + i * .85, -9.6);
  K.box(K.STATIC, .15, .85, 3.4, 0x6a4a32, GX - 6.55 + i * 1.2, .2 + i * .85, -9.6, { cast: false }); }
K.box(K.STATIC, 13.4, .3, .3, 0x5a3a22, GX - .1, 5.3, -7.8, { rz: Math.atan2(.85, 1.2), cast: false }); // rampe
// le réduit : murs latéraux + fond, matelas, ampoule nue
K.box(K.STATIC, .3, 3.6, 3.4, 0xe8dcc0, GX - 2.2, 1.8, -9.6); K.box(K.STATIC, .3, 6, 3.4, 0xe8dcc0, GX + 2.4, 3, -9.6);
K.box(K.STATIC, 4.6, 6, .3, 0xcfc2a4, GX + .1, 3, -11.3, { cast: false });
K.box(K.STATIC, 3.8, .45, 2.6, 0xf4f1ea, GX + .1, .25, -9.6, { round: .15 }); K.box(K.STATIC, 1.2, .35, .8, 0xffffff, GX - 1.1, .65, -9.6, { round: .12 });
K.cyl(K.STATIC, .03, .03, 1, 0x222222, GX + .6, 4.6, -9.8, { seg: 4 }); K.ball(K.STATIC, .22, K.BULB, GX + .6, 4, -9.8);
K.lamp(GX + .6, 3.8, -9, 0xffe2b0, 18, 8); K.lamp(GX, 9, 2, 0xfff1dc, 35, 26);
const cosy = K.panel(K.scene, 4.2, 1.1, ['STUDIO COSY'], { bg: '#F5CD30', fg: '#111111' }); cosy.position.set(GX - 5, 3.2, -11.1);
K.F.plant(GX + 12, -10, 1); K.F.bin(GX + 9, -10.5, 0x555555);

// ---- personnages ----
const militant = { outfit: 'hoodie', shirt: 0xc4281c, pants: 0x333333, shoes: 0xffffff, hat: 'beanie', hatColor: 0x222222, print: 'PROPRIÉTÉ = VOL', printColor: '#ffffff' };
const n19 = K.avatar({ ...militant, prop: 'megaphone', face: 'shout' });
const n19b = K.avatar({ ...militant, prop: 'phone', face: 'smug' });
const papa = K.avatar({ outfit: 'suit', shirt: 0x2a3550, tie: 0xc4281c, pants: 0x2a3550, shoes: 0x111111, hat: 'bald', glasses: true, prop: 'money', face: 'smile' });
const n23 = K.avatar({ outfit: 'tee', shirt: 0x333333, print: 'ANTI-PROPRIO', printColor: '#e5322d', pants: 0x3a5a8a, hat: 'beanie', hatColor: 0xc4281c, prop: 'phone', face: 'angry' });
const pote = K.avatar({ outfit: 'tee', shirt: 0x6fc3ff, pants: 0x3a3a3a, hat: 'curly', hairColor: 0x3a2a1a, skin: P.skin2, prop: 'sign:MON STUDIO !', face: 'happy' });
const n27 = K.avatar({ outfit: 'tee', shirt: 0x333333, print: 'ANTI-PROPRIO', printColor: '#e5322d', pants: 0x3a5a8a, hat: 'hair', hairColor: 0x3a2a1a, beard: 0x3a2a1a, face: 'happy' });
const mamie = K.avatar({ outfit: 'dress', shirt: 0x9a7ad0, hat: 'bun', hairColor: 0xdddddd, glasses: true, prop: 'sign:MON APPART → NATHAN', face: 'smile' });
const proprio = { outfit: 'polo', shirt: 0xf4f1ea, vest: 0x2a3550, pants: 0xc9b48f, shoes: 0x5a3a2a, hat: 'hair', hairColor: 0x3a2a1a, beard: 0x3a2a1a, glasses: 'sun' };
const n32 = K.avatar({ ...proprio, prop: 'briefcase', face: 'smug' });
const nHook = K.avatar({ ...proprio, vest: 0, print: 'PROPRIO = PARASITE', printColor: '#e5322d', prop: 'sign:À LOUER : 900 €', face: 'smug' });
const n35 = K.avatar({ ...proprio, prop: 'sign:À LOUER : 900 €', face: 'angry' });
const n35red = K.avatar({ ...proprio, glasses: false, skin: 0xe0503a, face: 'shout' });
const etu = K.avatar({ ...militant, hat: 'curly', hairColor: 0x2a1a10, skin: P.skin2, prop: 'megaphone', face: 'shout' });
const locataire = K.avatar({ outfit: 'hoodie', shirt: 0x7a7a7a, pants: 0x333333, hat: 'hair', hairColor: 0x6a4a2a, prop: 'mug', face: 'worried' });
const fac = K.crowd(5, 2000, 0, 3, { hats: ['beanie', 'long', 'curly', 'mohawk', 'bun'], seed: 14, outfits: ['hoodie', 'tee', 'hoodie', 'tee', 'jacket'] });
const file = K.crowd(5, 0, 0, 3, { hats: ['hair', 'long', 'cap', 'curly', 'bun'], seed: 41, props: ['phone', '', 'mug', 'phone', ''], outfits: ['jacket', 'dress', 'hoodie', 'tee', 'jacket'] });
const voisins = K.crowd(3, 0, 0, 3, { hats: ['curly', 'hair', 'long'], seed: 52, props: ['phone', 'phone', ''] });
const all = [n19, n19b, papa, n23, pote, n27, mamie, n32, nHook, n35, n35red, etu, locataire, ...fac, ...file, ...voisins];
const hideAll = () => { all.forEach(a => a.hide(true)); affiche.visible = false; };
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const crowdAt = (arr, x0, z0, dx, dz, ry, pose, t, face) => arr.forEach((v, i) => v.hide(false).at(x0 + i * dx, z0 + (i % 2) * dz, ry).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t));
const F0 = STREET.front;

const SC = {
  // ouverture : Nathan, tee « PROPRIO = PARASITE », pancarte « À LOUER : 900 € » devant chez lui
  hook(t, lt) { hideAll();
    put(nHook, F0, 0, -.6, 0).pose([[0, 'idle'], [W('aujourd\'hui') - .1, 'present'], [W('comment') - .1, 'shrug']], t)
      .setFace(t < W('aujourd\'hui') - .1 ? 'shout' : t < W('chut') - .1 ? 'smug' : t < W('comment') - .1 ? 'shh' : 'grin', t);
    K.cuts([[0, (l, k) => K.drone(V(1.5, 5.2, 13), V(1.1, 4.9, 11.8), V(0, 2.6, 2.4), V(0, 2.6, 2.6), k, 56)],
            [W('aujourd\'hui') - .1, (l, k) => K.drone(V(-2.5, 7.5, 14), V(-2, 7.2, 13.2), V(0, 2.2, 2.4), V(0, 2.2, 2.6), k, 56)],
            [W('chut') - .1, (l, k) => K.push(nHook, 'full', k, { h: 'eye', yaw: -.15, dist: 1.1 })],
            [W('comment') - .1, (l, k) => K.drone(V(-1, 11, 17.5), V(-.5, 10, 16), V(0, 3, -4), V(0, 2.5, 1), k, 58)]], lt, dur('hook'));
    return ''; },
  // 19 ans : il occupe l'amphi avec son mégaphone
  fac(t, lt) { hideAll();
    put(n19, FAC.steps, 0, 0, 0).pose([[0, 'walk'], [W('mégaphone') - .3, 'shout']], t).setFace('shout', t);
    crowdAt(fac, 2000 - 6, 4, 3, 1, Math.PI, i => i % 2 ? 'cheer' : 'clap', t, 'happy');
    K.cuts([[0, (l, k) => K.drone(V(2012, 12, 26), V(2006, 10, 22), V(2000, 5, -8), V(2000, 4, -5), k, 58)],
            [rel('propriété', 0, 'fac'), (l, k) => K.orbit(n19, 'full', .35, .15, k, { h: 'eye', dist: 1.1 })]], lt, dur('fac'));
    return K.ageBadge(t, r0('fac'), 830, 620, 19)
      + (on(t, W('propriété'), W('propriété') + 2.3) ? K.stamp(t, W('propriété'), 490, 530, 'PROPRIÉTÉ = VOL', K.C.red, -4, 56) : ''); },
  // le soir : son 80 m² en plein centre, payé par papa
  appart(t, lt) { hideAll(); const p = t >= W('acheté') - .2;
    put(n19b, HOME.sofa[1]).pose('sit', t).setFace(p ? 'smug' : 'happy', t);
    if (p) put(papa, { x: 1000 - 3.5, z: -4.5, ry: -.6 }).pose('present', t).setFace('smile', t);
    K.cuts([[0, (l, k) => K.drone(V(1006, 10, 12), V(1002, 9.5, 11), V(1000 - 7, 2.5, -6), V(1000 - 6, 2.5, -5), k, 58)],
            [rel('acheté', 0, 'appart'), (l, k) => K.orbit(n19b, 'full', -.25, -.05, k, { h: 'high', dist: 1.35 })]], lt, dur('appart'));
    return on(t, W('acheté'), W('chut', 3) - .05) ? K.card(t, W('acheté'), 490, 1400, 520, ['🏠 PAYÉ PAR PAPA']) : ''; },
  // 23 ans : son pote achète un studio, Nathan le traite de traître et le bloque
  pote(t, lt) { hideAll();
    put(pote, { x: -15 + 1.5, z: 2.4, ry: .25 }).pose([[0, 'cheer'], [W('traite') - .1, 'shrug']], t).setFace(t < W('traite') - .1 ? 'happy' : 'sad', t);
    put(n23, { x: -15 + 6.5, z: 3.6, ry: -.7 }).pose([[0, 'walk'], [W('traite') - .2, 'point'], [W('bloque') - .1, 'phone']], t).setFace(t < W('bloque') - .1 ? 'angry' : 'smug', t);
    K.cuts([[0, (l, k) => K.drone(V(-6, 10, 17.5), V(-9, 9, 16), V(-12, 3, -2), V(-11, 2.5, 1), k, 58)],
            [rel('traite', 0, 'pote'), (l, k) => K.orbit(n23, 'full', -.5, -.3, k, { h: 'eye', dist: 1.3, dx: -1.5 })],
            [rel('bloque', 0, 'pote'), (l, k) => K.push(n23, 'medium', k, { h: 'eye', side: -.2 })]], lt, dur('pote'));
    return K.ageBadge(t, r0('pote'), 830, 620, 23)
      + (on(t, W('traître'), W('traître') + 2.3) ? K.stamp(t, W('traître'), 490, 530, 'TRAÎTRE DE CLASSE', K.C.red, -4, 52) : ''); },
  // 27 ans : mamie lui laisse son appart ; il promet de le donner… puis le coupe en trois
  mamie(t, lt) { hideAll(); const cut = t >= W('finalement') - .1;
    put(mamie, { x: 1000 - 9, z: -1.5, ry: .35 }).pose([[0, 'present'], [W('finalement') - .1, 'idle']], t).setFace(cut ? 'shock' : 'smile', t);
    put(n27, { x: 1000 - 4.5, z: -.5, ry: -.45 }).pose([[0, 'cheer'], [W('jure') - .1, 'proud'], [W('finalement') - .1, 'think']], t).setFace(t < W('jure') - .1 ? 'happy' : !cut ? 'smile' : 'smug', t);
    K.cuts([[0, (l, k) => K.drone(V(1000 - 4, 9, 13), V(1000 - 5, 8.5, 12), V(1000 - 7, 2.5, -1.5), V(1000 - 6.8, 2.5, -1), k, 58)],
            [rel('jure', 0, 'mamie'), (l, k) => K.orbit(n27, 'full', -.3, -.15, k, { h: 'eye', dist: 1.3, dx: -1.5 })],
            [rel('finalement', 0, 'mamie'), (l, k) => K.orbit(n27, 'full', -.45, -.3, k, { h: 'high', dist: 1.4 })]], lt, dur('mamie'));
    return K.ageBadge(t, r0('mamie'), 830, 620, 27)
      + (on(t, W('appartement'), W('appartement') + 2.4) ? K.card(t, W('appartement'), 490, 1400, 540, ['🔑 APPART DE MAMIE']) : ''); },
  // le placard sous l'escalier : « studio cosy, proche transports », 900 €, sans fenêtre
  placard(t, lt) { hideAll();
    put(n27, { x: GX - 3.2, z: -5.2, ry: .45 }).pose([[0, 'present'], [W('neuf', 1) - .1, 'proud'], [W('sans') - .1, 'shrug']], t).setFace(t < W('sans') - .1 ? 'smug' : 'grin', t);
    put(locataire, { x: GX + 3, z: -4.8, ry: -.6 }).pose([[0, 'idle'], [W('sans') - .1, 'scared']], t).setFace(t < W('neuf', 1) - .1 ? 'worried' : 'shock', t);
    K.cuts([[0, (l, k) => K.drone(V(GX + 2, 8, 13), V(GX + 1, 7.5, 12), V(GX, 2.5, -8), V(GX, 2.5, -7.5), k, 60)],
            [rel('neuf', 1, 'placard'), (l, k) => K.drone(V(GX - 1, 5.5, 11), V(GX - .5, 5.2, 10), V(GX - .2, 2.6, -6), V(GX - .1, 2.6, -6), k, 60)],
            [rel('sans', 0, 'placard'), (l, k) => K.drone(V(GX + .5, 4.5, -2), V(GX + .3, 4, -3), V(GX + .1, 1.4, -9.6), V(GX + .1, 1.2, -9.6), k, 56)]], lt, dur('placard'));
    return (on(t, W('neuf', 1), W('sans') - .05) ? K.card(t, W('neuf', 1), 490, 1400, 560, ['🧹 STUDIO : 900 €']) : '')
      + (on(t, W('sans'), W('sans') + 2.3) ? K.stamp(t, W('sans'), 490, 530, 'SANS FENÊTRE', K.C.red, -4, 56) : ''); },
  // 32 ans : la file des candidats, fiches de paie, garants… et le chat
  casting(t, lt) { hideAll();
    put(n32, F0, -1.5, -1.2, .4).pose([[0, 'cross'], [W('exige') - .1, 'point'], [W('appelle') - .1, 'proud']], t).setFace(t < W('appelle') - .1 ? 'flat' : 'smug', t);
    crowdAt(file, F0.x + 2.5, F0.z + .2, 2.2, .5, -1.2, i => i % 2 ? 'phone' : 'idle', t, t < W('chat') - .1 ? 'worried' : 'shock');
    K.cuts([[0, (l, k) => K.drone(V(-6, 10, 17.5), V(-3, 9.5, 16), V(3, 3, 0), V(3, 2.5, 2), k, 58)],
            [rel('exige', 0, 'casting'), (l, k) => K.orbit(n32, 'full', .5, .3, k, { h: 'eye', dist: 1.2, dx: 1.5 })],
            [rel('appelle', 0, 'casting'), (l, k) => K.orbit(n32, 'wide', -.2, -.05, k, { h: 'high', fov: 56 })]], lt, dur('casting'));
    return K.ageBadge(t, r0('casting'), 830, 620, 32)
      + (on(t, W('fiches'), W('fiches') + 2.4) ? K.card(t, W('fiches'), 490, 1400, 540, ['📄 3 FICHES DE PAIE']) : ''); },
  // 35 ans : son locataire, mégaphone, ne paie plus ; affiche « NATHAN PARASITE » ; Nathan rouge : « Sale gauchiste ! »
  chute(t, lt) { hideAll(); affiche.visible = t >= W('colle') - .1; const red = t >= W('rouge') - .1;
    put(etu, F0, 2.8, -2.2, -.4).pose([[0, 'shout'], [W('colle') - .1, 'point'], [W('rouge') - .1, 'cheer']], t).setFace(t < W('rouge') - .1 ? 'shout' : 'laugh', t);
    if (!red) put(n35, F0, -3.5, .4, .5).pose([[0, 'walk'], [W('payer') - .1, 'shock'], [W('colle') - .1, 'angry']], t).setFace(t < W('payer') - .1 ? 'smug' : 'shock', t);
    else put(n35red, F0, -3.5, .4, .5).pose([[0, 'angry'], [W('sale') - .1, 'shout']], t).setFace(t < W('chut', 6) - .1 ? 'shout' : 'angry', t);
    crowdAt(voisins, F0.x - 10, F0.z + .5, 2.4, .6, .6, t < W('rouge') - .1 ? 'phone' : 'laugh', t, t < W('rouge') - .1 ? 'smile' : 'laugh');
    K.cuts([[0, (l, k) => K.drone(V(-5, 11, 17.5), V(-2, 10, 16), V(0, 3, -4), V(0, 2.5, 1), k, 58)],
            [rel('propriété', 1, 'chute'), (l, k) => K.orbit(etu, 'full', -.3, -.1, k, { h: 'eye', dist: 1.2 })],
            [rel('colle', 0, 'chute'), (l, k) => K.drone(V(5, 10.5, 11), V(4.5, 10.2, 10.4), V(0, 3, -3.8), V(0, 3.2, -3.8), k, 56)],
            [rel('nathan', 4, 'chute'), (l, k) => K.drone(V(1, 7.5, 18), V(.5, 7.2, 17), V(-3, 3, 3.2), V(-3, 3, 3.2), k, 56)],
            [rel('sale', 0, 'chute'), (l, k) => K.push(n35red, 'close', k, { h: 'eye', yaw: .3 })],
            [rel('chut', 6, 'chute'), (l, k) => K.push(n35red, 'medium', k, { h: 'eye', yaw: .2, dist: 1.2 })]], lt, dur('chute'));
    return (t < W('colle') ? K.ageBadge(t, r0('chute'), 830, 620, 35) : '')
      + (on(t, W('sale'), W('chut', 6) - .05) ? K.stamp(t, W('sale'), 490, 530, 'SALE GAUCHISTE !', K.C.red, -4, 54) : ''); },
  fin(t, lt) { hideAll(); affiche.visible = true;
    put(n35red, F0, -3.5, .4, .5).pose('facepalm', t).setFace('angry', t);
    put(etu, F0, 2.8, -2.2, -.4).pose('shout', t).setFace('shout', t);
    crowdAt(voisins, F0.x - 10, F0.z + .5, 2.4, .6, .6, 'laugh', t, 'laugh');
    K.drone(V(6, 10, 19), V(-3, 9, 18), V(0, 2.5, 0), V(0, 2.5, 0), lt / dur('fin'), 58);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'golden', fac: 'day', appart: 'interior', pote: 'day', mamie: 'interior', placard: 'interior', casting: 'day', chute: 'dusk', fin: 'dusk' };
K.start({ scenes: SC, moods: MOODS });
