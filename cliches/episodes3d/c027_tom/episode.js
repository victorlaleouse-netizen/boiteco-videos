// Épisode 27 : « Tom méprise les fonctionnaires… et devient fonctionnaire » (start-up nation)
import * as K from './toon3d.js';
const { V, THREE, F } = K;
window.EP_TITLE = ['TOM MÉPRISE LES FONCTIONNAIRES', '… ET DEVIENT FONCTIONNAIRE'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/’/g, '\'').replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => Math.max(0, W(k, i) - r0(n) - .1);
const on = (t, a, b) => t >= a && t < b;   // surcouche visible entre a et b (2,5 s max)

// ---- décors ----
K.sky('day');
const PX = 1300;   // la préfecture
const PREF = K.SETS.office(PX, { banner: ['PRÉFECTURE'], board: ['FORMULAIRE B-12', 'EN TROIS', 'EXEMPLAIRES'] });
const SU = K.SETS.office(1200, { banner: ['PAPERASSE.IO'], board: ['LEVÉE : 2 M€', 'DONT 1 M€ PUBLIC', 'MOONSHOT 🚀'] });
const BED = K.SETS.bedroom(1100, { night: true, wall: 0x2a3358 });
const VILLA = K.SETS.villa(3000, { gate: false });

// ===== les guichets de la préfecture (rangée devant les bureaux, côté public en z > 7)
const GZ = 6.6, AGZ = 4.7, VZ = 9.2;          // comptoir, agent, usager
const G2 = PX - 4.5, G3 = PX + 4.5;            // guichet 2 (Josiane), guichet 3 (Tom)
for (const gx of [G2, G3]) {
  F.counter(gx, GZ, 7.4);
  for (let i = 0; i < 4; i++) K.box(K.STATIC, 1.3, .08, 1.8, 0xf4f4f4, gx - 2.6 + i * .12, 3.05 + i * .06, GZ + .2, { ry: .05 * i });  // piles de formulaires
}
{ const p = K.panel(K.STATIC, 3.4, 1, ['GUICHET 2'], { bg: '#2457c9', fg: '#ffffff' }); p.position.set(G2, 7.6, GZ - .2); }
{ const p = K.panel(K.STATIC, 3.4, 1, ['GUICHET 3'], { bg: '#2457c9', fg: '#ffffff' }); p.position.set(G3, 7.6, GZ - .2); }
{ const p = K.panel(K.STATIC, 4.6, 1.6, ['TICKET N° 847', 'ATTENTE : 3 H'], { bg: '#111111', fg: '#ffd84a' }); p.position.set(PX, 8.4, GZ - .2); }
for (let i = 0; i < 5; i++) F.officeChair(PX + 8 + i * 2.4, 13.6, Math.PI, 0x3a3a3a);   // chaises d'attente
// le tampon (le même au début et à la fin) et le dossier « REFUSÉ »
const TAMPON = new THREE.Group(); K.scene.add(TAMPON);
K.box(TAMPON, .7, .35, .5, 0x222222, 0, 0, 0, { round: .05 }); K.cyl(TAMPON, .14, .14, .7, 0x8a5a36, 0, .5, 0); K.ball(TAMPON, .26, 0x8a5a36, 0, .95, 0);
const tampon = (x, k) => { TAMPON.visible = true; TAMPON.position.set(x, 3.25 + .9 * (1 - k), GZ + .4); };
const DOSSIER = new THREE.Group(); K.scene.add(DOSSIER);
K.box(DOSSIER, 1.8, .08, 1.3, 0xf2c96a, 0, 0, 0);
const REFUSE = K.panel(null, 1.6, .55, ['REFUSÉ'], { bg: 'none', fg: '#e5322d', border: '#e5322d' }); REFUSE.rotation.x = -Math.PI / 2; REFUSE.position.y = .06; DOSSIER.add(REFUSE);
const dossier = (x, refused) => { DOSSIER.visible = true; DOSSIER.position.set(x, 3.1, GZ + .7); REFUSE.visible = refused; };

// ===== la start-up : écran rouge du crash et cartons
const CRASH = K.panel(null, 9, 3.4, ['ERREUR 500', 'PASSEPORTS PERDUS'], { bg: '#111111', fg: '#ff4f4f', border: '#ff4f4f' }); K.scene.add(CRASH); CRASH.position.set(1200, 5.4, -15.5);
const CARTONS = new THREE.Group(); K.scene.add(CARTONS);
for (let i = 0; i < 5; i++) K.box(CARTONS, 1.8, 1.4, 1.6, 0xb8915a, (i % 3) * 2 - 2, .7 + Math.floor(i / 3) * 1.4, (i % 2) * .6, { round: .03 });
CARTONS.position.set(1200 + 5, 0, 6);

// ===== la chambre : le livre du concours, le post « année sabbatique »
const BOOK = K.panel(null, 2.2, 1.6, ['CONCOURS', 'FONCTION', 'PUBLIQUE'], { bg: '#2457c9', fg: '#ffffff', border: '#ffffff' }); K.scene.add(BOOK);
const POST = K.panel(null, 7, 2.6, ['« ANNÉE', 'SABBATIQUE » 🌴'], { bg: '#ffffff', fg: '#0a66c2', border: '#0a66c2' }); K.scene.add(POST); POST.position.set(BED.x - 3, 7.4, -10.5);
K.lamp(BED.x - 3, 4, -3, 0xffe1a8, 8, 10);   // la lampe de chevet

// ---- personnages ----
const t22O = { outfit: 'hoodie', shirt: 0x2a2a2a, print: 'DISRUPT', printColor: '#ff4fa8', pants: 0x3a4a6a, shoes: 0xf4f4f4, hat: 'hair', hairColor: 0x3a2a1a };
const t22 = K.avatar({ ...t22O, prop: 'phone', face: 'smug' });
const t25O = { outfit: 'hoodie', shirt: 0x2a2a2a, print: 'CEO', printColor: '#ff4fa8', vest: 0x1a2a4a, pants: 0x3a4a6a, shoes: 0xf4f4f4, hat: 'hair', hairColor: 0x3a2a1a };
const t25 = K.avatar({ ...t25O, face: 'grin' });
const t25s = K.avatar({ ...t25O, face: 'sad' });
const tIbz = K.avatar({ outfit: 'tee', shirt: 0xff6fa8, print: 'CEO', printColor: '#ffffff', pants: 0xf4f1ea, shoes: 0xf4f4f4, hat: 'hair', hairColor: 0x3a2a1a, glasses: 'sun', prop: 'phone', face: 'cool' });
const tBed = K.avatar({ outfit: 'tee', shirt: 0x6a8ac8, print: 'DISRUPT', printColor: '#ffffff', pants: 0x4a4f5a, shoes: 0x8a5a3a, hat: 'hair', hairColor: 0x3a2a1a, prop: 'laptop', face: 'smug' });
const tRev = K.avatar({ outfit: 'hoodie', shirt: 0x4a4a4a, print: 'DISRUPT', printColor: '#ff4fa8', pants: 0x4a4f5a, shoes: 0x8a5a3a, hat: 'hair', hairColor: 0x3a2a1a, glasses: true, face: 'worried' });
const t32O = { outfit: 'jacket', shirt: 0x8a8f98, tie: 0x2457c9, pants: 0x4a4f5a, shoes: 0x2a2a2a, hat: 'hair', hairColor: 0x3a2a1a, glasses: true };
const t32 = K.avatar({ ...t32O, face: 'smug' });
const josO = { outfit: 'dress', shirt: 0x9a6ab8, shoes: 0x2a2a2a, hat: 'bun', hairColor: 0x8a8a8a, glasses: 'round' };
const jos = K.avatar({ ...josO, face: 'flat' });
const jeune = K.avatar({ outfit: 'hoodie', shirt: 0xf5cd30, print: 'FOUNDER', printColor: '#111111', pants: 0x3a3a3a, shoes: 0xffffff, hat: 'cap', hatColor: 0xff4fa8, prop: 'laptop', face: 'smug' });
const equipe = K.crowd(6, 1200, 2, 3, { hats: ['beanie', 'cap', 'bun', 'curly', 'hair', 'long'], outfits: ['hoodie', 'hoodie', 'tee', 'hoodie', 'tee', 'hoodie'], props: ['laptop', 'phone', 'laptop', 'mug', 'laptop', 'phone'], face: 'happy' });
const fete = K.crowd(5, 3000, 3, 3, { hats: ['party', 'party', 'cap', 'party', 'long'], outfits: ['tee', 'tee', 'tee', 'tee', 'dress'], props: ['glass', 'glass', 'phone', 'glass', 'glass'], face: 'laugh', seed: 7 });
const file = K.crowd(4, PX + 9, 12, 2.4, { hats: ['hair', 'bald', 'long', 'cap'], props: ['phone', 'phone', 'phone', 'phone'], face: 'flat', seed: 3 });
const all = [t22, t25, t25s, tIbz, tBed, tRev, t32, jos, jeune, ...equipe, ...fete, ...file];
const hideAll = () => { all.forEach(a => a.hide(true)); TAMPON.visible = false; DOSSIER.visible = false; CRASH.visible = false; CARTONS.visible = false; BOOK.visible = false; POST.visible = false; };
const put = (av, x, z, ry = 0) => av.hide(false).at(x, z, ry);
const shot = (x, y, z, lx, ly, lz, k, fov = 56, d = [.6, 0, -.8]) => K.drone(V(x, y, z), V(x + d[0], y + d[1], z + d[2]), V(lx, ly, lz), V(lx + d[0] * .5, ly, lz), k, fov);
// plans de la préfecture, côté public
const prefWide = (k, gx = G3, fov = 58) => shot(gx + 3, 9.6, 15.4, gx - 1.5, 3.4, 4.5, k, fov, [-1, -.2, -.3]);
const guichet = (gx, k, fov = 52) => shot(gx + 1.5, 6.4, 15, gx, 3.8, 4.8, k, fov, [-.8, -.2, -.4]);
const profil = (gx, k, sd = 1, fov = 54) => shot(gx + 14 * sd, 6.6, 9, gx, 4, 7, k, fov, [-.6 * sd, 0, -.3]);
const waiting = (t) => file.forEach((a, i) => a.hide(false).at(PX + 8 + i * 2.4, 13.6, Math.PI).pose('phone', t + i * .4));

const SC = {
  // ouverture : Tom, 32 ans, derrière le guichet 3, crache sur les fonctionnaires
  hook(t, lt) { hideAll(); waiting(t);
    const now = t >= W('aujourd\'hui') - .1;
    put(jos, G2, AGZ, 0).pose('idle', t).setFace('flat', t);
    put(t32, G3, AGZ, 0).pose(!now ? [[0, 'talk'], [W('boulets') - .3, 'point']] : [[0, 'proud'], [W('chut') - .1, 'idle']], t)
      .setFace(!now ? 'smug' : t < W('chut') - .1 ? 'happy' : t < W('comment') - .1 ? 'shh' : 'smug', t);
    tampon(G3 + 1.6, now ? 1 : 0);
    K.cuts([[0, (l, k) => guichet(G3, k, 54)],
            [W('chut') - .1, (l, k) => K.push(t32, 'medium', k, { h: 'eye', yaw: .15 })],
            [W('comment') - .1, (l, k) => prefWide(k)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 32); },
  // 22 ans : Josiane demande le formulaire, Tom se filme
  pref22(t, lt) { hideAll(); waiting(t);
    const selfie = t >= W('filme') - .2;
    put(jos, G2, AGZ, 0).pose([[0, 'present'], [W('formulaire') - .1, 'point'], [W('filme'), 'cross']], t).setFace(selfie ? 'flat' : 'talk', t);
    put(t22, G2 + .4, VZ, selfie ? .25 : Math.PI).pose(selfie ? [[0, 'phone'], [W('boulets', 1) - .2, 'point'], [W('remplacer') - .1, 'phone']] : 'idle', t).setFace(selfie ? 'smug' : 'flat', t);
    K.cuts([[0, (l, k) => prefWide(k, G2)],
            [rel('josiane', 0, 'pref22'), (l, k) => profil(G2, k)],
            [rel('filme', 0, 'pref22'), (l, k) => K.push(t22, 'full', k, { h: 'eye', yaw: -.15 })],
            [rel('remplacer', 0, 'pref22'), (l, k) => K.push(t22, 'full', k, { h: 'eye', yaw: .2 })]], lt, dur('pref22'));
    return K.ageBadge(t, r0('pref22'), 830, 620, 22)
      + (on(t, W('boulets', 1), W('boulets', 1) + 2) ? K.stamp(t, W('boulets', 1), 490, 530, 'BOULETS !', K.C.red, -5, 56) : ''); },
  // 25 ans : Paperasse.io, deux millions dont la moitié d'argent public
  startup(t, lt) { hideAll();
    equipe.forEach((a, i) => a.hide(false).at(1200 - 7.5 + (i % 3) * 7.5, i < 3 ? -3.4 : 3.6, Math.PI).pose(i % 2 ? 'typing' : 'phone', t + i * .3));
    put(t25, 1200, 8, 0).pose([[0, 'present'], [W('lève') - .1, 'armsUp'], [W('moitié') - .1, 'proud']], t).setFace(t < W('moitié') - .1 ? 'grin' : 'smug', t);
    if (t >= W('baby-foot') - .1) {   // baby-foot… en vrai ping-pong de start-up
      equipe.forEach((a, i) => a.hide(false).at(1200 - 17 + (i % 2 ? 3 : -3), 8 + (i - 2.5) * 1.3, i % 2 ? -Math.PI / 2 : Math.PI / 2).pose(i < 2 ? 'dance' : 'laugh', t + i * .3));
      put(t25, 1200 - 20, 3.6, .5).pose('cheer', t).setFace('laugh', t);
      const t0 = W('baby-foot') - .1;
      shot(1200 - 4, 12, 15, 1200 - 17, 2.6, 7, (t - t0) / Math.max(.5, S.startup[1] - t0), 58, [-.8, -.2, -.3]);
      return K.ageBadge(t, r0('startup'), 830, 620, 25); }
    K.cuts([[0, (l, k) => shot(1203, 9.4, 15.4, 1200, 3.2, 1, k, 58, [-1, -.2, -.3])],
            [rel('lève', 0, 'startup'), (l, k) => K.push(t25, 'full', k, { h: 'high', yaw: .2 })],
            [rel('moitié', 0, 'startup'), (l, k) => K.push(t25, 'full', k, { h: 'eye', yaw: -.2 })]], lt, dur('startup'));
    return K.ageBadge(t, r0('startup'), 830, 620, 25)
      + (on(t, W('moitié'), W('moitié') + 2.4) ? K.card(t, W('moitié'), 490, 1400, 560, ['💶 1 M€ D\'ÉTAT']) : ''); },
  // baby-foot, séminaire à Ibiza, post LinkedIn
  ibiza(t, lt) { hideAll();
    fete.forEach((a, i) => a.hide(false).at(VILLA.x - 2 + i * 2.4, 6 + (i % 2) * 1.6, -.2 + .1 * i).pose(i % 2 ? 'dance' : 'cheer', t + i * .3));
    put(tIbz, VILLA.deck.x + 2, VILLA.deck.z + 1, .4).pose([[0, 'dance'], [W('linkedin', 1) - .2, 'phone'], [W('faibles') - .1, 'point']], t).setFace(t < W('linkedin', 1) ? 'laugh' : 'cool', t);
    K.cuts([[0, (l, k) => shot(VILLA.x - 2, 11, 24, VILLA.x - 2, 2.6, 3, k, 58, [-.8, -.2, -.6])],
            [rel('linkedin', 1, 'ibiza'), (l, k) => K.push(tIbz, 'full', k, { h: 'eye', yaw: .3 })]], lt, dur('ibiza'));
    return K.ageBadge(t, r0('ibiza'), 830, 620, 26)
      + (on(t, W('faibles'), W('faibles') + 2) ? K.stamp(t, W('faibles'), 490, 530, 'LES FAIBLES !', K.C.red, -5, 56) : ''); },
  // 28 ans : l'appli plante, start-up liquidée, chômage et « année sabbatique »
  crash(t, lt) { hideAll();
    if (t < W('tom', 2) - .1) {
      CRASH.visible = true; CARTONS.visible = t >= W('liquidée') - .3;
      put(t25s, 1200, 6, 0).pose([[0, 'scared'], [W('évaporés') - .1, 'facepalm'], [W('liquidée') - .1, 'cry']], t).setFace(t < W('liquidée') - .1 ? 'shock' : 'cry', t);
      K.cuts([[0, (l, k) => shot(1203, 9, 15.4, 1200, 4, -2, k, 58, [-1, -.2, -.3])],
              [rel('évaporés', 0, 'crash'), (l, k) => K.push(t25s, 'full', k, { h: 'high', yaw: -.2 })]], lt, dur('crash'));
      return K.ageBadge(t, r0('crash'), 830, 620, 28)
        + (on(t, W('liquidée'), W('liquidée') + 1.8) ? K.stamp(t, W('liquidée'), 490, 530, 'LIQUIDÉE', K.C.red, -6, 56) : ''); }
    POST.visible = t >= W('sabbatique') - .4;
    const b = BED.bed; tBed.sitY = .45;
    put(tBed, b.x - 1.5, b.z, Math.PI / 2 - .5).pose([[0, 'sit'], [W('poste') - .1, 'sitTalk']], t).setFace(t < W('poste') ? 'flat' : 'smug', t);
    const tt = W('tom', 2) - .1;
    shot(BED.x + 2, 6.4, 9, BED.x - 3, 3.4, -5, (t - tt) / Math.max(.5, S.crash[1] - tt), 58, [-.8, -.2, -.6]);
    return K.ageBadge(t, r0('crash'), 830, 620, 29)
      + (on(t, W('chômage'), W('chômage') + 2.2) ? K.card(t, W('chômage'), 490, 1400, 560, ['💸 PAYÉ PAR L\'ÉTAT']) : ''); },
  // 30 ans : en cachette, il révise le concours de la fonction publique
  revise(t, lt) { hideAll(); BOOK.visible = true;
    const b = BED.bed; tRev.sitY = .45;
    const ry = Math.PI / 2 - .5, px = b.x - 1.5, pz = b.z;
    put(tRev, px, pz, ry).pose('sit', t).setFace(t < W('chut', 3) - .1 ? 'worried' : 'shh', t);
    BOOK.position.set(px + Math.sin(ry) * 1.3, 3.2, pz + Math.cos(ry) * 1.3); BOOK.rotation.set(-.5, ry + Math.PI, 0);
    K.cuts([[0, (l, k) => shot(BED.x + 2, 6.4, 9, BED.x - 3, 3, -5, k, 58, [-.8, -.2, -.6])],
            [rel('concours', 0, 'revise'), (l, k) => K.push(tRev, 'full', k, { h: 'eye', yaw: .1 })],
            [rel('chut', 3, 'revise'), (l, k) => K.push(tRev, 'medium', k, { h: 'eye', yaw: .1 })]], lt, dur('revise'));
    return K.ageBadge(t, r0('revise'), 830, 620, 30)
      + (on(t, W('cachette'), W('cachette') + 1.8) ? K.stamp(t, W('cachette'), 490, 530, '🤫 EN CACHETTE', K.C.red, -4, 52) : ''); },
  // la chute : 32 ans, guichet 3, un jeune startuper lui tend un dossier
  chute(t, lt) { hideAll(); waiting(t);
    const arrived = t >= W('jeune') - .2, refused = t >= W('tamponne') + .3;
    const kT = t < W('tamponne') ? 0 : t < W('tamponne') + .25 ? (t - W('tamponne')) / .25 : t < W('refusé') + .6 ? 1 : 0;
    tampon(G3 + 1.6, kT); if (arrived) dossier(G3 + .4, refused);
    put(t32, G3, AGZ, 0).pose([[0, 'proud'], [W('tamponne') - .1, 'point'], [W('refusé') + .2, 'cross']], t)
      .setFace(t < W('tamponne') - .1 ? 'flat' : t < W('chut', 6) - .1 ? 'smug' : 'shh', t);
    put(jos, G2, AGZ, 0).pose([[0, 'idle'], [W('josiane', 1) - .1, 'clap']], t).setFace(t < W('josiane', 1) - .1 ? 'flat' : 'grin', t);
    if (arrived) put(jeune, G3 + 1, VZ, t < W('tamponne') ? Math.PI : Math.PI - .6).pose([[0, 'present'], [W('boulets', 2) - .2, 'point'], [W('tamponne') + .2, 'scared']], t)
      .setFace(t < W('tamponne') ? 'smug' : 'shock', t);
    K.cuts([[0, (l, k) => prefWide(k)],
            [rel('jeune', 0, 'chute'), (l, k) => profil(G3, k, -1)],
            [rel('tamponne', 0, 'chute'), (l, k) => K.push(t32, 'full', k, { h: 'high', yaw: -.5 })],
            [rel('josiane', 1, 'chute'), (l, k) => K.push(jos, 'medium', k, { h: 'eye', yaw: .3 })],
            [rel('chut', 6, 'chute'), (l, k) => K.push(t32, 'close', k, { h: 'eye', yaw: -.4, dist: 1.4 })]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 830, 620, 32)
      + (on(t, W('refusé'), W('refusé') + 2) ? K.stamp(t, W('refusé'), 490, 530, 'REFUSÉ !', K.C.red, -6, 56) : ''); },
  // fin : retour à l'image d'ouverture, Tom tamponne à la chaîne
  fin(t, lt) { hideAll(); waiting(t);
    put(jos, G2, AGZ, 0).pose('idle', t).setFace('smile', t);
    put(t32, G3, AGZ, 0).pose('point', t).setFace('smug', t);
    tampon(G3 + 1.6, Math.abs(Math.sin(t * 5)));
    guichet(G3, lt / dur('fin'), 56);
    return K.ageBadge(t, r0('fin'), 830, 620, 32)
      + (on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''); },
};
const MOODS = { hook: 'interior', pref22: 'interior', startup: 'interior', ibiza: 'golden', crash: 'night', revise: 'night', chute: 'interior', fin: 'interior' };
K.start({ scenes: SC, moods: MOODS });
