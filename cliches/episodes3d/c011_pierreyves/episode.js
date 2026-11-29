// Épisode 11 : « Pierre-Yves, 48 ans : centriste mou ultime ?! » (centre / libéral)
import * as K from './toon3d.js';
const { P, V } = K;
window.EP_TITLE = ['PIERRE-YVES, 48 ANS :', 'CENTRISTE MOU ULTIME ?!'];
const S = {}; TL.scenes.forEach(([n, a, b]) => S[n] = [a, b]);
const nk = k => k.toLowerCase().replace(/[.,?!…:»«]+$/, '');
const W = (k, i = 0) => { const a = TL.words[nk(k)] || [0]; return a[Math.min(i, a.length - 1)]; };
const dur = n => S[n][1] - S[n][0];
const r0 = n => S[n][0];
const rel = (k, i = 0, n) => W(k, i) - r0(n) - .1;

// ---- décors ----
K.sky('day');
K.SETS.street(0);
const HOME = K.SETS.home(1000);
const OFF = K.SETS.office(1200, { banner: ['EN MÊME TEMPS'], board: ['NI OUI', 'NI NON', '2 000 € / JOUR'] });
const FAC = K.SETS.fac(2000, { title: 'UNIVERSITÉ', banners: ['RÉFORME : NON !', 'RÉFORME : OUI !'] });
// fête des voisins : barbecue végan (gauche) / barbecue merguez (droite), séparés par une haie de 30 cm
const VX = 9, MX = 21, HX = 15;
K.F.table(VX, -1.5, 5, 2.4, 2.4, 0xf4f1ea, { cloth: 0x8be07a });
for (let k = 0; k < 4; k++) K.box(K.STATIC, .7, .5, .7, [0x8be07a, 0xf5cd30, 0xff8a5a, 0x4fae6a][k], VX - 1.8 + k * 1.2, 2.75, -1.4, { round: .15 });
K.F.table(MX, -1.5, 5, 2.4, 2.4, 0xf4f1ea, { cloth: 0xc4281c });
K.box(K.STATIC, 2.6, 1.2, 1.4, 0x222222, MX + 3.8, 2.3, .6, { round: .1 });
for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) K.box(K.STATIC, .12, 1.8, .12, 0x333333, MX + 3.8 + a * 1.1, .9, .6 + b * .5);
for (let i = 0; i < 4; i++) K.cyl(K.STATIC, .14, .14, 1.6, 0x9a4a2a, MX + 3.8, 3.0, .2 + i * .28, { rz: Math.PI / 2, seg: 8 });
for (let k = 0; k < 6; k++) K.box(K.STATIC, .4, .55, .4, 0x2f6a3a, MX - 2 + k * .8, 2.7, -1.6, { round: .08 });
K.F.bunting(V(VX - 5, 5.6, -1), V(HX - .6, 5.6, -1), { colors: [0x4fae6a, 0x8be07a, 0xf5cd30] });
K.F.bunting(V(HX + .6, 5.6, -1), V(MX + 5, 5.6, -1), { colors: [0x2457c9, 0xffffff, 0xc4281c] });
K.box(K.STATIC, .9, .45, 9, 0x3f7a3a, HX, .22, -2, { round: .15 });   // la haie de 30 cm
const sv = K.panel(K.scene, 4.4, 1.1, ['BBQ VÉGAN'], { bg: '#4fae6a', fg: '#ffffff' }); sv.position.set(VX, 6.6, -1.1);
const sm = K.panel(K.scene, 4.4, 1.1, ['MERGUEZ PARTY'], { bg: '#c4281c', fg: '#ffffff' }); sm.position.set(MX, 6.6, -1.1);
K.box(K.STATIC, .15, 6.6, .15, 0x888888, VX - 2.4, 3.3, -1.3); K.box(K.STATIC, .15, 6.6, .15, 0x888888, MX + 2.4, 3.3, -1.3);
K.glow(VX, 4.8, -2.5, 3, 0xfff0c0, { halo: true, op: .5 }); K.glow(MX, 4.8, -2.5, 3, 0xfff0c0, { halo: true, op: .5 });
// le canapé que madame emporte
const sofa = new K.THREE.Group(); K.scene.add(sofa);
K.box(sofa, 4, 1.1, 1.9, 0xc4281c, 0, .75, 0, { round: .2 }); K.box(sofa, 4, 1.9, .6, 0xc4281c, 0, 1.4, -.75, { round: .25 });
K.box(sofa, .6, 1.5, 1.9, 0xa82018, -2, 1.0, 0, { round: .2 }); K.box(sofa, .6, 1.5, 1.9, 0xa82018, 2, 1.0, 0, { round: .2 });

// ---- personnages ----
const base = { hat: 'hair', hairColor: 0x6a4a2a, pants: 0x2a3550, shoes: P.brown, face: 'smug' };
const p22 = K.avatar({ ...base, outfit: 'polo', shirt: 0xffffff, vest: 0x2a3550 });
const p22s = K.avatar({ ...base, outfit: 'polo', shirt: 0xffffff, vest: 0x2a3550, prop: 'sign:POUR ET CONTRE' });
const p35 = K.avatar({ ...base, outfit: 'suit', shirt: 0x5a6a80, tie: 0x9ec8f0, pants: 0x5a6a80, prop: 'laptop', glasses: true });
const p42 = K.avatar({ ...base, outfit: 'polo', shirt: 0x9ec8f0, vest: 0x2a3550, glasses: true });
const grey = { ...base, hairColor: 0x8a8a8a, glasses: true };
const p48 = K.avatar({ ...grey, outfit: 'polo', shirt: 0xf2f2f2, vest: 0x2a3550, prop: 'glass' });
const p48b = K.avatar({ ...grey, outfit: 'polo', shirt: 0xf2f2f2, vest: 0x2a3550, prop: 'croissant' });
const wife = K.avatar({ outfit: 'dress', shirt: 0xb58ad8, hat: 'long', hairColor: 0xc9a24a, skin: P.skin2, face: 'flat' });
const etudNon = K.crowd(3, 1995, -1, 2.4, { hats: ['beanie', 'curly', 'long'], props: ['sign:NON !', 'megaphone', 'sign:NON !'], seed: 4, face: 'shout' });
const etudOui = K.crowd(3, 2005, -1, 2.4, { outfits: ['polo', 'jacket', 'polo'], hats: ['hair', 'hair', 'bun'], props: ['sign:OUI !', '', 'sign:OUI !'], seed: 9, face: 'happy' });
const salaries = K.crowd(4, 1200, 2.5, 3, { outfits: ['tee', 'polo', 'jacket', 'hoodie'], seed: 5, face: 'sad', props: ['mug', '', 'briefcase', ''] });
const vegans = K.crowd(3, VX, 1.2, 2.2, { hats: ['beanie', 'curly', 'bun'], outfits: ['hoodie', 'tee', 'tee'], props: ['glass', '', 'glass'], seed: 31, face: 'smile' });
const beaufs = K.crowd(3, MX, 1.2, 2.2, { hats: ['cap', 'bald', 'cap'], outfits: ['polo', 'tee', 'polo'], props: ['glass', 'glass', ''], seed: 17, face: 'grin' });
const all = [p22, p22s, p35, p42, p48, p48b, wife, ...etudNon, ...etudOui, ...salaries, ...vegans, ...beaufs];
const hideAll = () => { all.forEach(a => a.hide(true)); sofa.visible = false; };
const put = (av, s, dx = 0, dz = 0, ry) => av.hide(false).at(s.x + dx, s.z + dz, ry ?? s.ry ?? 0);
const showCrowds = (t, pose, face) => { [...vegans, ...beaufs].forEach((v, i) => v.hide(false).pose(typeof pose === 'function' ? pose(i) : pose, t + i * .3).setFace(face, t)); };
// les deux camps se tournent vers la haie (vers Pierre-Yves)
const faceHedge = () => { vegans.forEach(v => v.g.rotation.y = .9); beaufs.forEach(v => v.g.rotation.y = -.9); };
const HEDGE = { x: HX, z: 3.6, ry: 0 };

const SC = {
  // ouverture à froid : viré des deux barbecues le même soir
  hook(t, lt) { hideAll(); showCrowds(t, i => (i % 3 === 1 ? 'angry' : 'point'), 'angry'); faceHedge();
    put(p48, HEDGE).pose(t < W('chut') - .1 ? 'shrug' : 'cry', t).setFace(t < W('virer') ? 'worried' : 'sad', t);
    K.cuts([[0, (l, k) => K.orbit(p48, 'wide', -.35, -.15, k, { h: 'high', fov: 60 })],
            [W('deux') - .1, (l, k) => K.push(p48, 'medium', k, { h: 'eye', side: .15 })],
            [W('même') - .1, (l, k) => K.push(p48, 'close', k, { h: 'low', side: -.2 })]], lt, dur('hook'));
    return K.card(t, 0, 490, 1030, 600, ['🥗 VIRÉ DU VÉGAN', '🌭 VIRÉ DES MERGUEZ'])
      + K.stamp(t, W('centriste'), 490, 660, 'CENTRISTE MOU', K.C.red, -7, 66); },
  // comment on en arrive là ?
  question(t, lt) { hideAll(); showCrowds(t, i => (i % 2 ? 'laugh' : 'drink'), 'laugh'); put(p48b, HEDGE, 0, 1.5).pose('sit', t).setFace('sad', t); p48b.sitY = -.1;
    K.drone(V(HX + 8, 16, 22), V(HX + 3, 9, 15), V(HX, 2, 0), V(HX, 1.5, 2), lt / dur('question'), 58);
    return K.card(t, r0('question'), 490, 640, 640, ['COMMENT ON', 'EN ARRIVE LÀ ?']) + K.stamp(t, W('retour'), 490, 1040, '⏪ RETOUR À 22 ANS', K.C.red, -5, 62); },
  // 22 ans : la fac, « en même temps », les deux pétitions
  fac(t, lt) { hideAll();
    etudNon.forEach((v, i) => v.hide(false).pose(i === 1 ? 'shout' : 'armsUp', t + i * .4).setFace('shout', t));
    etudOui.forEach((v, i) => v.hide(false).pose(i === 1 ? 'clap' : 'armsUp', t + i * .4).setFace('happy', t));
    const sig = t >= W('signe') - .1;
    const P22 = sig ? p22s : p22;
    put(P22, FAC.square, 0, 3, 0).pose(sig ? [[0, 'present'], [W('pour') - .1, 'proud']] : [[0, 'proud'], [W('devise') - .1, 'shrug']], t)
      .setFace(t < W('devise') - .1 ? 'smug' : t < W('pour') - .1 ? 'grin' : 'wink', t);
    K.cuts([[0, (l, k) => K.drone(V(2014, 12, 26), V(2006, 7, 17), V(2000, 5, -6), V(2000, 2.5, 4), k, 56)],
            [rel('chemise', 0, 'fac'), (l, k) => K.crane(p22, 'full', 'high', 'low', k, { side: .2 })],
            [rel('zéro', 0, 'fac'), (l, k) => K.push(p22, 'medium', k, { h: 'low', side: -.2 })],
            [rel('devise', 0, 'fac'), (l, k) => K.push(p22, 'close', k, { h: 'low', side: .15 })],
            [rel('fac', 0, 'fac'), (l, k) => K.move(p22, 'full', 'wide', k, { h: 'eye', side: .3 }, { h: 'high', side: .2, fov: 60 })],
            [rel('pétition', 1, 'fac'), (l, k) => K.push(p22, 'medium', k, { h: 'low', side: -.25 })],
            [rel('chut', 3, 'fac'), (l, k) => K.push(p22, 'close', k, { h: 'low', side: .1 })]], lt, dur('fac'));
    return K.ageBadge(t, r0('fac'), 800, 600, 22)
      + (t < W('zéro') - .1 ? K.card(t, W('chemise'), 490, 1020, 600, ['👔 CHEMISE BLANCHE', 'PULL SUR LES ÉPAULES']) : '')
      + (t >= W('zéro') - .1 && t < W('devise') - .1 ? K.card(t, W('zéro'), 490, 1020, 600, ['🧠 ZÉRO AVIS', 'DEPUIS LA MATERNELLE']) : '')
      + (t >= W('devise') - .1 && t < W('fac') - .1 ? K.stamp(t, W('même', 1), 490, 1040, '« EN MÊME TEMPS »', K.C.red, -5, 64) : '')
      + (t >= W('fac') - .1 && t < W('pétition', 1) - .1 ? K.card(t, W('pétition'), 490, 1020, 560, ['✍️ PÉTITION', 'CONTRE LA RÉFORME']) : '')
      + (t >= W('pétition', 1) - .1 && t < W('chut', 3) - .1 ? K.card(t, W('pétition', 1), 490, 1020, 560, ['✍️ ET LA PÉTITION', 'POUR LA RÉFORME']) : '')
      + (t >= W('chut', 3) - .1 ? K.stamp(t, W('chut', 3), 490, 1030, 'POUR ET CONTRE', K.C.red, 6, 70) : ''); },
  // 35 ans : consultant à 2 000 €/jour, vire 40 salariés « avec bienveillance »
  conseil(t, lt) { hideAll(); const fired = t >= W('vire') - .1;
    salaries.forEach((v, i) => v.hide(false).pose(fired ? (i % 2 ? 'cry' : 'facepalm') : (i % 2 ? 'typing' : 'idle'), t + i * .3).setFace(fired ? 'cry' : 'flat', t));
    put(p35, OFF.front, 0, 1, 0).pose([[0, 'present'], [W('oui') - .1, 'shrug'], [W('vire') - .1, 'point'], [W('opportunité') - .1, 'present'], [W('tocard') - .1, 'proud']], t)
      .setFace(t < W('vire') - .1 ? 'smug' : t < W('tocard') - .1 ? 'smile' : 'grin', t);
    K.cuts([[0, (l, k) => K.orbit(p35, 'wide', -.5, -.2, k, { h: 'high' })],
            [rel('deux', 1, 'conseil'), (l, k) => K.push(p35, 'medium', k, { h: 'eye', side: .3 })],
            [rel('oui', 0, 'conseil'), (l, k) => K.push(p35, 'close', k, { h: 'low', side: -.2 })],
            [rel('vire', 0, 'conseil'), (l, k) => K.orbit(p35, 'full', .5, .2, k, { h: 'eye' })],
            [rel('opportunité', 0, 'conseil'), (l, k) => K.push(p35, 'medium', k, { h: 'low', side: .2 })],
            [rel('tocard', 0, 'conseil'), (l, k) => K.push(p35, 'close', k, { h: 'low', side: -.1 })]], lt, dur('conseil'));
    return K.ageBadge(t, r0('conseil'), 800, 600, 35)
      + (t < W('oui') - .1 ? K.card(t, W('deux', 1), 490, 1020, 540, ['💼 CONSULTANT', '2 000 € / JOUR']) : '')
      + (t >= W('oui') - .1 && t < W('vire') - .1 ? K.card(t, W('oui'), 490, 1020, 600, ['« NI OUI, NI NON,', 'BIEN AU CONTRAIRE »']) : '')
      + (t >= W('vire') - .1 && t < W('opportunité') - .1 ? K.card(t, W('vire'), 490, 1020, 560, ['🗑️ 40 VIRÉS', '💗 AVEC BIENVEILLANCE']) : '')
      + (t >= W('opportunité') - .1 && t < W('tocard') - .1 ? K.card(t, W('opportunité'), 490, 1020, 600, ['« UNE OPPORTUNITÉ', 'DE REBOND »']) : '')
      + (t >= W('tocard') - .1 ? K.stamp(t, W('tocard'), 490, 1030, 'QUEL TOCARD', K.C.red, -6, 80) : ''); },
  // 42 ans : « tu m'aimes ? » « en même temps… » elle part avec le canapé
  couple(t, lt) { hideAll(); const gone = t >= W('part') - .1; const k = K.clamp((t - W('part')) / 1.6, 0, 1);
    const SP = { x: 1004, z: 1.5 };
    put(p42, SP, -1.6, 0, .35).pose([[0, 'idle'], [W('répond') - .1, 'shrug'], [W('part') - .1, 'scared']], t).setFace(t < W('répond') - .1 ? 'flat' : t < W('part') - .1 ? 'smug' : 'shock', t);
    if (!gone) put(wife, SP, 1.6, 0, -.35).pose(t < W('répond') - .1 ? 'talk' : 'cross', t).setFace(t < W('répond') - .1 ? 'worried' : 'angry', t);
    else { wife.hide(false).at(1006 + k * 7, 3, Math.PI / 2).pose('armsUp', t).setFace('angry', t); }
    sofa.visible = true;
    if (!gone) { sofa.position.set(1008, 0, -1); sofa.rotation.set(0, 0, 0); } else { sofa.position.set(1006 + k * 7, 4.4, 3); sofa.rotation.set(0, Math.PI / 2, 0); }
    K.cuts([[0, (l, k2) => K.move(p42, 'full', 'medium', k2, { h: 'eye', side: .3 }, { h: 'eye', side: .1 })],
            [rel('m\'aimes', 0, 'couple'), (l, k2) => K.push(wife, 'close', k2, { h: 'low', side: -.2 })],
            [rel('répond', 0, 'couple'), (l, k2) => K.push(p42, 'close', k2, { h: 'low', side: .2 })],
            [rel('part', 0, 'couple'), (l, k2) => K.orbit(p42, 'wide', -.2, .2, k2, { h: 'high', dx: 3 })]], lt, dur('couple'));
    return K.ageBadge(t, r0('couple'), 800, 600, 42)
      + (t < W('répond') - .1 ? K.card(t, W('m\'aimes'), 490, 1060, 480, ['💍 « TU M\'AIMES ? »']) : '')
      + (t >= W('répond') - .1 && t < W('part') - .1 ? K.card(t, W('oui', 1), 490, 1060, 640, ['« OUI… EN MÊME TEMPS,', 'FAUT NUANCER »']) : '')
      + (gone ? K.stamp(t, W('canapé'), 490, 1040, 'ADIEU LE CANAPÉ', K.C.red, -6, 70) : ''); },
  // 48 ans : fête des voisins, il fait les deux barbecues
  fete(t, lt) { hideAll(); const tV = W('écolos') - .1, tB = W('beaufs') - .1;
    vegans.forEach((v, i) => v.hide(false).pose(t >= tV && t < tB ? 'clap' : (i % 2 ? 'drink' : 'talk'), t + i * .3).setFace(t >= tV && t < tB ? 'happy' : 'smile', t));
    beaufs.forEach((v, i) => v.hide(false).pose(t >= tB ? 'laugh' : (i % 2 ? 'drink' : 'talk'), t + i * .3).setFace(t >= tB ? 'laugh' : 'grin', t));
    let x = HX, ry = 0, pose = 'walk', av = p48;
    if (t < W('droite') - .1) { x = VX + 2.5; ry = -.6; pose = 'idle'; av = p48b; }
    else if (t < W('deux', 2) - .1) { x = MX - 2.5; ry = .6; pose = 'drink'; }
    else if (t < tV) { x = K.lerp(MX - 2.5, VX + 2.5, K.clamp((t - W('deux', 2)) / 1.2, 0, 1)); ry = -Math.PI / 2; pose = 'walk'; }
    else if (t < tB) { x = VX + 2.5; ry = -.6; pose = 'point'; av = p48b; }
    else { x = MX - 2.5; ry = .6; pose = 'shout'; }
    av.hide(false).at(x, 3.8, ry).pose(pose, t).setFace(t >= tV ? 'grin' : 'smug', t);
    K.cuts([[0, (l, k) => K.drone(V(HX - 2, 15, 24), V(HX, 10, 17), V(HX, 2, -1), V(HX, 2, 1), k, 60)],
            [rel('gauche', 0, 'fete'), (l, k) => K.push(p48b, 'medium', k, { h: 'eye', side: -.3 })],
            [rel('droite', 0, 'fete'), (l, k) => K.drone(V(MX - 1, 6.5, 15), V(MX - 2, 5.5, 13), V(MX - 1.5, 2.5, 2), V(MX - 2, 2.5, 2.5), k, 52)],
            [rel('deux', 2, 'fete'), (l, k) => K.orbit(p48, 'wide', -.2, .1, k, { h: 'high', fov: 60 })],
            [rel('écolos', 0, 'fete'), (l, k) => K.push(p48b, 'medium', k, { h: 'eye', side: .25 })],
            [rel('beaufs', 0, 'fete'), (l, k) => K.push(p48, 'medium', k, { h: 'eye', side: -.25 })]], lt, dur('fete'));
    return K.ageBadge(t, r0('fete'), 800, 600, 48)
      + (t < W('gauche') - .1 ? K.card(t, W('fête'), 490, 1020, 540, ['🎉 FÊTE', 'DES VOISINS']) : '')
      + (t >= W('gauche') - .1 && t < W('droite') - .1 ? K.card(t, W('gauche'), 490, 1020, 520, ['🥗 À GAUCHE :', 'BBQ VÉGAN']) : '')
      + (t >= W('droite') - .1 && t < W('deux', 2) - .1 ? K.card(t, W('droite'), 490, 1020, 520, ['🌭 À DROITE :', 'MERGUEZ']) : '')
      + (t >= W('deux', 2) - .1 && t < tV ? K.stamp(t, W('deux', 2), 490, 1030, 'IL FAIT LES DEUX', K.C.red, -5, 64) : '')
      + (t >= tV && t < tB ? K.card(t, W('viande'), 490, 1060, 560, ['« LA VIANDE,', 'C\'EST UN CRIME »']) : '')
      + (t >= tB ? K.card(t, W('écolos', 1), 490, 1060, 560, ['« LES ÉCOLOS ?', 'DES KHMERS VERTS »']) : ''); },
  // la haie fait 30 cm : tout le monde a entendu, les deux camps unis contre lui
  chute(t, lt) { hideAll(); const heard = t >= W('tout') - .1, out = t >= W('dégage') - .1, uni = t >= W('rassemblé') - .1;
    showCrowds(t, i => (out ? (uni ? (i % 2 ? 'cross' : 'point') : 'point') : heard ? 'scared' : (i % 2 ? 'drink' : 'talk')), out ? 'angry' : heard ? 'shock' : 'smile');
    if (heard) faceHedge();
    if (!heard) p48.hide(true);
    if (heard) put(p48, HEDGE).pose(out ? (t >= W('chut', 6) - .1 ? 'cry' : 'scared') : heard ? 'facepalm' : 'idle', t).setFace(out ? 'cry' : heard ? 'worried' : 'smug', t);
    K.cuts([[0, (l, k) => K.drone(V(HX + 2, 10, 12), V(HX + 1, 8.5, 10.5), V(HX, .3, -1.5), V(HX, .3, -2), k, 52)],
            [rel('tout', 0, 'chute'), (l, k) => K.orbit(p48, 'wide', -.3, 0, k, { h: 'high', fov: 60 })],
            [rel('dégage', 0, 'chute'), (l, k) => K.orbit(p48, 'wide', .2, -.05, k, { h: 'high', fov: 60 })],
            [rel('rassemblé', 0, 'chute'), (l, k) => K.drone(V(HX - 6, 14, 22), V(HX + 6, 16, 22), V(HX, 2, 0), V(HX, 2, 1), k, 60)],
            [rel('chut', 6, 'chute'), (l, k) => K.push(p48, 'medium', k, { h: 'eye', side: -.15 })]], lt, dur('chute'));
    return (t < W('tout') - .1 ? K.card(t, W('haie'), 490, 1020, 480, ['🌿 LA HAIE :', '30 CM']) : '')
      + (heard && !out ? K.card(t, W('tout'), 490, 1020, 560, ['👂 TOUT LE MONDE', 'A ENTENDU']) : '')
      + (out && !uni ? K.stamp(t, W('dégage'), 490, 1030, 'DÉGAGE, LA GIROUETTE !', K.C.red, -5, 54) : '')
      + (uni && t < W('contre', 1) - .1 ? K.card(t, W('rassemblé'), 490, 1020, 560, ['🤝 LA RUE ENFIN', 'RASSEMBLÉE…']) : '')
      + (t >= W('contre', 1) - .1 ? K.stamp(t, W('contre', 1), 490, 1060, 'CONTRE LUI', K.C.red, 6, 84) : ''); },
  fin(t, lt) { hideAll(); showCrowds(t, i => (i % 2 ? 'laugh' : 'drink'), 'laugh'); put(p48b, HEDGE, 0, 1.5).pose('sit', t).setFace('sad', t); p48b.sitY = -.1;
    K.orbit(p48b, 'full', -.3, -.6, lt / dur('fin'), { h: 'high' });
    return K.stamp(t, W('abonne-toi'), 490, 720, ' ABONNE-TOI ', K.C.red, -6, 74) + K.card(t, W('demain'), 490, 1020, 560, ['DEMAIN :', 'UN AUTRE CLICHÉ']); },
};
const MOODS = { hook: 'night', question: 'dusk', fac: 'day', conseil: 'interior', couple: 'interior', fete: 'golden', chute: 'dusk', fin: 'night' };
K.start({ scenes: SC, moods: MOODS });
