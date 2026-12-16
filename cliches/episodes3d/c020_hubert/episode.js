// Épisode 20 : « Hubert prêche le mérite… et pistonne son fils nul » (droite)
import * as K from './toon3d.js';
const { V } = K;
window.EP_TITLE = ['HUBERT PRÊCHE LE MÉRITE', '… ET PISTONNE SON FILS NUL'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;
const on = (t, a, b) => t >= a && t < b;   // overlay visible between a and b (2,5 s max)

// ---- décors du kit ----
K.sky('day');
const HOME = K.SETS.home(1000);
const OFF = K.SETS.office(1200, { banner: ['HUBERT & FILS'], board: ['DIRECTEUR : ARTHUR', 'DIPLÔMES : 0', 'MÉRITE ↗ ↗'] });
const USI = K.SETS.office(1300, { banner: ['USINE HUBERT'], board: ['CADENCE ↗', 'PRIME : 0 €', 'PAUSE : NON'] });
const ECO = K.SETS.fac(2000, { title: 'ÉCOLE DE COMMERCE PRIVÉE', banners: ['ADMIS', 'SUR DOSSIER'] });

// sapin de Noël dans la salle à manger
K.cyl(K.STATIC, .3, .3, 1, 0x6a4a2a, HOME.x + 12.5, .5, -9.5, { seg: 8 });
K.cyl(K.STATIC, .05, 2.2, 5.2, 0x2f7a3a, HOME.x + 12.5, 3.6, -9.5, { seg: 10 });
for (let k = 0; k < 9; k++) K.ball(K.STATIC, .25, [0xc4281c, 0xffd84a, 0x2457c9][k % 3], HOME.x + 12.5 + Math.cos(k * 2.1) * (1.9 - k * .17), 1.8 + k * .45, -9.5 + Math.sin(k * 2.1) * (1.9 - k * .17));
// le bureau vitré d'Arthur : plaque sur la vitre + trottinette
const MX = OFF.x + 18;
const plaque = K.panel(K.STATIC, 6.4, .9, ["DIRECTEUR DE L'INNOVATION"], { bg: '#222222', fg: '#ffd84a' }); plaque.position.set(MX, 7.2, 9.2);
K.box(K.STATIC, 1.8, .14, .5, 0x222222, OFF.x + 12, .3, 5.8); K.box(K.STATIC, .12, 2.3, .12, 0xc4281c, OFF.x + 12.8, 1.45, 5.8); K.box(K.STATIC, .12, .12, 1.1, 0x222222, OFF.x + 12.8, 2.6, 5.8);
K.ball(K.STATIC, .2, 0x111111, OFF.x + 11.2, .2, 5.8); K.ball(K.STATIC, .2, 0x111111, OFF.x + 12.8, .2, 5.8);

// ---- personnages ----
const hB = { outfit: 'suit', shirt: 0x1d2a4a, pants: 0x1d2a4a, shoes: 0x111111, tie: 0x2457c9 };
const h28 = K.avatar({ ...hB, hat: 'hair', hairColor: 0x5a3a20, face: 'smug' });
const h40 = K.avatar({ ...hB, hat: 'hair', hairColor: 0x5a3a20, beard: 0x5a3a20, prop: 'glass', face: 'smug' });
const h50 = K.avatar({ ...hB, hat: 'hair', hairColor: 0x8a7a6a, beard: 0x8a7a6a, prop: 'money', face: 'smug' });
const h60o = { ...hB, hat: 'hair', hairColor: 0xbbbbbb, beard: 0xbbbbbb, glasses: true };
const h60 = K.avatar({ ...h60o, face: 'shout' });
const h62s = K.avatar({ ...h60o, prop: 'sign:TOUT SE|MÉRITE', face: 'smug' });
const h62 = K.avatar({ ...h60o, face: 'worried' });
const aB = { hairColor: 0xd9a040 };
const a18 = K.avatar({ ...aB, outfit: 'hoodie', shirt: 0x6fc3ff, pants: 0x2a3550, shoes: 0xffffff, hat: 'cap', hatColor: 0xffffff, print: 'BAC : 0/3', printColor: '#c4281c', face: 'grin' });
const a23 = K.avatar({ ...aB, outfit: 'tee', shirt: 0x222222, pants: 0x3a3a3a, shoes: 0xffffff, hat: 'hair', glasses: 'sun', print: 'DIRECTEUR', printColor: '#ffd84a', prop: 'phone', face: 'cool' });
const a30 = K.avatar({ ...aB, outfit: 'tee', shirt: 0x222222, pants: 0x3a3a3a, shoes: 0xffffff, hat: 'hair', face: 'sleepy' });
const a35o = { ...aB, outfit: 'suit', shirt: 0x3a3a3a, pants: 0x3a3a3a, shoes: 0x111111, tie: 0xffd84a, hat: 'crown' };
const a35p = K.avatar({ ...a35o, prop: 'phone', face: 'grin' });
const a35 = K.avatar({ ...a35o, face: 'smug' });
const niece = K.avatar({ outfit: 'polo', shirt: 0xc4281c, print: 'CAISSE 4', printColor: '#ffffff', pants: 0x2a3550, shoes: 0x222222, hat: 'long', hairColor: 0x222222, face: 'flat' });
const tante = K.avatar({ outfit: 'dress', shirt: 0x4fae6a, pants: 0x4fae6a, shoes: 0x3a2a1a, hat: 'bun', hairColor: 0xd9a040, face: 'smile' });
const dirEco = K.avatar({ outfit: 'suit', shirt: 0x2a2a2a, pants: 0x2a2a2a, shoes: 0x111111, tie: 0x7a1a1a, hat: 'bald', beard: 0x999999, glasses: true, prop: 'sign:ADMIS !', face: 'grin' });
const journa = K.avatar({ outfit: 'jacket', shirt: 0xff8a5a, pants: 0x2a3550, shoes: 0x222222, hat: 'bun', hairColor: 0x4a3020, prop: 'mic', face: 'talk' });
const workers = K.crowd(4, USI.x, 10, 3, { hats: ['helmet', 'helmet', 'cap', 'helmet'], seed: 20, outfits: ['tee', 'jacket', 'tee', 'hoodie'], props: ['', 'mug', '', ''] });
const all = [h28, h40, h50, h60, h62s, h62, a18, a23, a30, a35p, a35, niece, tante, dirEco, journa, ...workers];
const hideAll = () => all.forEach(a => a.hide(true));
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
// plans d'ensemble du bureau « HUBERT & FILS »
const offWide = (k, a = 0) => K.drone(V(OFF.x + 5 + a, 8.6, 15.6), V(OFF.x + 4.4 + a, 8.3, 15.2), V(OFF.x + a * .3, 2.6, 2.4), V(OFF.x + a * .3, 2.6, 2.7), k, 60);

const SC = {
  // ouverture : Hubert, 62 ans, pancarte « TOUT SE MÉRITE » ; à côté, Arthur en costume et couronne, sur son téléphone
  hook(t, lt) { hideAll();
    put(h62s, { x: OFF.x - 1.8, z: 5.4, ry: .45 }).pose([[0, 'idle'], [W('comment') - .1, 'talk']], t)
      .setFace(t < W('chut') - .1 ? 'smug' : t < W('comment') - .1 ? 'shh' : 'smug', t);
    put(a35p, { x: OFF.x + 2, z: 5.1, ry: -.1 }).pose([[0, 'phone'], [W('papa') - .3, 'dance'], [W('chut') - .1, 'phone']], t).setFace('grin', t);
    K.cuts([[0, (l, k) => offWide(k)],
            [W('aujourd\'hui') - .1, (l, k) => K.push(a35p, 'wide', k, { h: 'eye', yaw: .25 })],
            [W('chut') - .1, (l, k) => K.push(h62s, 'full', k, { h: 'eye', yaw: .1 })],
            [W('comment') - .1, (l, k) => offWide(k, 1.5)]], lt, dur('hook'));
    return K.ageBadge(t, 0, 830, 620, 62)
      + (on(t, W('diplôme'), W('diplôme') + 2.2) ? K.card(t, W('diplôme'), 490, 1400, 520, ['🎓 DIPLÔMES : 0']) : ''); },
  // 28 ans : il hérite de l'usine de papa, premier discours aux ouvriers
  usine(t, lt) { hideAll();
    put(h28, { x: USI.x + 3.7, z: 4.4, ry: .2 }).pose([[0, 'walk'], [W('discours') - .2, 'present'], [W('personne') - .1, 'point'], [W('sauf') - .1, 'proud']], t).setFace(t < W('sauf') - .1 ? 'talk' : 'smug', t);
    const pts = [[USI.x - 1, 5.6, 1.9], [USI.x - 3, 7.4, 2.2], [USI.x - .2, 8.6, 2.5], [USI.x - 4.6, 5, 1.8]];
    workers.forEach((v, i) => v.hide(false).at(pts[i][0], pts[i][1], pts[i][2]).pose(t < W('sauf') - .1 ? (i % 2 ? 'cross' : 'idle') : 'facepalm', t + i * .37).setFace(t < W('sauf') - .1 ? 'flat' : 'angry', t));
    K.cuts([[0, (l, k) => K.drone(V(USI.x + 13, 10, 15.6), V(USI.x + 12, 9.6, 15.3), V(USI.x + 3.7, 2.4, 5.6), V(USI.x + 3.7, 2.4, 5.9), k, 60)],
            [rel('discours', 0, 'usine'), (l, k) => K.push(h28, 'wide', k, { h: 'eye', yaw: .2 })],
            [rel('sauf', 0, 'usine'), (l, k) => K.orbit(h28, 'full', -.3, -.15, k, { h: 'eye' })]], lt, dur('usine'));
    return K.ageBadge(t, r0('usine'), 830, 620, 28)
      + (on(t, W('hérite'), W('hérite') + 2.2) ? K.card(t, W('hérite'), 490, 1400, 520, ['🏭 USINE DE PAPA']) : '')
      + (on(t, W('sauf'), W('sauf') + 1.8) ? K.stamp(t, W('sauf'), 490, 530, 'SAUF LUI', K.C.red, -5, 56) : ''); },
  // 40 ans : Noël, il fait la leçon à sa nièce caissière
  noel(t, lt) { hideAll();
    put(niece, HOME.table[1]).pose([[0, 'sit'], [W('tôt') - .1, 'sitTalk']], t).setFace(t < W('tôt') ? 'flat' : 'angry', t);
    put(tante, HOME.table[0]).pose('sit', t).setFace(t < W('onze') ? 'smile' : 'shock', t);
    put(h40, { x: HOME.x + 10.6, z: -1, ry: -1.1 }).pose([[0, 'talk'], [W('nièce') - .1, 'point'], [W('onze') - .1, 'drink'], [W('golf') - .1, 'proud']], t).setFace('smug', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x + 5, 6.5, 10), V(HOME.x + 5.3, 6.4, 9.6), V(HOME.x + 8.5, 3, -3.5), V(HOME.x + 8.5, 3, -3.3), k, 60)],
            [rel('nièce', 0, 'noel'), (l, k) => K.push(h40, 'full', k, { h: 'eye', yaw: .3 })],
            [rel('onze', 0, 'noel'), (l, k) => K.drone(V(HOME.x + 8, 6, 9), V(HOME.x + 8.3, 5.8, 8.6), V(HOME.x + 9, 3, -2.5), V(HOME.x + 9, 3, -2.3), k, 58)]], lt, dur('noel'));
    return K.ageBadge(t, r0('noel'), 830, 620, 40)
      + (on(t, W('onze'), W('onze') + 2.4) ? K.card(t, W('onze'), 490, 1400, 520, ['⏰ BUREAU À 11 H']) : ''); },
  // Arthur, 18 ans : bac raté trois fois, Hubert paie l'école de commerce
  ecole(t, lt) { hideAll();
    put(a18, { x: ECO.x - 2.4, z: 2.6, ry: .2 }).pose([[0, 'walk'], [W('tocard') - .2, 'shrug'], [W('paie') - .1, 'dance']], t).setFace('grin', t);
    const cash = t >= W('paie') - .2;
    if (cash) { put(h50, { x: ECO.x + 1.2, z: 2.8, ry: .9 }).pose([[0, 'present'], [W('chut', 3) - .1, 'idle']], t).setFace(t < W('chut', 3) - .1 ? 'smug' : 'shh', t);
      put(dirEco, { x: ECO.x + 3.8, z: 2.2, ry: -.9 }).pose(t < W('admis') - .1 ? 'idle' : 'cheer', t).setFace('grin', t); }
    K.cuts([[0, (l, k) => K.drone(V(ECO.x + 2, 9.5, 21), V(ECO.x + 1.5, 9, 19.5), V(ECO.x, 3.5, 0), V(ECO.x, 3.3, 1), k, 58)],
            [rel('tocard', 0, 'ecole'), (l, k) => K.push(a18, 'wide', k, { h: 'eye', yaw: .2 })],
            [rel('paie', 0, 'ecole'), (l, k) => K.drone(V(ECO.x + 1, 8, 19), V(ECO.x + .8, 7.8, 18.5), V(ECO.x + .8, 2.8, 2.4), V(ECO.x + .8, 2.8, 2.6), k, 58)],
            [rel('chut', 3, 'ecole'), (l, k) => K.push(h50, 'full', k, { h: 'eye', yaw: -.2 })]], lt, dur('ecole'));
    return K.ageBadge(t, r0('ecole'), 830, 620, 18, 'ARTHUR')
      + (on(t, W('tocard'), W('tocard') + 1.8) ? K.stamp(t, W('tocard'), 490, 530, 'TOCARD', K.C.red, -5, 56) : '')
      + (on(t, W('quarante', 1), W('quarante', 1) + 2.4) ? K.card(t, W('quarante', 1), 490, 1400, 480, ['💶 40 000 €']) : ''); },
  // Arthur, 23 ans : directeur de l'innovation dans un bureau vitré
  poste(t, lt) { hideAll();
    put(a23, { x: OFF.x + 9.8, z: 5.4, ry: -.2 }).pose([[0, 'phone'], [W('trottinette') - .1, 'dance'], [W('mail') - .1, 'phone']], t).setFace('cool', t);
    put(h50, { x: OFF.x + 5.8, z: 5.8, ry: .5 }).pose([[0, 'present'], [W('vitré') - .1, 'proud']], t).setFace('happy', t);
    K.cuts([[0, (l, k) => K.drone(V(OFF.x + 12.5, 8.6, 15.6), V(OFF.x + 12, 8.3, 15.2), V(OFF.x + 8, 2.6, 3), V(OFF.x + 8, 2.6, 3.3), k, 60)],
            [rel('directeur', 0, 'poste'), (l, k) => K.drone(V(OFF.x + 9.5, 9.5, 15.6), V(OFF.x + 9.2, 9.2, 15.3), V(OFF.x + 7.8, 2.4, 4.5), V(OFF.x + 7.8, 2.4, 4.7), k, 60)],
            [rel('trottinette', 0, 'poste'), (l, k) => K.drone(V(OFF.x + 12.5, 9, 15.6), V(OFF.x + 12.2, 8.7, 15.3), V(OFF.x + 9.4, 2.6, 4.6), V(OFF.x + 9.4, 2.6, 4.8), k, 56)]], lt, dur('poste'));
    return K.ageBadge(t, r0('poste'), 830, 620, 23, 'ARTHUR')
      + (on(t, W('zéro', 1), W('zéro', 1) + 2.2) ? K.card(t, W('zéro', 1), 490, 1400, 440, ['📧 0 MAIL']) : ''); },
  // 60 ans : interview à la télé locale dans son salon, Arthur ronfle sur le canapé
  tele(t, lt) { hideAll();
    put(h60, { x: HOME.x - 8.8, z: -.2, ry: .25 }).pose([[0, 'talk'], [W('france') - .1, 'shout'], [W('derrière') - .1, 'point']], t).setFace(t < W('france') - .1 ? 'talk' : 'shout', t);
    put(journa, { x: HOME.x - 12.2, z: 1, ry: 1.2 }).pose('present', t).setFace(t < W('ronfle') ? 'talk' : 'laugh', t);
    a30.sitY = -.1; put(a30, HOME.sofa[2]).pose('sit', t).setFace('sleepy', t);
    K.cuts([[0, (l, k) => K.drone(V(HOME.x - 4, 7, 11), V(HOME.x - 4.4, 6.8, 10.6), V(HOME.x - 7.5, 2.6, -4), V(HOME.x - 7.5, 2.6, -3.8), k, 60)],
            [rel('france', 0, 'tele'), (l, k) => K.push(h60, 'full', k, { h: 'eye', yaw: .15 })],
            [rel('derrière', 0, 'tele'), (l, k) => K.drone(V(HOME.x - 1.5, 6, 10), V(HOME.x - 1.8, 5.8, 9.6), V(HOME.x - 7, 2.2, -4.5), V(HOME.x - 7, 2.2, -4.7), k, 58)]], lt, dur('tele'));
    return K.ageBadge(t, r0('tele'), 830, 620, 60)
      + (on(t, W('assistés'), W('assistés') + 1.6) ? K.stamp(t, W('assistés'), 490, 530, '« LES ASSISTÉS ! »', K.C.red, -4, 50) : ''); },
  // la chute : 62 ans, Arthur prend la boîte et vire son père avec sa propre phrase
  chute(t, lt) { hideAll();
    put(h62, { x: OFF.x - 1.9, z: 5.4, ry: .45 }).pose([[0, 'present'], [W('convoque') - .1, 'idle'], [W('viré') - .1, 'scared'], [W('chut', 6) - .1, 'cry']], t)
      .setFace(t < W('convoque') - .1 ? 'happy' : t < W('viré') - .1 ? 'worried' : t < W('chut', 6) - .1 ? 'shock' : 'cry', t);
    put(a35, { x: OFF.x + 1.9, z: 5.1, ry: -.45 }).pose([[0, 'proud'], [W('papa', 1) - .1, 'talk'], [W('viré') - .1, 'point'], [W('chut', 6) - .1, 'idle']], t)
      .setFace(t < W('chut', 6) - .1 ? 'smug' : 'shh', t);
    K.cuts([[0, (l, k) => offWide(k)],
            [rel('papa', 1, 'chute'), (l, k) => K.push(a35, 'full', k, { h: 'eye', yaw: -.25 })],
            [rel('viré', 0, 'chute'), (l, k) => K.push(h62, 'full', k, { h: 'eye', yaw: .2 })],
            [rel('chut', 6, 'chute'), (l, k) => K.push(a35, 'full', k, { h: 'eye', yaw: -.1 })]], lt, dur('chute'));
    return K.ageBadge(t, r0('chute'), 830, 620, 62)
      + (on(t, W('viré'), W('chut', 6) - .1) ? K.stamp(t, W('viré') - .05, 490, 530, "T'ES VIRÉ !", K.C.red, -5, 56) : ''); },
  // fin : même bureau, même pancarte « TOUT SE MÉRITE », Hubert pleure, Arthur rit
  fin(t, lt) { hideAll();
    put(h62s, { x: OFF.x - 1.8, z: 5.4, ry: .45 }).pose('idle', t).setFace('cry', t);
    put(a35p, { x: OFF.x + 2, z: 5.1, ry: -.3 }).pose('laugh', t).setFace('laugh', t);
    K.drone(V(OFF.x + 3.5, 7.6, 12.5), V(OFF.x + 5, 9, 15.5), V(OFF.x, 2.6, 2.6), V(OFF.x, 2.6, 2.6), lt / dur('fin'), 60);
    return on(t, W('abonne-toi'), W('abonne-toi') + 2.5) ? K.stamp(t, W('abonne-toi'), 490, 530, 'ABONNE-TOI', K.C.red, -5, 56) : ''; },
};
const MOODS = { hook: 'interior', usine: 'interior', noel: 'interior', ecole: 'day', poste: 'interior', tele: 'interior', chute: 'interior', fin: 'interior' };
K.start({ scenes: SC, moods: MOODS });
