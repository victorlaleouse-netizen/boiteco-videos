// Épisode 15 : « Franck déteste les immigrés… et finit immigré en Espagne » (extrême droite)
import * as K from './toon3d.js';
const { P, V } = K;
window.EP_TITLE = ['FRANCK DÉTESTE LES IMMIGRÉS', '… ET FINIT IMMIGRÉ EN ESPAGNE'];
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
const HOME = K.SETS.home(1000, { wall: 0xf1e6d2, tvText: ['CHAÎNE INFO', 'EN CONTINU'] });
const VX = 3000;
const VILLA = K.SETS.villa(VX, { gate: false });

// l'abribus et l'affiche de Franck (3 fautes en 4 mots), reste en place pour la scène du départ
const AB = 7;
K.box(K.STATIC, 6, 3.6, .15, K.mat(0xbfe3ff, { t: .35, r: .1 }), AB, 1.8, 1.1, { cast: false });
K.box(K.STATIC, 6.6, .25, 2.4, 0x2b2b2b, AB, 3.7, 2);
for (const s of [-1, 1]) K.box(K.STATIC, .15, 3.7, .15, 0x2b2b2b, AB + s * 3.1, 1.85, 1.1);
K.box(K.STATIC, 4.4, .2, .7, 0x555555, AB, .9, 1.6);
const poster = K.panel(K.scene, 3.4, 2.2, ['PARL FRANSÉ', 'OU DÉGAJE !'], { bg: '#ffffff', fg: '#1a2a6c', border: '#c4281c' }); poster.position.set(AB, 2.2, 1.22);

// Alicante : drapeau espagnol, panneaux de la résidence, boules de pétanque
const flagX = VX + 5, flagZ = -5;
K.cyl(K.STATIC, .1, .1, 7, 0xdddddd, flagX, 3.5, flagZ, { seg: 8 });
K.box(K.STATIC, 3, .55, .08, 0xc60b1e, flagX + 1.55, 6.45, flagZ, { cast: false });
K.box(K.STATIC, 3, .9, .08, 0xffc400, flagX + 1.55, 5.75, flagZ, { cast: false });
K.box(K.STATIC, 3, .55, .08, 0xc60b1e, flagX + 1.55, 5.05, flagZ, { cast: false });
const bienv = K.panel(K.scene, 12, 1.5, ['BIENVENIDOS A ALICANTE'], { bg: '#ffc400', fg: '#c60b1e' }); bienv.position.set(VX, 9.6, -10.85);
const resid = K.panel(K.scene, 9, 1.3, ['RÉSIDENCE 100 % FRANÇAISE'], { bg: '#ffffff', fg: '#1a2a6c', border: '#c4281c' }); resid.position.set(VX - 4, 13.6, -12.4);
for (const [dx, dz, c] of [[-4, 8.5, 0x9a9a9a], [-3.2, 9.3, 0x9a9a9a], [-2.4, 8.2, 0x9a9a9a], [-1.2, 8.9, 0xc4281c]]) K.ball(K.STATIC, dx === -1.2 ? .14 : .32, c, VX + dx, dx === -1.2 ? .14 : .32, dz);

// la pancarte de jardin de Franck à Alicante
K.box(K.STATIC, .15, 3.2, .15, 0x8a5a36, VX - 1, 1.6, 3.3);
const jardin = K.panel(K.scene, 4.2, 2, ['PARLE FRANÇAIS', 'OU DÉGAGE !'], { bg: '#ffffff', fg: '#1a2a6c', border: '#c4281c' }); jardin.position.set(VX - 1, 3.4, 3.4);

// la mairie d'Alicante (x 6000) : guichet, drapeau, ticket d'attente
const MX = 6000;
K.plane(K.STATIC, 500, 500, P.grass, MX, 0, 0);
K.plane(K.STATIC, 30, 26, K.mat(0xd9cbb0, { map: 'tiles' }), MX, .02, -2, { map: true, tile: 3 });
K.box(K.STATIC, 30, 11, .4, 0xf2e3c6, MX, 5.5, -12, { cast: false });
for (const s of [-1, 1]) K.box(K.STATIC, .4, 11, 22, 0xf2e3c6, MX + s * 15, 5.5, -1, { cast: false });
K.box(K.STATIC, 30.8, .5, 22, 0xeeeeee, MX, 11.2, -1, { cast: false });
K.box(K.STATIC, 30, 1.2, .5, 0xc9a56a, MX, .6, -11.7, { cast: false });
const ayto = K.panel(K.scene, 13, 1.7, ['AYUNTAMIENTO'], { bg: '#c60b1e', fg: '#ffc400' }); ayto.position.set(MX, 7.4, -11.7);
const turno = K.panel(K.scene, 3.6, 1.6, ['TURNO', '47'], { bg: '#111111', fg: '#ff5a4a' }); turno.position.set(MX + 8, 6, -11.7);
const ayudas = K.panel(K.scene, 5, 1.4, ['AYUDAS SOCIALES'], { bg: '#ffffff', fg: '#1a2a6c', border: '#999999' }); ayudas.position.set(MX - 7.5, 6, -11.7);
K.F.counter(MX, -3.2, 9);
K.cyl(K.STATIC, .1, .1, 7, 0xdddddd, MX + 11.5, 3.5, -9, { seg: 8 });
K.box(K.STATIC, 3, .55, .08, 0xc60b1e, MX + 10, 6.45, -9, { cast: false });
K.box(K.STATIC, 3, .9, .08, 0xffc400, MX + 10, 5.75, -9, { cast: false });
K.box(K.STATIC, 3, .55, .08, 0xc60b1e, MX + 10, 5.05, -9, { cast: false });
for (let i = 0; i < 4; i++) K.F.chair(MX - 12 + i * 1.8, 2, Math.PI / 2, 0x3a5a8a);
K.F.plant(MX - 13.5, -10, 1.2); K.F.plant(MX + 13.5, -10, 1.2);
K.lamp(MX, 9, -2, 0xfff4e0, 35, 28);
const reponse = K.panel(K.scene, 6.4, 1.9, ['HABLA ESPAÑOL', 'O VETE'], { bg: '#ffc400', fg: '#c60b1e', border: '#c60b1e' }); reponse.position.set(MX + 1, 1.5, -2.0);

// ---- personnages ----
const young = { outfit: 'jacket', shirt: 0x2f3b2a, pants: 0x2a2f3a, shoes: 0x111111, hat: 'hair', hairColor: 0x5a3a1a };
const f25 = K.avatar({ ...young, prop: 'sign:PARL FRANSÉ|OU DÉGAJE !', face: 'angry' });
const f30 = K.avatar({ outfit: 'polo', shirt: 0x1f3a7a, pants: 0xc9b48f, shoes: 0x5a3a2a, hat: 'hair', hairColor: 0x5a3a1a, beard: 0x5a3a1a, face: 'talk' });
const mamie = K.avatar({ outfit: 'dress', shirt: 0x2f6a3a, hat: 'bun', hairColor: 0xdddddd, glasses: true, face: 'smile' });
const cousin = K.avatar({ outfit: 'tee', shirt: 0xd04040, pants: 0x333333, hat: 'long', hairColor: 0x3a2a1a, face: 'flat' });
const old = { outfit: 'tee', shirt: 0xffffff, print: 'PARLE FRANÇAIS', printColor: '#1a2a6c', pants: 0xc9b48f, shoes: 0x5a3a2a, hat: 'bald', beard: 0xbbbbbb, glasses: 'sun' };
const f55 = K.avatar({ outfit: 'polo', shirt: 0x1f3a7a, pants: 0xc9b48f, shoes: 0x5a3a2a, hat: 'bald', beard: 0x9a9a9a, glasses: 'sun', prop: 'briefcase', face: 'grin' });
const fHook = K.avatar({ ...old, face: 'shout' });
const fCroiss = K.avatar({ ...old, prop: 'croissant', face: 'happy' });
const fBeer = K.avatar({ ...old, prop: 'glass', face: 'grin' });
const f60 = K.avatar({ ...old, glasses: false, face: 'angry' });
const emp = K.avatar({ outfit: 'jacket', shirt: 0x2a3550, pants: 0x2a3550, hat: 'long', hairColor: 0x1a1a1a, glasses: true, face: 'flat' });
const empSign = K.avatar({ outfit: 'jacket', shirt: 0x2a3550, pants: 0x2a3550, hat: 'long', hairColor: 0x1a1a1a, glasses: true, prop: 'sign:HABLA ESPAÑOL|O VETE', face: 'smug' });
const voisins = K.crowd(3, VX, 0, 3, { hats: ['cap', 'bald', 'hair'], seed: 15, props: ['glass', 'croissant', ''], outfits: ['tee', 'polo', 'tee'] });
const file = K.crowd(3, MX, 0, 3, { hats: ['long', 'curly', 'hair'], seed: 61, props: ['phone', '', 'phone'], outfits: ['dress', 'jacket', 'hoodie'] });
const all = [f25, f30, mamie, cousin, f55, fHook, fCroiss, fBeer, f60, emp, empSign, ...voisins, ...file];
const hideAll = () => { all.forEach(a => a.hide(true)); reponse.visible = false; };
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const crowdAt = (arr, x0, z0, dx, dz, ry, pose, t, face) => arr.forEach((v, i) => v.hide(false).at(x0 + i * dx, z0 + (i % 2) * dz, ry).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .37).setFace(face, t));
const F0 = STREET.front;
const gratin = K.box(K.scene, 1.4, .35, 1, 0xe0a040, 1000 + 7, 2.95, -3.4, { round: .1 }); // le gratin de mamie

const SC = {
  // ouverture : Franck à Alicante, pancarte « PARLE FRANÇAIS OU DÉGAGE » sous le drapeau espagnol
  hook(t, lt) { hideAll();
    put(fHook, { x: VX + 2.4, z: 5.2, ry: -.15 }).pose([[0, 'idle'], [W('aujourd\'hui') - .1, 'present'], [W('comment') - .1, 'idle']], t)
      .setFace(t < W('aujourd\'hui') - .1 ? 'shout' : t < W('chut') - .1 ? 'worried' : t < W('comment') - .1 ? 'shh' : 'angry', t);
    K.cuts([[0, (l, k) => K.drone(V(VX + .8, 5.5, 17.5), V(VX + .7, 5.3, 16.7), V(VX + .6, 3.6, -1), V(VX + .6, 3.6, -.5), k, 58)],
            [W('aujourd\'hui') - .1, (l, k) => K.drone(V(VX - 3, 8.5, 18), V(VX - 2.5, 8.2, 17.2), V(VX + 2, 4.2, -4), V(VX + 2, 4, -3), k, 58)],
            [W('chut') - .1, (l, k) => K.push(fHook, 'full', k, { h: 'eye', yaw: -.15, dist: 1.1 })],
            [W('comment') - .1, (l, k) => K.drone(V(VX + 1, 10, 21), V(VX + 1.5, 9.5, 19.5), V(VX + 2, 3.5, -5), V(VX + 2, 3, -2), k, 58)]], lt, dur('hook'));
    return ''; },
  // 25 ans : il colle ses affiches sur l'abribus
  affiches(t, lt) { hideAll();
    put(f25, { x: AB - 4.2, z: 2.9, ry: .45 }).pose([[0, 'walk'], [W('parle', 1) - .2, 'shout'], [W('fautes') - .1, 'proud']], t).setFace(t < W('fautes') - .1 ? 'shout' : 'smug', t);
    K.cuts([[0, (l, k) => K.drone(V(AB - 2, 9, 17), V(AB - 1, 8.5, 16), V(AB - 2, 2.6, 1.5), V(AB - 1.8, 2.5, 2), k, 58)],
            [rel('fautes', 0, 'affiches'), (l, k) => K.drone(V(AB + 1, 7.5, 12.5), V(AB + .8, 7.2, 12), V(AB - 2, 2.4, 1.8), V(AB - 1.9, 2.4, 1.8), k, 56)]], lt, dur('affiches'));
    return K.ageBadge(t, r0('affiches'), 830, 620, 25)
      + (on(t, W('fautes'), W('fautes') + 2.4) ? K.card(t, W('fautes'), 490, 1400, 560, ['✍️ 3 FAUTES, 4 MOTS']) : ''); },
  // 30 ans, repas de Noël : « les étrangers viennent pour les aides » ; mamie, arrivée du Portugal, ressert du gratin
  noel(t, lt) { hideAll(); gratin.visible = true;
    put(f30, HOME.table[1]).pose([[0, 'sitTalk'], [W('aides') - .1, 'sitTalk']], t).setFace(t < W('mamie') - .1 ? 'talk' : 'flat', t);
    put(cousin, HOME.table[0]).pose('sit', t).setFace(t < W('mamie') - .1 ? 'flat' : 'smug', t);
    put(mamie, { x: 1000 + 10.6, z: -3.2, ry: -1.1 }).pose([[0, 'idle'], [W('mamie') - .1, 'present']], t).setFace('smile', t);
    K.cuts([[0, (l, k) => K.drone(V(1000 + 6, 8.5, 9), V(1000 + 6.5, 8, 8.4), V(1000 + 7.5, 2.4, -4), V(1000 + 7.6, 2.4, -3.8), k, 58)],
            [rel('mamie', 0, 'noel'), (l, k) => K.orbit(mamie, 'full', -.35, -.15, k, { h: 'eye', dist: 1.25, dx: -1.5 })]], lt, dur('noel'));
    return K.ageBadge(t, r0('noel'), 830, 620, 30)
      + (on(t, W('portugal'), W('portugal') + 2.4) ? K.card(t, W('portugal'), 490, 1400, 520, ['👵 MAMIE IMMIGRÉE']) : ''); },
  // 55 ans : bière à 1 €, retraite moins taxée, il part… pour les aides
  depart(t, lt) { hideAll(); gratin.visible = false;
    put(f55, F0, -1, .2, .35).pose([[0, 'phone'], [W('part') - .1, 'walk'], [W('chut', 3) - .1, 'idle']], t).setFace(t < W('part') - .1 ? 'happy' : t < W('chut', 3) - .1 ? 'grin' : 'shh', t);
    K.cuts([[0, (l, k) => K.drone(V(-6, 9.5, 18), V(-5, 9, 17), V(1, 2.6, 1), V(1, 2.5, 2), k, 58)],
            [rel('part', 0, 'depart'), (l, k) => K.orbit(f55, 'full', .4, .2, k, { h: 'eye', dist: 1.2 })],
            [rel('chut', 3, 'depart'), (l, k) => K.push(f55, 'medium', k, { h: 'eye', yaw: .1, dist: 1.1 })]], lt, dur('depart'));
    return K.ageBadge(t, r0('depart'), 830, 620, 55)
      + (on(t, W('bière'), W('bière') + 2.3) ? K.card(t, W('bière'), 490, 1400, 460, ['🍺 BIÈRE : 1 €']) : '')
      + (on(t, W('aides', 1), W('chut', 3) - .05) ? K.stamp(t, W('aides', 1), 490, 530, 'POUR LES AIDES', K.C.red, -4, 56) : ''); },
  // Alicante : résidence 100 % française, croissants surgelés, pétanque ; un seul mot appris : « cerveza »
  alicante(t, lt) { hideAll(); const beer = t >= W('cerveza') - .15;
    put(beer ? fBeer : fCroiss, { x: VX - 4.5, z: 7.6, ry: .35 }).pose(beer ? 'drink' : [[0, 'idle'], [W('pétanque') - .1, 'laugh']], t).setFace(beer ? 'grin' : 'happy', t);
    crowdAt(voisins, VX - 1.5, 4.6, 2.6, .5, -.35, i => i === 1 ? 'laugh' : 'idle', t, 'happy');
    K.cuts([[0, (l, k) => K.drone(V(VX + 2, 11, 24), V(VX + 1, 10.5, 23), V(VX - 3, 4, -4), V(VX - 3.5, 3.5, -2), k, 58)],
            [rel('croissants', 0, 'alicante'), (l, k) => K.drone(V(VX - 6, 8, 20), V(VX - 5, 7.6, 19), V(VX - 2, 2.8, 5), V(VX - 2, 2.8, 5.5), k, 56)],
            [rel('cerveza', 0, 'alicante'), (l, k) => K.push(fBeer, 'medium', k, { h: 'eye', yaw: .15, dist: 1.15 })]], lt, dur('alicante'));
    return (on(t, W('résidence'), W('résidence') + 2.4) ? K.card(t, W('résidence'), 490, 1400, 520, ['🥐 100 % FRANÇAIS']) : '')
      + (on(t, W('cerveza'), W('cerveza') + 2.2) ? K.stamp(t, W('cerveza'), 490, 530, '« CERVEZA »', K.C.red, -4, 56) : ''); },
  // 60 ans : la mairie, l'aide au chauffage, en français, très fort
  mairie(t, lt) { hideAll();
    put(emp, { x: MX + 2.5, z: -5.4, ry: .8 }).pose('idle', t).setFace(t < W('fort') - .1 ? 'flat' : 'worried', t);
    put(f60, { x: MX + 6, z: -.2, ry: -1.4 }).pose([[0, 'walk'], [W('réclamer') - .1, 'point'], [W('français', 2) - .1, 'shout']], t).setFace(t < W('français', 2) - .1 ? 'angry' : 'shout', t);
    crowdAt(file, MX - 12, 2.6, 1.8, 0, Math.PI / 2, 'sit', t, t < W('fort') - .1 ? 'flat' : 'shock');
    K.cuts([[0, (l, k) => K.drone(V(MX + 3, 8, 15), V(MX + 3.5, 7.5, 14), V(MX + 4, 3, -3), V(MX + 4.5, 2.8, -2), k, 58)],
            [rel('français', 2, 'mairie'), (l, k) => K.drone(V(MX + 1.5, 5, 9), V(MX + 1.8, 4.9, 8.5), V(MX + 5, 3.2, -1), V(MX + 5, 3.2, -.8), k, 56)]], lt, dur('mairie'));
    return K.ageBadge(t, r0('mairie'), 830, 620, 60)
      + (on(t, W('chauffage'), W('chauffage') + 2.3) ? K.card(t, W('chauffage'), 490, 1400, 560, ['🔥 AIDE AU CHAUFFAGE']) : ''); },
  // la chute : l'employée lui ressort sa propre pancarte, en espagnol
  chute(t, lt) { hideAll(); const sign = t >= W('habla') - .15;
    reponse.visible = sign;
    put(emp, { x: MX + 2.5, z: -5.4, ry: .8 }).pose(sign ? 'point' : 'cross', t).setFace(sign ? 'smug' : 'flat', t);
    put(f60, { x: MX + 6, z: -.2, ry: -1.4 }).pose(t < W('habla') - .1 ? 'shout' : 'scared', t).setFace(t < W('habla') - .1 ? 'shout' : 'shock', t);
    crowdAt(file, MX - 12, 2.6, 1.8, 0, Math.PI / 2, t < W('traduction') - .1 ? 'sit' : 'laugh', t, t < W('traduction') - .1 ? 'shock' : 'laugh');
    K.cuts([[0, (l, k) => K.drone(V(MX + 3.5, 6.5, 13), V(MX + 4, 6.2, 12), V(MX + 4.6, 3, -2.5), V(MX + 4.7, 3, -2.2), k, 58)],
            [rel('habla', 0, 'chute'), (l, k) => K.drone(V(MX + 2.5, 5.5, 12), V(MX + 2.7, 5.3, 11.3), V(MX + 3, 2.8, -2.5), V(MX + 3, 2.8, -2.5), k, 56)],
            [rel('traduction', 0, 'chute'), (l, k) => K.drone(V(MX - 2, 7.5, 15), V(MX - 1.5, 7, 14), V(MX + 2, 3, -2), V(MX + 2.5, 3, -2), k, 58)],
            [rel('chut', 6, 'chute'), (l, k) => K.drone(V(MX + .5, 6, 13), V(MX + .8, 5.9, 12.4), V(MX + 4.6, 3.4, -.8), V(MX + 4.6, 3.4, -.8), k, 56)]], lt, dur('chute'));
    return on(t, W('habla'), W('habla') + 2.5) ? K.stamp(t, W('habla'), 490, 530, 'HABLA ESPAÑOL O VETE', K.C.red, -4, 48) : ''; },
  fin(t, lt) { hideAll();
    reponse.visible = true;
    put(emp, { x: MX + 2.5, z: -5.4, ry: .8 }).pose('laugh', t).setFace('laugh', t);
    put(f60, { x: MX + 6, z: -.2, ry: -1.4 }).pose('facepalm', t).setFace('angry', t);
    crowdAt(file, MX - 12, 2.6, 1.8, 0, Math.PI / 2, 'laugh', t, 'laugh');
    K.drone(V(MX + 8, 7.5, 15), V(MX + 2, 7.2, 14.5), V(MX + 4, 2.8, -1.5), V(MX + 4, 2.8, -1.5), lt / dur('fin'), 58);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'golden', affiches: 'day', noel: 'interior', depart: 'day', alicante: 'golden', mairie: 'interior', chute: 'interior', fin: 'interior' };
K.start({ scenes: SC, moods: MOODS });
