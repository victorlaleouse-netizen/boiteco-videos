# Série « Clichés » : runbook d'un épisode

Une vidéo TikTok verticale de 62 à 75 s (OBLIGATOIRE : plus d'une minute, sinon pas de rémunération TikTok) dont le titre montre en clair le paradoxe du personnage, une mini-histoire racontée par une voix off, qui finit sur une chute où le personnage est rattrapé par ses contradictions. Style 3D « jeu de blocs » façon Roblox (depuis le 25/11, section 5), sous-titres mot à mot en capitales avec le mot clé en jaune, gimmick « CHUT CHUT CHUT » (section 5 ter). Référence : `episodes3d/c001_baptiste_3d/`.

## 0. Garde-fous budget (avant tout)
- ElevenLabs : `account_get_usage`. Crédits restants = character_limit − character_count. S'il en reste moins de 1 500, ne fais rien et préviens Victor.
- Buffer : `list_posts` (organizationId 6b054fe1f6bf23fb46b084e9, channelIds [6b0550098541f09ecb86c06b], status ["scheduled"]). Si 10 posts sont déjà programmés, ne fais rien et préviens Victor.
- UNE SEULE prise de voix par vidéo (`generations_count: 1`). Ne régénère jamais une voix « pour mieux » : seulement si la génération a échoué, et une fois au maximum.

## 1. Mise en place (session neuve)
```sh
cd /home/claude/boiteco-videos && git pull
# bibliothèque de rendu Lemo-Opuscar
[ -f ~/lemo-opuscar/AGENTS.md ] || git clone --quiet --depth 1 --filter=blob:none --sparse --branch main https://github.com/lemomo-ai/lemo-opuscar.git ~/lemo-opuscar
cd ~/lemo-opuscar && git sparse-checkout set --no-cone '/*' '!/styles/*/demo/' '!/styleboard/' '!/docs/readme/' && git config lemo.managed true
sh plugin/skills/lemo-opuscar/scripts/setup.sh        # affiche LIB=...
sh plugin/skills/lemo-opuscar/scripts/setup.sh deps   # Node, Chromium, venv Python (quelques minutes)
# ffmpeg 7 (mux.sh le demande)
pip install --break-system-packages -q imageio-ffmpeg
mkdir -p ~/bin && ln -sf "$(python3 -c 'import imageio_ffmpeg,os;print(os.path.dirname(imageio_ffmpeg.__file__))')"/binaries/ffmpeg-linux-x86_64-v* ~/bin/ffmpeg
export PATH=~/bin:$PATH LIB=~/lemo-opuscar
```

## 2. Choisir le cliché
- Fais d'abord `git pull` (deux épisodes peuvent être produits le même jour). Lis `cliches.log` : ne reprends jamais un personnage ni une chute déjà faits.
- Fais tourner l'échiquier, dans cet ordre de bords, en reprenant là où le log s'est arrêté : gauche, droite, centre / libéral, écolo, « apolitique », extrême gauche, extrême droite, réac, start-up nation, militant, puis on recommence. Exemples de personnages : l'insoumis en fac de socio qui vit chez ses parents, le néo-réac qui regrette « la France d'avant » depuis sa Tesla, l'écolo qui prend l'avion 6 fois par an, le macroniste de LinkedIn, le « je suis pas raciste mais », le militant qui fait la révolution sur Twitter, le boomer chaînes info, le souverainiste qui achète tout sur Amazon, le coach crypto anti-système, la bobo du 11e qui vote pour la décroissance, l'élu local qui inaugure un rond-point, le lycéen anar qui demande 50 € à papa…
- Personnages INVENTÉS avec un prénom courant. JAMAIS un vrai politicien, parti nommé de façon diffamatoire, journaliste ou personne réelle.

## 2 bis. LES 2 PREMIÈRES SECONDES (priorité n°1, analyse du 25/11)
Statistiques de Clémence (c002) : 239 vues, temps moyen 13 s, 1,9 % jusqu'au bout, et la courbe de rétention s'effondre à 0:01 (environ 70 % des gens partent dans la première seconde) ; ceux qui restent regardent presque tout. L'histoire fonctionne, l'accroche non. Règles :
1. **Titre = le paradoxe en clair** (règles du 30/11, prioritaires) : `window.EP_TITLE = ['<PRÉNOM> <ce qu'il prêche>', '… <ce qu'il finit par faire>']`, deux lignes de 30 caractères maximum, mots concrets (impôts, école privée, chômage, avion), compréhensible seul en une seconde. Jamais « <CLICHÉ> ULTIME ?! », « NIVEAU MAX ?! », « EN PLS ?! ». L'âge va dans `ageBadge`, pas dans le titre. Exemples : ['LAURENT CRACHE SUR LES IMPÔTS', '… ET SE FAIT SOIGNER GRATIS'] ; ['THIBAULT SE MOQUE DES CHÔMEURS', '… ET FINIT AU CHÔMAGE'].
2. **Accroche (voix de 0 à 4 s)** : le même paradoxe en deux phrases courtes, 22 mots maximum : qui il est et ce qu'il prêche, puis ce qu'il fait aujourd'hui. Le prénom est dit, chaque pronom renvoie à quelqu'un de déjà nommé, aucun détail qu'on ne comprend qu'après la vidéo. La voix démarre à 0,0 s.
3. **Image 0 complète** : bandeau titre, personnage et un objet qui le contredit dès le premier cadre.
4. **Question précise** dite par la voix (« Comment un anti-impôts finit à l'hôpital public ? »), sans carte à l'écran, puis « Retour à ses <âge> ans ». La chute finale doit y répondre clairement.
5. **Test obligatoire avant la voix** : relis titre et accroche comme quelqu'un qui ne connaît rien à l'épisode ; il doit pouvoir dire qui, ce qu'il prêche et ce qu'il fait. Sinon réécris.
6. **Buffer** : `metadata.tiktok.title` = la phrase paradoxe (60 caractères maximum, jamais « Voici <Prénom> ») ; text = le paradoxe + 1 ou 2 emojis + hashtags.
7. Fin : la dernière image renvoie à la première (même objet, même phrase), pour que le spectateur relance la vidéo.

## 3. Écrire le texte (le plus important)
Ton : trash, mordant, cynique, limite, exactement comme les vidéos de référence que Victor a envoyées : on se moque sans pitié du cliché, de ses contradictions, de sa mauvaise foi, de son train de vie. Escalade absurde, détails ultra précis (prix, marques génériques, chiffres), retournements secs.
- 170 à 190 mots (≈ 58 à 65 s de voix, ≈ 1 100 à 1 250 crédits ElevenLabs), phrases courtes, présent de narration, voix off à la 3e personne. La durée finale passe au-dessus de 61 s grâce aux pauses comiques (section 5), pas en rallongeant la voix.
- Structure : accroche paradoxe + question (section 2 bis) → « Retour à ses <âge> ans » → présentation du cliché avec 2 ou 3 détails qui posent le personnage → 3 ou 4 scènes de sa vie (soirée, repas de famille, boulot, réseaux, manif, vacances…) → la contradiction qui monte → une chute sèche, ironique, qui le retourne contre lui-même → « Abonne-toi. Demain, c'est le tour d'un autre cliché. »
- Écris les nombres en lettres dans le texte envoyé à ElevenLabs. Tu peux mettre UNE balise d'intention ([amused], [sarcastic], [laughs softly]) au maximum deux fois.
- Limites qui ne bougent pas (elles protègent le compte et la rémunération) : on se moque des opinions, des postures et des modes de vie, jamais de l'origine, de la couleur de peau, de la religion, de l'orientation sexuelle, du genre ou d'un handicap ; pas d'insultes racistes, homophobes ou sexistes, pas de contenu sexuel, pas d'appel à la violence, pas de fausse information présentée comme vraie, pas de vraie personne. Gros mots et insultes légères tolérés pour la chute (« connard », « feignasses », « bordel »), deux ou trois maximum par vidéo, jamais visant un groupe protégé.
- Équilibre : sur toute la série, chaque bord doit en prendre autant.

## 3 ter. Accroche trash mais claire (remplacé le 30/11)
Le ton reste trash et mordant (une insulte est permise si la phrase reste claire : « tocard », « beauf », « hypocrite »), mais le titre et l'accroche suivent les règles de la section 2 bis : le paradoxe du personnage en clair, rien d'incompréhensible sans avoir vu la vidéo. Les limites de la section 3 ne bougent pas.

## 3 bis. Leçons des vidéos de référence (envoyées par Victor le 24/11)
On reprend les MÉCANIQUES, jamais les blagues, les prénoms ni les dessins de ces créateurs.
- **Titre-accroche à l'écran pendant toute la vidéo** : `window.EP_TITLE` = le paradoxe en clair (section 2 bis), bandeau en haut, automatique.
- **La biographie en accéléré** : on suit le personnage à travers les âges (17, 18, 22, 25, 28, 30, 35 ans…) avec `ageBadge()` à chaque étape. Chaque étape = un lieu, un gag, un prix ou un chiffre précis. Le personnage finit par devenir exactement ce qu'il détestait (le militant anti-patrons devient le patron qui traite ses livreurs de feignasses ; l'écolo finit avec une villa et une piscine ; le réac finit en coloc chez sa fille).
- **Rappels (callbacks)** : un objet du début revient à la fin, retourné contre lui (le même mégaphone, le même tee-shirt, la même phrase).
- **Surcouches (règles du 30/11)** : le centre de l'image (y 580 à 1180) est réservé à la scène et au personnage, jamais de carte ni de tampon. Tampons (`K.stamp`, une ligne, taille 56 max) en haut vers y 530 ; cartes (`K.card`, UNE ligne, largeur 560 max) en bas vers y 1400. Un seul élément à la fois, 2,5 s maximum, 8 à 10 sur toute la vidéo ; le reste passe par la voix, les sous-titres, les objets et le décor 3D.
- **Tampons et étiquettes** (dans les emplacements ci-dessus, ou en 3D sur les objets) : `stamp(t,t0,490,530,'PAS TOUCHE !')`, étiquettes sur les objets (« sweat du Che », « keffieh de chez Zara », « payé en compliments », « net à payer : 0 € »).
- **Mots rouges** : les insultes, verdicts et chutes vont dans `KEY_RED` (make_timeline.py) et s'affichent en rouge ; les mots clés neutres restent en jaune (`KEY`).
- **Variante de format** possible un jour sur trois : série « Aujourd'hui : ce <cliché> qui… » (présentation, puis une liste de travers qui s'enchaînent : crypto à 200 €, appli de signaux, « c'est la faute des baleines », repas de Noël où il explique la vie à mamie), fond clair, gros texte animé en haut.
- **Durée** : les références font 70 à 90 s. Vise 65 à 75 s avec 170 à 190 mots + pauses (≈ 1 100 à 1 250 crédits), pas plus, à cause du budget ElevenLabs.
- **Banque d'arcs** (à varier, un bord par jour) : l'ado anar fils de notaire → patron ; l'écolo à vélo → SUV et Bali ; le réac « c'était mieux avant » → appli de rencontre à 60 ans ; le libéral anti-État → subventions ; le militant des réseaux → n'a jamais voté ; le complotiste « fais tes recherches » → vend des compléments alimentaires ; le centriste « en même temps » → incapable de choisir un menu ; le souverainiste → tout acheté sur un site chinois ; le syndicaliste de LinkedIn → coach en « leadership bienveillant ».

## 4. Voix (ElevenLabs, connecteur)
1. `creative_create_flow` (nom « Clichés #NNN – Prénom »).
2. `creative_generate_speech` : flow_id, voice_id `3Tp5mYhT9wrfnry9pzvV` (Hugo – Punchy French Creator), model_id `eleven_v4`, `generations_count: 1`, prompt = le texte.
3. Attends ~25 s, puis `creative_get_flow_run_status` (flow_id, session_ids) → `media[0].url` ; télécharge-le avec curl en `voice/vo.mp3`, puis `ffmpeg -i voice/vo.mp3 -ar 48000 -ac 1 voice/vo.wav`.
4. `creative_transcribe_audio` (model_id `eleven_scribe_v1`, flow_id, connect_from [node_id de la voix]) — gratuit. Attends ~15 s, `creative_get_flow_run_status` → `transcripts[0].words_download_url` ; télécharge-le en `voice/words.json`.

## 5. Animation (3D « jeu de blocs », look Roblox, kit v2 du 25/11)
La série est en 3D : avatars en blocs façon Roblox, vrai quartier pavillonnaire (maisons variées, voitures, lampadaires, clôtures, collines), intérieurs meublés fermés, lumières jour / golden / soir / nuit / intérieur, occlusion ambiante, caméra qui bouge en permanence avec des coupes franches. Référence obligatoire à relire avant d'écrire : `episodes3d/c001_baptiste_3d/episode.js`. L'ancien kit 2D (`kit/`) ne sert plus que pour `make_timeline.py` et `mix.py`.
- Crée `episodes3d/cNNN_<slug>/` ; copie `kit3d/index.html`, `kit3d/*.js`, `kit3d/fonts/`, `kit/make_timeline.py`, `kit/mix.py`.
- Édite `make_timeline.py` comme avant (`PAUSES`, `S`, `KEY`, `KEY_RED` ; mets `CHUT` dans `KEY_RED`) et lance-le.
- Écris `episode.js` (module ES, `import * as K from './toon3d.js'`) :
  - `window.EP_TITLE = [...]`.
  - Décors (n'en construis que ceux qui servent, chacun à son abscisse par défaut) : `K.SETS.street(0, { party: 15 })` (route en z=8, trottoir `front` en z=3,2, jardin de la fête si `party`), `K.SETS.home(1000)` (salon + salle à manger : spots `sofa[]`, `table[]`), `K.SETS.bedroom(1100)` (spots `desk`, `bed`, `mic`; `{ podcast: true, neon: 'TEXTE' }` pour un studio, un 2e à 1150), `K.SETS.office(1200, { banner: ['NOM'], board: [...] })` (spots `front`, `desks[]`), `K.SETS.fac(2000, { title, banners })`, `K.SETS.villa(3000)` (spots `pool`, `deck`), `K.SETS.court(4000, { banner, home, guest })` (spots `center`, `stands`). Chaque fonction renvoie ses spots `{x, z, ry}`.
  - Personnages : `K.avatar({ outfit: 'hoodie'|'tee'|'polo'|'suit'|'jacket'|'dress', shirt, sleeves, pants, shoes, vest (doudoune sans manches), vestLogo, print: 'TEXTE', printColor, stars: true, tie, hat: 'hair'|'long'|'bun'|'curly'|'beanie'|'cap'|'party'|'mohawk'|'bald'|'helmet'|'headphones'|'tophat'|'crown', hairColor, hatColor, glasses: true|'sun', beard, prop: 'phone'|'laptop'|'mug'|'glass'|'money'|'ball'|'mic'|'croissant'|'megaphone'|'briefcase'|'sign:TEXTE'|'flag:#hex', face })` et des figurants `K.crowd(n, x, z, écart, { hats })`.
  - Dans chaque scène : `hideAll()`, place (`.hide(false).at(x, z, ry)` ; `av.sitY = .45` pour s'asseoir sur un lit), pose animée (`.pose(nom, t)` ou une liste `[[t0,'talk'],[t1,'shout']]` qui enchaîne en douceur : idle talk wave point present armsUp cheer shrug cross proud walk run sit sitTalk shout angry phone typing facepalm cry jump dance clap laugh think flex drink dribble lean scared sleep), visage `.setFace(nom, t)` (smile happy laugh grin smug angry shout sad shock wow shh wink talk flat cry worried sleepy cool ; le `t` fait cligner les yeux).
  - Caméra : `K.cuts([[0, (l,k) => ...], [t1 - début, (l,k) => ...]], lt, durée)` pour 2 ou 3 plans par scène, avec `K.push(av, 'close'|'medium'|'full'|'wide', k, o)`, `K.pull`, `K.orbit(av, kind, yaw0, yaw1, k, o)`, `K.move(av, kindA, kindB, k, oA, oB)`, `K.drone(p0, p1, visée0, visée1, k, fov)` pour les vues aériennes. Options : `side` (-1..1), `yaw` (0 = de face), `h: 'low'|'eye'|'high'|'top'`, `fov`, `dist`, `dx`, `dy`. Dans les pièces, la caméra est retenue à l'intérieur automatiquement. Dehors, un plan large se fait en `h: 'high'` avec `fov: 60` (sinon la caméra finit dans les maisons d'en face).
  - Surcouche : `K.card` (y 1400, une ligne), `K.stamp` (y 530, taille ≤ 56), `K.ageBadge` (en haut à droite, ex. 830, 620). Jamais rien entre y 580 et 1180 (section 3 bis).
  - Fin : `K.start({ scenes: SC, moods: { nomScène: 'day'|'golden'|'dusk'|'night'|'interior' } })`.
- Le bandeau titre, les sous-titres, la caméra à l'épaule, le petit zoom à chaque coupe et le gimmick « CHUT CHUT CHUT » (texte géant, flash, monde figé, zoom) sont automatiques.
- Cadrage (règles du 30/11) : par défaut `full` (personnage en pied, décor visible) ou `wide` ; `medium` pour les répliques ; `close` 3 fois maximum (chute, « chut », réaction forte), jamais en contre-plongée très proche. Chaque scène commence par un plan qui montre le lieu (`wide`, `h: 'high'`, fov 55 à 60 dehors ; `full` ou drone en intérieur) puis se rapproche au plus en `medium`. Mouvements lents (push ou orbite de faible amplitude), pas de push qui finit en gros plan. Les lampadaires sur le chemin de la caméra sont masqués automatiquement (`LAMPPOSTS`) ; vérifie quand même qu'aucun poteau, meuble ou grande forme sombre ne bouche une image ; les figurants dansent, rient ou réagissent ; ambiance lumineuse qui suit l'histoire (nuit pour 5 h du matin ou l'échec, golden pour la fierté, soir pour la fête finale).

## 5 ter. Le gimmick de la série : « CHUT CHUT CHUT »
Signature de la série (inspirée du « HUSS! » des vidéos 3D qui marchent, en version à nous) : chaque fois que le personnage se contredit, la voix chuchote « chut, chut, chut » et tout se fige. 3 ou 4 fois par vidéo, dont une dans les 6 premières secondes (juste après la chute en flash-forward) et une sur la chute finale.
- Dans le texte envoyé à ElevenLabs, écris-le exactement ainsi : `[whispers] Chut, chut, chut.` (une phrase à part, juste après la contradiction).
- Dans `make_timeline.py`, mets `CHUT` dans `KEY_RED` et ajoute une pause de 0,6 s après le troisième « chut » si la phrase suivante démarre trop vite.
- Le kit détecte les « chut » dans words.json et fait le reste (texte géant, flash, gel de l'image) ; `mix.py` ajoute le souffle et le coup sourd.

## 5 bis. Cadrage TikTok (OBLIGATOIRE, corrigé le 25/11 après la vidéo de Baptiste)
Sur téléphone, TikTok recouvre le haut (barre de recherche : y 0 à 250), le bas (légende, pseudo, musique, barre de progression : y 1500 à 1920) et la colonne de droite (j'aime, commentaires, partages : x 940 à 1080 entre y 700 et 1500).
- Tout texte et tout objet important tient dans x 60 à 920 et y 260 à 1480 (`SAFE` dans toon.js). Les fonds et le sol peuvent déborder, pas le reste.
- Le bandeau titre (`EP_TITLE`) est placé automatiquement sous la barre de recherche (y 272) : ne mets RIEN d'autre entre y 260 et 460 quand il est présent. Dans la scène d'accroche, pas de second gros titre « Voici X » : le bandeau suffit, le personnage occupe y 480 à 1460.
- Les sous-titres sont automatiquement à y ≈ 1270, centrés sur x 490 : laisse cette bande lisible (pas de carte ni de texte entre y 1180 et 1320).
- `slab()` se réduit tout seul au-delà de 820 px de large ; pour `T()` et les cartes, garde des textes courts.
- Contrôle : sur la planche de contrôle (section 6), vérifie chaque image en imaginant ces trois zones masquées ; si un titre, une bulle ou un visage y tombe, déplace-le.

## 6. Rendu et contrôle
```sh
cd $LIB && P=/home/claude/boiteco-videos/cliches/episodes3d/cNNN_slug
LEMO_ANGLE=swiftshader node core/render/still.mjs $P <8 à 12 instants> --size 1080x1920
.venv/bin/python core/render/sheet.py /tmp/sheet.jpg $P/stills/*.jpg --cols 6 --w 280
```
REGARDE la planche : centre de l'image dégagé (scène et personnage visibles, personnage visible au moins jusqu'à la taille, lieu reconnaissable), aucun lampadaire ni objet qui bouche le cadre, personnages entiers et lisibles (pas coupés par le cadre, pas collés à la caméra), rien qui se chevauche (têtes cachées par une carte), décor sans trou (pas de vide au bord d'une pièce), textes lisibles, sous-titres dans le cadre, gimmick visible. Corrige puis :
```sh
LEMO_ANGLE=swiftshader node core/render/video.mjs $P --size 1080x1920 --fps 24 --workers 2 --out $P/out/video.mp4   # 3D v2 : ~30-40 min avec --workers 2 (ajoute ?fast dans l'URL seulement pour des tests)
LIB=$LIB .venv/bin/python $P/mix.py      # édite d'abord la liste de mots à bruitages dans mix.py
sh core/render/mux.sh $P/out/video.mp4 $P/out/mix.wav /home/claude/boiteco-videos/videos/cliches_NNN.mp4 24 0
```
ffprobe : 1080×1920, une piste audio, durée STRICTEMENT supérieure à 61 s (sinon ajoute des pauses et refais le rendu). Supprime `$P/stills` et `$P/out` avant le commit (trop lourds).

## 7. Héberger et publier
- Ligne dans `cliches.log` (mentionne « 3D ») : `AAAA-MM-JJ | cNNN | <Prénom>, <cliché> | <bord> | <chute en une phrase> | (programmé Buffer HH:MM)`.
- `git add` épisode + vidéo + log, commit (auteur Claude), `git push origin HEAD:main`. Vérifie que `https://raw.githubusercontent.com/victorlaleouse-netizen/boiteco-videos/main/videos/cliches_NNN.mp4` répond 200.
- Buffer `create_post` : channelId `6b0550098541f09ecb86c06b`, schedulingType `automatic`, mode `customScheduled`, dueAt aujourd'hui à l'heure donnée par la tâche planifiée (19:00 ou 21:00) heure de Paris (format `AAAA-MM-JJT19:00:00+01:00`, ou maintenant + 10 min si c'est passé), assets `[{"video":{"url":<url raw>}}]`, text = la phrase paradoxe + 1 ou 2 emojis + `#humour #cliché #politique #france #fyp`, metadata `{"tiktok":{"title":<la phrase paradoxe, 60 caractères max>,"isAiGenerated":true}}`. Vérifie avec `list_posts`.
