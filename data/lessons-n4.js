// Mini-leçons de grammaire niveau N4. Même format que data/lessons.js. Identifiants préfixés « n4- ».
export const LESSONS_N4 = [
  {
    id: "n4-potentiel",
    title: "La forme potentielle : « je peux… »",
    icon: "💪",
    why: "Au restaurant, à la gare ou en cours, tu veux dire ce que tu sais ou peux faire. La forme potentielle remplace 〜ことができる, en plus court et plus naturel.",
    rule: [
      "Verbes en る (ichidan) : on retire る et on ajoute られる : 食べる (taberu) → 食べられる (taberareru).",
      "Verbes en う (godan) : la dernière syllabe passe au son « e » + る : 読む (yomu) → 読める (yomeru), 書く (kaku) → 書ける (kakeru).",
      "Irréguliers : する (suru) → できる (dekiru) ; 来る (kuru) → 来られる (korareru).",
      "Ce que tu peux faire prend が : 日本語が話せます (Nihongo ga hanasemasu).",
      "見える (mieru) et 聞こえる (kikoeru) = « ça se voit / ça s'entend » tout seul, sans effort."
    ],
    table: {
      head: ["Groupe", "Dictionnaire", "Potentiel"],
      rows: [
        ["る-verbes", "食べる (taberu)", "食べられる (taberareru)"],
        ["う-verbes", "読む (yomu)", "読める (yomeru)"],
        ["う-verbes", "書く (kaku)", "書ける (kakeru)"],
        ["う-verbes", "泳ぐ (oyogu)", "泳げる (oyogeru)"],
        ["Irréguliers", "する (suru)", "できる (dekiru)"],
        ["Irréguliers", "来る (kuru)", "来られる (korareru)"]
      ]
    },
    examples: [
      { jp: "漢字が少し読めます。", romaji: "Kanji ga sukoshi yomemasu.", fr: "Je peux lire un peu de kanji." },
      { jp: "納豆は食べられません。", romaji: "Nattou wa taberaremasen.", fr: "Je ne peux pas manger de natto." },
      { jp: "明日の朝、六時に起きられますか。", romaji: "Ashita no asa, rokuji ni okiraremasu ka.", fr: "Peux-tu te lever à six heures demain matin ?" },
      { jp: "日本語で注文できます。", romaji: "Nihongo de chuumon dekimasu.", fr: "Je peux commander en japonais." },
      { jp: "この店ではカードが使えます。", romaji: "Kono mise de wa kaado ga tsukaemasu.", fr: "On peut utiliser la carte dans ce magasin." },
      { jp: "ここから富士山が見えます。", romaji: "Koko kara Fujisan ga miemasu.", fr: "On voit le mont Fuji d'ici." }
    ],
    pitfall: {
      says: "Tu dis « 食べれる » (sans ら), comme tu l'entends à l'oral.",
      fix: "食べられます。 (Taberaremasu.) = Je peux manger.",
      why: "À l'oral, beaucoup de Japonais disent 食べれる, mais c'est familier : à l'examen et à l'écrit, on garde 食べられる."
    },
    tip: "Pour les verbes en う, pense « dernière lettre → e + ru » : yom-u → yom-eru, kak-u → kak-eru. Et retiens 見える / 聞こえる : ils décrivent ce qui se voit ou s'entend de soi-même, pas « je peux regarder ».",
    drill: [
      { q: "この漢字は難しくて、まだ読＿＿＿＿。(je ne peux pas encore lire)", ok: "めません", choices: ["めません", "みません", "まれません", "めます"], explanation: "読む → 読める (potentiel) ; au négatif poli : 読めません." },
      { q: "私は泳＿＿＿＿。(je sais nager)", ok: "げます", choices: ["げます", "ぎます", "がれます", "ぐれます"], explanation: "泳ぐ → 泳げる : la dernière syllabe ぐ devient げ. Poli : 泳げます." },
      { q: "朝六時に起き＿＿＿ますか。(pouvoir se lever)", ok: "られ", choices: ["られ", "れ", "せ", "え"], explanation: "起きる est un verbe en る : on enlève る et on ajoute られる → 起きられる." },
      { q: "日本語で注文＿＿＿＿。(je peux commander)", ok: "できます", choices: ["できます", "しられます", "されます", "すれます"], explanation: "する est irrégulier : son potentiel est できる. 注文できます = je peux commander." },
      { q: "« Je ne peux pas manger de natto » : 納豆は食べ＿＿＿＿。", ok: "られません", choices: ["られません", "れません", "べません", "られれません"], explanation: "食べる → 食べられる. Au négatif poli : 食べられません." },
      { q: "« On peut utiliser la carte » :", ok: "カードが使えます。", choices: ["カードが使えます。", "カードが使いられます。", "カードが使うます。", "カードが使えるます。"], explanation: "使う → 使える (potentiel), et l'objet prend が : カードが使えます." }
    ]
  },
  {
    id: "n4-experience",
    title: "Raconter une expérience : 〜たことがある / 〜たり〜たり",
    icon: "🧳",
    why: "« Tu as déjà mangé du natto ? », « Qu'est-ce que tu fais le week-end ? » : ces deux questions reviennent dans toutes les conversations avec des Japonais.",
    rule: [
      "Vた + ことがある (-ta koto ga aru) = j'ai déjà fait… (expérience).",
      "Négatif : Vた + ことがない / ことがありません = je n'ai jamais fait…",
      "Vたり、Vたりする (-tari, -tari suru) = faire entre autres… et… (une liste d'exemples, pas tout).",
      "Le dernier する donne le temps de la phrase : 〜たりしました (passé), 〜たりします (présent)."
    ],
    table: {
      head: ["Forme", "Exemple", "Sens"],
      rows: [
        ["Vた + ことがある", "食べたことがある (tabeta koto ga aru)", "j'ai déjà mangé"],
        ["Vた + ことがない", "行ったことがない (itta koto ga nai)", "je ne suis jamais allé"],
        ["Vたり Vたり する", "見たり、買ったりする (mitari, kattari suru)", "regarder, acheter, etc."],
        ["Adj-いたり", "暑かったり寒かったり (atsukattari samukattari)", "tantôt chaud, tantôt froid"]
      ]
    },
    examples: [
      { jp: "納豆を食べたことがありますか。", romaji: "Nattou o tabeta koto ga arimasu ka.", fr: "As-tu déjà mangé du natto ?" },
      { jp: "いいえ、まだ食べたことがありません。", romaji: "Iie, mada tabeta koto ga arimasen.", fr: "Non, je n'en ai jamais mangé." },
      { jp: "京都へ行ったことがあります。", romaji: "Kyouto e itta koto ga arimasu.", fr: "Je suis déjà allée à Kyoto." },
      { jp: "週末は寺を見たり、買い物をしたりします。", romaji: "Shuumatsu wa tera o mitari, kaimono o shitari shimasu.", fr: "Le week-end, je visite des temples, je fais les courses…" },
      { jp: "昨日は勉強したり、友達と話したりしました。", romaji: "Kinou wa benkyou shitari, tomodachi to hanashitari shimashita.", fr: "Hier, j'ai étudié, parlé avec une amie, etc." },
      { jp: "日本の天気は、暑かったり寒かったりします。", romaji: "Nihon no tenki wa, atsukattari samukattari shimasu.", fr: "Au Japon, le temps est tantôt chaud, tantôt froid." }
    ],
    pitfall: {
      says: "Tu dis « 日本へ行くことがあります » pour « je suis déjà allée au Japon ».",
      fix: "日本へ行ったことがあります。 (Nihon e itta koto ga arimasu.)",
      why: "Avec la forme du dictionnaire, 行くことがある = « il m'arrive d'y aller » (une habitude). Pour une expérience passée, il faut la forme en た."
    },
    tip: "« 〜たことがありますか ? » est LA question pour faire connaissance. Réponds はい、あります / いいえ、ありません. Et pour 〜たり〜たり, pense « quelques exemples », pas la liste complète.",
    drill: [
      { q: "« J'ai déjà mangé des sushis » : 寿司を食べ＿＿＿あります。", ok: "たことが", choices: ["たことが", "ることが", "たところが", "ているが"], explanation: "Expérience passée : Vた + ことがある → 食べたことがあります." },
      { q: "« Je ne suis jamais allé à Kyoto » : 京都へ行った＿＿＿＿。", ok: "ことがありません", choices: ["ことがありません", "ことがあります", "ところです", "ばかりです"], explanation: "Négatif de l'expérience : 〜たことがありません = je n'ai jamais…" },
      { q: "« Le week-end, je regarde des films, je dors… » : 映画を見＿＿＿、寝たりします。", ok: "たり", choices: ["たり", "て", "ながら", "ても"], explanation: "On donne deux exemples avec たり…たり + する." },
      { q: "Quelle phrase veut dire « Il m'arrive d'y aller » ?", ok: "行くことがあります。", choices: ["行くことがあります。", "行ったことがあります。", "行ったところです。", "行くはずです。"], explanation: "Vる + ことがある = il m'arrive de… ; Vた + ことがある = j'ai déjà… (expérience)." },
      { q: "飲む → « tantôt je bois, tantôt non » : 飲＿＿＿、飲まなかったりします。", ok: "んだり", choices: ["んだり", "んで", "んだら", "むと"], explanation: "飲む → 飲んだり (forme た + り). Puis 飲まなかったり : même principe au négatif." },
      { q: "納豆を食べたことが＿＿＿か。(Tu en as déjà mangé ?)", ok: "あります", choices: ["あります", "います", "します", "できます"], explanation: "La question complète : 〜たことがありますか." }
    ]
  },
  {
    id: "n4-projets",
    title: "Projets et décisions : つもり・予定・ことにする・ことになる",
    icon: "🗓️",
    why: "Pour parler de tes vacances, de ton année à Kyoto ou d'un changement de travail, il faut savoir dire qui décide : toi ou les circonstances.",
    rule: [
      "Vる + つもりだ (tsumori da) = j'ai l'intention de… (ma décision). Négatif : Vない + つもりだ.",
      "予定だ (yotei da) = c'est prévu (planning, horaires).",
      "Vよう + と思う (-you to omou) = je pense faire… (plus spontané) : 行こうと思います.",
      "Vる + ことにする (koto ni suru) = je décide de… (c'est moi qui choisis).",
      "Vる + ことになる (koto ni naru) = il est décidé que… (les circonstances ou d'autres personnes décident)."
    ],
    table: {
      head: ["Expression", "Qui décide ?", "Exemple"],
      rows: [
        ["つもりだ", "moi", "来年、日本に住むつもりです。(Rainen, Nihon ni sumu tsumori desu.)"],
        ["予定だ", "le planning", "五時に着く予定です。(Goji ni tsuku yotei desu.)"],
        ["ことにする", "moi, je choisis", "毎日走ることにしました。(Mainichi hashiru koto ni shimashita.)"],
        ["ことになる", "les circonstances, les autres", "来月、転勤することになりました。(Raigetsu, tenkin suru koto ni narimashita.)"]
      ]
    },
    examples: [
      { jp: "来年、京都で働くつもりです。", romaji: "Rainen, Kyouto de hataraku tsumori desu.", fr: "L'an prochain, j'ai l'intention de travailler à Kyoto." },
      { jp: "明日は何もしないつもりです。", romaji: "Ashita wa nani mo shinai tsumori desu.", fr: "Demain, je n'ai l'intention de rien faire." },
      { jp: "電車は八時に着く予定です。", romaji: "Densha wa hachiji ni tsuku yotei desu.", fr: "Le train est prévu pour huit heures." },
      { jp: "週末は嵐山へ行こうと思います。", romaji: "Shuumatsu wa Arashiyama e ikou to omoimasu.", fr: "Ce week-end, je pense aller à Arashiyama." },
      { jp: "毎朝、日本語を勉強することにしました。", romaji: "Maiasa, nihongo o benkyou suru koto ni shimashita.", fr: "J'ai décidé d'étudier le japonais chaque matin." },
      { jp: "来月から、新しい会社で働くことになりました。", romaji: "Raigetsu kara, atarashii kaisha de hataraku koto ni narimashita.", fr: "À partir du mois prochain, je travaillerai dans une nouvelle entreprise (c'est décidé)." }
    ],
    pitfall: {
      says: "Tu dis « 日本へ行くことになりました » pour dire « j'ai décidé d'aller au Japon ».",
      fix: "日本へ行くことにしました。 (Nihon e iku koto ni shimashita.)",
      why: "ことになる = la décision vient de l'extérieur (l'entreprise, le planning). Pour « c'est moi qui ai décidé », il faut ことにする."
    },
    tip: "ことにした = « j'ai décidé ». ことになった = « il a été décidé (pour moi) ». Au Japon, ことになりました est aussi une manière modeste d'annoncer un mariage ou une mutation.",
    drill: [
      { q: "Tu as décidé toi-même : 毎日走る＿＿＿しました。", ok: "ことに", choices: ["ことに", "ことが", "ところに", "つもりに"], explanation: "Décision personnelle : Vる + ことにする → ことにしました." },
      { q: "Ton entreprise a décidé : 来月、大阪で働く＿＿＿なりました。", ok: "ことに", choices: ["ことに", "つもりに", "ように", "はずに"], explanation: "Décision venue de l'extérieur : Vる + ことになる → ことになりました." },
      { q: "« Le train est prévu à 8 h » (horaire prévu) : 電車は八時に着く＿＿＿です。", ok: "予定", choices: ["予定", "つもり", "はず", "ところ"], explanation: "予定です = c'est prévu au planning, comme un horaire." },
      { q: "« Je n'ai pas l'intention d'y aller » : 行か＿＿＿つもりです。", ok: "ない", choices: ["ない", "なく", "ず", "たい"], explanation: "Négatif : Vない + つもりです = je n'ai pas l'intention de…" },
      { q: "« Je pense aller à Arashiyama » : 嵐山へ行こ＿＿＿思います。", ok: "うと", choices: ["うと", "ると", "たと", "ても"], explanation: "Forme volitive (行こう) + と思います = je pense faire…" },
      { q: "Quelle phrase annonce une mutation décidée par l'entreprise ?", ok: "来月、東京へ転勤することになりました。", choices: ["来月、東京へ転勤することになりました。", "来月、東京へ転勤することにしました。", "来月、東京へ転勤するつもりです。", "来月、東京へ転勤したところです。"], explanation: "ことになりました = « il a été décidé que… » ; ことにしました voudrait dire que c'est ton choix." }
    ]
  },
  {
    id: "n4-devoir",
    title: "Devoir, ne pas avoir besoin, conseiller",
    icon: "📝",
    why: "Règles de l'école, du bureau, conseils d'un médecin : pour comprendre ce qu'on doit ou ne doit pas faire, ces quatre formes sont partout.",
    rule: [
      "Vない + ければなりません / いけません = je dois… (nakereba narimasen). À l'oral : 〜ないといけません (nai to ikemasen).",
      "Vない + くてもいいです = pas besoin de… (nakute mo ii desu).",
      "Vた + ほうがいいです = tu devrais… (ta hou ga ii desu) ; conseil fort et poli.",
      "Vない + ほうがいいです = tu ferais mieux de ne pas… (nai hou ga ii desu). On met la forme négative ない, pas た.",
      "À retenir : Vて + はいけません = c'est interdit ; Vて + もいいです = c'est permis."
    ],
    table: {
      head: ["Sens", "Forme", "Exemple"],
      rows: [
        ["Obligation", "Vなければなりません", "薬を飲まなければなりません。(Kusuri o nomanakereba narimasen.)"],
        ["Obligation (oral)", "Vないといけません", "もう帰らないといけません。(Mou kaeranai to ikemasen.)"],
        ["Pas obligé", "Vなくてもいいです", "靴を脱がなくてもいいです。(Kutsu o nuganakute mo ii desu.)"],
        ["Conseil +", "Vたほうがいいです", "早く寝たほうがいいです。(Hayaku neta hou ga ii desu.)"],
        ["Conseil −", "Vないほうがいいです", "食べすぎないほうがいいです。(Tabesuginai hou ga ii desu.)"]
      ]
    },
    examples: [
      { jp: "明日までにレポートを出さなければなりません。", romaji: "Ashita made ni repooto o dasanakereba narimasen.", fr: "Je dois rendre le rapport d'ici demain." },
      { jp: "もう十時だから、帰らないといけません。", romaji: "Mou juuji dakara, kaeranai to ikemasen.", fr: "Il est déjà dix heures, je dois rentrer." },
      { jp: "ここでは靴を脱がなくてもいいです。", romaji: "Koko de wa kutsu o nuganakute mo ii desu.", fr: "Ici, pas besoin d'enlever ses chaussures." },
      { jp: "熱があるなら、薬を飲んだほうがいいですよ。", romaji: "Netsu ga aru nara, kusuri o nonda hou ga ii desu yo.", fr: "Si tu as de la fièvre, tu devrais prendre un médicament." },
      { jp: "夜遅くコーヒーを飲まないほうがいいですよ。", romaji: "Yoru osoku koohii o nomanai hou ga ii desu yo.", fr: "Tu ferais mieux de ne pas boire de café tard le soir." },
      { jp: "明日は休みだから、早く起きなくてもいいです。", romaji: "Ashita wa yasumi dakara, hayaku okinakute mo ii desu.", fr: "Demain c'est férié, pas besoin de se lever tôt." }
    ],
    pitfall: {
      says: "Tu dis « お酒を飲んだほうがいいです » pour dire « tu ferais mieux de ne pas boire d'alcool ».",
      fix: "お酒を飲まないほうがいいです。 (Osake o nomanai hou ga ii desu.)",
      why: "Conseil positif = た + ほうがいい ; conseil négatif = ない + ほうがいい. Les deux formes disent l'inverse l'une de l'autre."
    },
    tip: "なければならない est long. À l'oral, les Japonais disent surtout 〜ないと ou 〜なきゃ. Garde なければならない pour l'écrit et l'examen, et ないといけない pour parler.",
    drill: [
      { q: "« Je dois étudier » : 勉強しなければ＿＿＿＿。", ok: "なりません", choices: ["なりません", "できません", "ありません", "いいです"], explanation: "〜なければなりません = « je dois… ». On retient le bloc entier." },
      { q: "« Pas besoin de payer » : 払わ＿＿＿いいです。", ok: "なくても", choices: ["なくても", "ないでも", "なくて", "ないと"], explanation: "Vない → Vなくても + いいです = pas besoin de…" },
      { q: "« Tu devrais te reposer » : 休んだ＿＿＿いいですよ。", ok: "ほうが", choices: ["ほうが", "ことが", "ところが", "ばかりが"], explanation: "Vた + ほうがいい = « tu devrais… »." },
      { q: "« Tu ferais mieux de ne pas fumer » : たばこを吸わ＿＿＿＿いいです。", ok: "ないほうが", choices: ["ないほうが", "たほうが", "なくても", "ないでも"], explanation: "Pour déconseiller, on emploie la forme négative : 吸わない + ほうがいい." },
      { q: "« Je dois rentrer » (oral) : 帰らないと＿＿＿＿。", ok: "いけません", choices: ["いけません", "いいです", "なりたい", "ほしい"], explanation: "〜ないといけません = version orale de なければなりません." },
      { q: "Quelle phrase veut dire « Pas obligé d'enlever ses chaussures » ?", ok: "靴を脱がなくてもいいです。", choices: ["靴を脱がなくてもいいです。", "靴を脱がなければなりません。", "靴を脱いだほうがいいです。", "靴を脱いではいけません。"], explanation: "Vなくてもいい = pas besoin de… Les autres phrases disent « obligatoire », « conseillé » ou « interdit »." }
    ]
  },
  {
    id: "n4-conditions",
    title: "Si… : と・ば・たら・なら",
    icon: "🔀",
    why: "« Si tu as le temps », « quand tu arrives », « si tu vas à Kyoto » : le japonais a quatre « si ». Le choix change le ton et ce qu'on peut dire derrière.",
    rule: [
      "と (to) = résultat automatique, fait naturel : 春になると、桜が咲きます.",
      "ば (ba) = condition générale ou logique : 安ければ、買います.",
      "たら (tara) = « quand / si », le plus polyvalent (futur ou passé) : 着いたら、電話します.",
      "なら (nara) = « si c'est le cas », on rebondit sur ce que l'autre vient de dire : 京都へ行くなら、秋がいいですよ.",
      "Après と, on ne peut pas mettre d'invitation, d'ordre ni de volonté : utilise たら."
    ],
    table: {
      head: ["Forme", "Idée", "Exemple"],
      rows: [
        ["と", "automatique", "ボタンを押すと、水が出ます。(Botan o osu to, mizu ga demasu.)"],
        ["ば", "condition", "急げば、間に合います。(Isogeba, ma ni aimasu.)"],
        ["たら", "quand / si", "雨が降ったら、行きません。(Ame ga futtara, ikimasen.)"],
        ["なら", "dans ce cas", "京都なら、秋がいいです。(Kyouto nara, aki ga ii desu.)"]
      ]
    },
    examples: [
      { jp: "春になると、桜が咲きます。", romaji: "Haru ni naru to, sakura ga sakimasu.", fr: "Quand le printemps arrive, les cerisiers fleurissent." },
      { jp: "安ければ、買います。", romaji: "Yasukereba, kaimasu.", fr: "Si c'est bon marché, j'achète." },
      { jp: "駅に着いたら、電話してください。", romaji: "Eki ni tsuitara, denwa shite kudasai.", fr: "Quand vous arrivez à la gare, appelez-moi." },
      { jp: "時間があったら、一緒に行きませんか。", romaji: "Jikan ga attara, issho ni ikimasen ka.", fr: "Si tu as le temps, on y va ensemble ?" },
      { jp: "京都へ行くなら、秋がいいですよ。", romaji: "Kyouto e iku nara, aki ga ii desu yo.", fr: "Si tu vas à Kyoto, l'automne est une bonne saison." },
      { jp: "この道をまっすぐ行くと、駅があります。", romaji: "Kono michi o massugu iku to, eki ga arimasu.", fr: "En allant tout droit par cette rue, il y a la gare." }
    ],
    pitfall: {
      says: "Tu dis « 時間があると、行きましょう » (invitation avec と).",
      fix: "時間があったら、行きましょう。 (Jikan ga attara, ikimashou.)",
      why: "Après と, on ne peut pas mettre d'invitation, d'ordre ni de volonté. Pour proposer ou demander, utilise たら (ou なら)."
    },
    tip: "En cas de doute, prends たら : il marche presque partout. Garde なら pour « si c'est le cas » (tu rebondis sur ce que dit l'autre) et と pour les faits automatiques (boutons, itinéraires).",
    drill: [
      { q: "« Quand le printemps arrive… » : 春になる＿＿＿、桜が咲きます。", ok: "と", choices: ["と", "ても", "のに", "ので"], explanation: "Un fait naturel et automatique : Vる + と." },
      { q: "« Si tu as le temps, allons-y » : 時間があった＿＿＿、行きましょう。", ok: "ら", choices: ["ら", "と", "ば", "ても"], explanation: "Avec une invitation, on emploie たら : あった + ら." },
      { q: "« Si c'est bon marché, j'achète » : 安＿＿＿、買います。", ok: "ければ", choices: ["ければ", "いば", "くば", "かれば"], explanation: "Adjectif en い : い → ければ. 安い → 安ければ." },
      { q: "Ton amie dit qu'elle va à Kyoto. Tu réponds : « Si tu vas à Kyoto, il faut voir Fushimi Inari » : 京都へ行く＿＿＿、伏見稲荷を見たほうがいいですよ。", ok: "なら", choices: ["なら", "たら", "と", "ば"], explanation: "On rebondit sur ce que l'autre vient de dire : なら. 行くたら n'existe pas." },
      { q: "Pour inviter, quelle phrase est correcte ?", ok: "時間があったら、行きましょう。", choices: ["時間があったら、行きましょう。", "時間があると、行きましょう。", "時間があるのに、行きましょう。", "時間があっても、行きましょう。"], explanation: "Une invitation ne se met pas après と ni のに ni ても : on utilise たら." },
      { q: "« En appuyant sur le bouton, l'eau sort » : ボタンを押す＿＿＿、水が出ます。", ok: "と", choices: ["と", "のに", "ながら", "ように"], explanation: "Une conséquence automatique : と." }
    ]
  },
  {
    id: "n4-supposition",
    title: "Deviner et rapporter : かもしれない・はず・そうだ・ようだ・らしい",
    icon: "🔮",
    why: "Météo, rumeurs, bruits qui courent, impressions : au quotidien, on dit rarement « c'est sûr ». Ces expressions donnent la nuance exacte.",
    rule: [
      "かもしれない (kamoshirenai) = peut-être (50 %).",
      "はずだ (hazu da) = normalement, ça doit être… (je déduis à partir de ce que je sais).",
      "Radical + そうだ (sou da) = ça a l'air de… (je vois) : おいしそう (oishisou).",
      "Forme simple + そうだ = il paraît que… (j'ai entendu) : おいしいそうです.",
      "ようだ / みたいだ = on dirait que… (mon impression) ; らしい = il paraît que… (d'après des indices ou des rumeurs)."
    ],
    table: {
      head: ["Expression", "Idée", "Exemple"],
      rows: [
        ["かもしれない", "peut-être", "雨が降るかもしれません。(Ame ga furu kamoshiremasen.)"],
        ["はずだ", "logiquement", "もう着くはずです。(Mou tsuku hazu desu.)"],
        ["〜そうだ (vu)", "ça a l'air", "おいしそうです。(Oishisou desu.)"],
        ["〜そうだ (entendu)", "il paraît", "雨が降るそうです。(Ame ga furu sou desu.)"],
        ["〜ようだ / みたいだ", "on dirait", "風邪をひいたようです。(Kaze o hiita you desu.)"],
        ["〜らしい", "il paraît", "彼は来ないらしいです。(Kare wa konai rashii desu.)"]
      ]
    },
    examples: [
      { jp: "午後は雨が降るかもしれません。", romaji: "Gogo wa ame ga furu kamoshiremasen.", fr: "Cet après-midi, il va peut-être pleuvoir." },
      { jp: "バスはもうすぐ来るはずです。", romaji: "Basu wa mou sugu kuru hazu desu.", fr: "Le bus devrait arriver bientôt." },
      { jp: "このラーメン、おいしそうですね。", romaji: "Kono raamen, oishisou desu ne.", fr: "Ce ramen a l'air délicieux." },
      { jp: "天気予報によると、明日は雪が降るそうです。", romaji: "Tenki yohou ni yoru to, ashita wa yuki ga furu sou desu.", fr: "D'après la météo, il va neiger demain." },
      { jp: "田中さんは疲れているようです。", romaji: "Tanaka-san wa tsukarete iru you desu.", fr: "M. Tanaka a l'air fatigué." },
      { jp: "あの店は人気があるらしいです。", romaji: "Ano mise wa ninki ga aru rashii desu.", fr: "Il paraît que ce restaurant est populaire." }
    ],
    pitfall: {
      says: "Tu dis « おいしいそうです » pour « ça a l'air bon ».",
      fix: "おいしそうです。 (Oishisou desu.) = Ça a l'air bon.",
      why: "Pour « ça a l'air… », on enlève le い de l'adjectif : おいしい → おいしそう. おいしいそうです voudrait dire « il paraît que c'est bon » (on te l'a raconté)."
    },
    tip: "Regarde ce qui précède そう. Radical (おいしそう) = je vois. Forme simple (おいしいそう) = on me l'a dit. Une lettre de différence, deux sens complètement différents !",
    drill: [
      { q: "« Ce gâteau a l'air bon » : このケーキはおいし＿＿です。", ok: "そう", choices: ["そう", "いそう", "らしい", "かも"], explanation: "On enlève le い : おいし + そう. おいしいそう voudrait dire « il paraît que c'est bon »." },
      { q: "« Il paraît qu'il va neiger » (on me l'a dit) : 明日は雪が降る＿＿＿です。", ok: "そう", choices: ["そう", "はず", "かも", "ほど"], explanation: "Forme simple + そうです = ouï-dire : j'ai entendu qu'il allait neiger." },
      { q: "« Peut-être qu'il va pleuvoir » : 雨が降る＿＿＿＿＿。(peut-être)", ok: "かもしれません", choices: ["かもしれません", "はずです", "そうです", "ためです"], explanation: "かもしれません = peut-être, environ 50 % de chances." },
      { q: "« Normalement, il arrive à 5 h » (déduction logique) : 五時に着く＿＿＿です。", ok: "はず", choices: ["はず", "かも", "よう", "ばかり"], explanation: "はずです = « normalement » : on déduit à partir de l'horaire." },
      { q: "« Il a l'air fatigué » (mon impression) : 田中さんは疲れている＿＿＿です。", ok: "よう", choices: ["よう", "はず", "ため", "ところ"], explanation: "〜ようです = « on dirait que… », une impression fondée sur ce qu'on observe." },
      { q: "Quelle phrase veut dire « Il paraît qu'il est malade » ?", ok: "彼は病気らしいです。", choices: ["彼は病気らしいです。", "彼は病気のはずです。", "彼は病気ばかりです。", "彼は病気のところです。"], explanation: "Nom + らしい = il paraît que… (d'après ce qu'on entend)." }
    ]
  },
  {
    id: "n4-passif",
    title: "Le passif : être fait par…",
    icon: "🔁",
    why: "Le passif sert beaucoup pour parler de ce qu'on a subi : « on m'a marché sur le pied », « j'ai été félicitée ». On le trouve aussi dans les panneaux et les infos.",
    rule: [
      "Verbes en る : on enlève る et on ajoute られる : 褒める (homeru) → 褒められる (homerareru).",
      "Verbes en う : la dernière syllabe passe au son « a » + れる : 書く (kaku) → 書かれる (kakareru), 読む (yomu) → 読まれる (yomareru).",
      "する → される (sareru) ; 来る (kuru) → 来られる (korareru).",
      "La personne qui agit prend に : 先生に褒められました (Sensei ni homeraremashita).",
      "Passif « ennuyeux » : on peut subir quelque chose qui nous gêne : 雨に降られました (il a plu sur moi). Pour une œuvre : によって."
    ],
    table: {
      head: ["Dictionnaire", "Passif", "Sens"],
      rows: [
        ["褒める (homeru)", "褒められる (homerareru)", "être félicité"],
        ["書く (kaku)", "書かれる (kakareru)", "être écrit"],
        ["読む (yomu)", "読まれる (yomareru)", "être lu"],
        ["する (suru)", "される (sareru)", "être fait"],
        ["来る (kuru)", "来られる (korareru)", "subir la venue de quelqu'un"]
      ]
    },
    examples: [
      { jp: "先生に褒められました。", romaji: "Sensei ni homeraremashita.", fr: "J'ai été félicitée par mon professeur." },
      { jp: "電車で知らない人に足を踏まれました。", romaji: "Densha de shiranai hito ni ashi o fumaremashita.", fr: "Dans le train, un inconnu m'a marché sur le pied." },
      { jp: "この本は世界中で読まれています。", romaji: "Kono hon wa sekaijuu de yomarete imasu.", fr: "Ce livre est lu dans le monde entier." },
      { jp: "昨日、雨に降られました。", romaji: "Kinou, ame ni furaremashita.", fr: "Hier, je me suis fait surprendre par la pluie." },
      { jp: "金閣寺は足利義満によって建てられました。", romaji: "Kinkakuji wa Ashikaga Yoshimitsu ni yotte tateraremashita.", fr: "Le Kinkaku-ji a été construit par Ashikaga Yoshimitsu." },
      { jp: "友達に写真を見られて、恥ずかしかったです。", romaji: "Tomodachi ni shashin o misarete, hazukashikatta desu.", fr: "Mon amie a vu ma photo, j'ai eu honte." }
    ],
    pitfall: {
      says: "Tu dis « 私は犬が噛みました » pour « j'ai été mordue par un chien ».",
      fix: "私は犬に噛まれました。 (Watashi wa inu ni kamaremashita.)",
      why: "La personne qui agit prend に et le verbe passe au passif. 噛みました voudrait dire que c'est toi qui as mordu."
    },
    tip: "Le passif japonais sert surtout à se plaindre : quelqu'un a fait quelque chose qui t'a gênée. Si tu ressens « on m'a fait ça », pense passif.",
    drill: [
      { q: "« J'ai été félicitée par le prof » : 先生に褒め＿＿＿＿。", ok: "られました", choices: ["られました", "ました", "させました", "たがりました"], explanation: "褒める est un verbe en る : 褒め + られる → 褒められました." },
      { q: "« Un chien m'a mordue » : 犬に噛＿＿＿＿。", ok: "まれました", choices: ["まれました", "みました", "ませました", "めました"], explanation: "噛む → 噛まれる (passif) : む devient ま + れる." },
      { q: "« Ce livre est lu partout » : この本は世界中で読＿＿＿います。", ok: "まれて", choices: ["まれて", "んで", "ませて", "めて"], explanation: "読む → 読まれる ; en て : 読まれて + います." },
      { q: "« Le temple a été construit par… » : 寺は有名な人＿＿＿建てられました。", ok: "によって", choices: ["によって", "について", "として", "までに"], explanation: "Pour l'auteur d'une œuvre, avec le passif : 〜によって." },
      { q: "Passif de する : 試験が＿＿＿＿。(l'examen est organisé)", ok: "されます", choices: ["されます", "します", "させます", "できます"], explanation: "する → される (passif) : 試験が行われます / されます." },
      { q: "Passif de 来る : 友達に急に＿＿＿＿＿。(un ami est venu à l'improviste, ça m'a gênée)", ok: "来られました", choices: ["来られました", "来ました", "来させました", "来れました"], explanation: "来る → 来られる (passif « ennuyeux ») : on a subi la venue de l'ami." }
    ]
  },
  {
    id: "n4-causatif",
    title: "Faire faire, laisser faire : le causatif",
    icon: "🙋",
    why: "« Laissez-moi essayer », « laissez-moi payer » : 〜（さ）せてください te sert dès qu'on te propose quelque chose. Et le causatif-passif te permet de te plaindre.",
    rule: [
      "Verbes en る : on enlève る et on ajoute させる : 食べる (taberu) → 食べさせる (tabesaseru).",
      "Verbes en う : la dernière syllabe passe au son « a » + せる : 書く (kaku) → 書かせる (kakaseru).",
      "する → させる (saseru) ; 来る → 来させる (kosaseru).",
      "Sens : « faire faire » (obligation) ou « laisser faire » (permission) : 母は子どもに野菜を食べさせます.",
      "〜（さ）せてください (-(sa)sete kudasai) = « laissez-moi… » ; 〜させられる (saserareru) = « être obligé de… »."
    ],
    table: {
      head: ["Dictionnaire", "Causatif", "Causatif-passif"],
      rows: [
        ["食べる (taberu)", "食べさせる (tabesaseru)", "食べさせられる (tabesaserareru)"],
        ["書く (kaku)", "書かせる (kakaseru)", "書かされる (kakasareru)"],
        ["読む (yomu)", "読ませる (yomaseru)", "読まされる (yomasareru)"],
        ["する (suru)", "させる (saseru)", "させられる (saserareru)"],
        ["来る (kuru)", "来させる (kosaseru)", "来させられる (kosaserareru)"]
      ]
    },
    examples: [
      { jp: "母は子どもに野菜を食べさせます。", romaji: "Haha wa kodomo ni yasai o tabesasemasu.", fr: "La mère fait manger des légumes à son enfant." },
      { jp: "先生は学生に作文を書かせました。", romaji: "Sensei wa gakusei ni sakubun o kakasemashita.", fr: "Le professeur a fait écrire une rédaction aux étudiants." },
      { jp: "父は私に好きなことをさせてくれました。", romaji: "Chichi wa watashi ni suki na koto o sasete kuremashita.", fr: "Mon père m'a laissée faire ce que j'aimais." },
      { jp: "少し考えさせてください。", romaji: "Sukoshi kangaesasete kudasai.", fr: "Laissez-moi réfléchir un peu." },
      { jp: "私にその仕事をやらせてください。", romaji: "Watashi ni sono shigoto o yarasete kudasai.", fr: "Laissez-moi faire ce travail." },
      { jp: "子どものとき、嫌いな野菜を食べさせられました。", romaji: "Kodomo no toki, kirai na yasai o tabesaseraremashita.", fr: "Enfant, on m'obligeait à manger les légumes que je détestais." }
    ],
    pitfall: {
      says: "Tu dis « 帰ってください » pour demander la permission de partir (« laissez-moi partir »).",
      fix: "帰らせてください。 (Kaerasete kudasai.) = Laissez-moi rentrer.",
      why: "帰ってください = « rentrez ! » : tu donnes un ordre à l'autre. Pour que l'autre te laisse faire, il faut le causatif + てください."
    },
    tip: "Retiens 〜（さ）せてください : elle te servira partout (« puis-je essayer ? », « laissez-moi payer »). Et 〜させられる, c'est la plainte : « on m'a obligé ».",
    drill: [
      { q: "« La mère fait manger des légumes à son enfant » : 母は子どもに野菜を食べ＿＿＿＿。", ok: "させます", choices: ["させます", "られます", "ます", "たがります"], explanation: "食べる → 食べさせる : causatif d'un verbe en る." },
      { q: "« Laissez-moi essayer » : やら＿＿＿ください。", ok: "せて", choices: ["せて", "れて", "られて", "して"], explanation: "やる → やらせる ; en て : やらせて + ください = laissez-moi le faire." },
      { q: "« Laissez-moi payer » : 私に払わ＿＿＿ください。", ok: "せて", choices: ["せて", "れて", "なくて", "ないで"], explanation: "払う → 払わせる ; 払わせてください = laissez-moi payer." },
      { q: "Causatif de 書く : 先生は学生に作文を書か＿＿＿＿。", ok: "せました", choices: ["せました", "れました", "ました", "させました"], explanation: "書く → 書かせる (verbe en う : a + せる) → 書かせました." },
      { q: "Causatif-passif : « On m'a obligé à boire » : 無理にお酒を飲ま＿＿＿＿。", ok: "されました", choices: ["されました", "せました", "れました", "たがりました"], explanation: "飲む → 飲まされる (forme courte du causatif-passif) = être obligé de boire." },
      { q: "Quelle phrase veut dire « Laissez-moi rentrer » ?", ok: "帰らせてください。", choices: ["帰らせてください。", "帰ってください。", "帰られてください。", "帰りたがってください。"], explanation: "Causatif + てください = « laissez-moi… ». 帰ってください = « rentrez ! »." }
    ]
  },
  {
    id: "n4-donner-recevoir",
    title: "Donner, recevoir, rendre service : あげる・くれる・もらう",
    icon: "🎁",
    why: "Cadeaux, services, demandes polies : ces trois verbes disent qui donne à qui, et la forme en て sert à demander de l'aide au magasin ou à l'hôtel.",
    rule: [
      "あげる (ageru) = je donne à quelqu'un d'autre ; くれる (kureru) = quelqu'un me donne (à moi ou ma famille) ; もらう (morau) = je reçois.",
      "Avec て : 〜てあげる (je rends service), 〜てくれる (on me rend service), 〜てもらう (je me fais rendre service).",
      "〜てもらえませんか (-te moraemasen ka) = demande polie : « pourriez-vous… ? »",
      "〜ていただけませんか (-te itadakemasen ka) = encore plus poli (hôtel, magasin, travail).",
      "Imagine une flèche : あげる lance vers les autres ; くれる vers moi ; もらう vient vers moi."
    ],
    table: {
      head: ["Verbe", "Qui donne ?", "Exemple"],
      rows: [
        ["あげる", "moi → un autre", "友達にお土産をあげました。(Tomodachi ni omiyage o agemashita.)"],
        ["くれる", "un autre → moi", "友達がお土産をくれました。(Tomodachi ga omiyage o kuremashita.)"],
        ["もらう", "je reçois", "友達にお土産をもらいました。(Tomodachi ni omiyage o moraimashita.)"],
        ["〜てもらえませんか", "demande polie", "写真を撮ってもらえませんか。(Shashin o totte moraemasen ka.)"]
      ]
    },
    examples: [
      { jp: "友達に京都のお土産をあげました。", romaji: "Tomodachi ni Kyouto no omiyage o agemashita.", fr: "J'ai offert un souvenir de Kyoto à une amie." },
      { jp: "友達が誕生日にプレゼントをくれました。", romaji: "Tomodachi ga tanjoubi ni purezento o kuremashita.", fr: "Une amie m'a offert un cadeau pour mon anniversaire." },
      { jp: "先生に日本語の本をもらいました。", romaji: "Sensei ni nihongo no hon o moraimashita.", fr: "J'ai reçu un livre de japonais de mon professeur." },
      { jp: "友達の荷物を持ってあげました。", romaji: "Tomodachi no nimotsu o motte agemashita.", fr: "J'ai porté les bagages d'une amie." },
      { jp: "日本人の友達が漢字を教えてくれました。", romaji: "Nihonjin no tomodachi ga kanji o oshiete kuremashita.", fr: "Une amie japonaise m'a appris des kanji." },
      { jp: "すみません、写真を撮ってもらえませんか。", romaji: "Sumimasen, shashin o totte moraemasen ka.", fr: "Excusez-moi, pourriez-vous me prendre en photo ?" }
    ],
    pitfall: {
      says: "Tu dis « 友達は私にプレゼントをあげました » pour « mon amie m'a offert un cadeau ».",
      fix: "友達は私にプレゼントをくれました。 (Tomodachi wa watashi ni purezento o kuremashita.)",
      why: "あげる va de moi vers les autres. Quand quelqu'un te donne quelque chose, ou donne à ta famille, c'est くれる."
    },
    tip: "Pour demander poliment, 〜ていただけませんか est ton meilleur ami à l'hôtel et au magasin. Et pense à la flèche : あげる = je lance, くれる = on me lance, もらう = je reçois.",
    drill: [
      { q: "« Mon amie m'a offert un cadeau » : 友達は私にプレゼントを＿＿＿＿。", ok: "くれました", choices: ["くれました", "あげました", "しました", "見ました"], explanation: "Quelqu'un te donne quelque chose : くれる." },
      { q: "« J'ai offert un souvenir à une amie » : 友達にお土産を＿＿＿＿。", ok: "あげました", choices: ["あげました", "くれました", "もらいました", "いました"], explanation: "C'est toi qui donnes à quelqu'un d'autre : あげる." },
      { q: "« J'ai reçu un livre du prof » : 先生に本を＿＿＿＿。", ok: "もらいました", choices: ["もらいました", "あげました", "くれました", "ありました"], explanation: "Tu es celle qui reçoit : もらう. La personne qui donne prend に." },
      { q: "« Mon amie m'a aidée (service rendu) » : 友達が手伝って＿＿＿＿。", ok: "くれました", choices: ["くれました", "あげました", "もらいました", "みました"], explanation: "Quelqu'un te rend service : 〜てくれる (sujet = l'amie, particule が)." },
      { q: "« Pourriez-vous me prendre en photo ? » (très poli) : 写真を撮って＿＿＿ませんか。", ok: "いただけ", choices: ["いただけ", "あげ", "しまえ", "みせ"], explanation: "〜ていただけませんか = la demande la plus polie." },
      { q: "Quelle phrase est correcte ?", ok: "先生は私に本をくれました。", choices: ["先生は私に本をくれました。", "先生は私に本をあげました。", "私は先生に本をくれました。", "先生が私に本をもらいました。"], explanation: "Le prof me donne : くれる (ou « je reçois du prof » : 私は先生に本をもらいました)." }
    ]
  },
  {
    id: "n4-keigo",
    title: "Le keigo de base : respect et humilité",
    icon: "🎩",
    why: "Au magasin, à l'hôtel, au restaurant, on te parlera en keigo. Tu n'as pas besoin de tout parler, mais tu dois le comprendre. Retiens d'abord les verbes les plus fréquents.",
    rule: [
      "Keigo de respect (sonkeigo) : on élève l'autre personne : いらっしゃる (être / aller / venir), 召し上がる (manger / boire), おっしゃる (dire), ご覧になる (voir), なさる (faire).",
      "Forme générale : お + radical + になる : お読みになる (oyomi ni naru), お待ちになる (omachi ni naru).",
      "Keigo modeste (kenjougo) : on s'abaisse soi-même : 参る (mairu), 申す (mousu), いただく (itadaku), 拝見する (haiken suru), いたす (itasu).",
      "Forme générale : お + radical + する : お持ちします (omochi shimasu) = je porte pour vous.",
      "Respect = pour l'autre. Modeste = pour toi. On ne les mélange jamais."
    ],
    table: {
      head: ["Sens", "Respect (l'autre)", "Modeste (moi)"],
      rows: [
        ["faire", "なさる (nasaru)", "いたす (itasu)"],
        ["aller / venir", "いらっしゃる (irassharu)", "参る (mairu)"],
        ["manger / boire", "召し上がる (meshiagaru)", "いただく (itadaku)"],
        ["dire", "おっしゃる (ossharu)", "申す (mousu)"],
        ["voir", "ご覧になる (goran ni naru)", "拝見する (haiken suru)"],
        ["être", "いらっしゃる (irassharu)", "おる (oru)"]
      ]
    },
    examples: [
      { jp: "社長はもうお帰りになりました。", romaji: "Shachou wa mou okaeri ni narimashita.", fr: "Le président est déjà rentré." },
      { jp: "お客様、こちらでお待ちください。", romaji: "Okyakusama, kochira de omachi kudasai.", fr: "Cher client, veuillez patienter ici." },
      { jp: "何を召し上がりますか。", romaji: "Nani o meshiagarimasu ka.", fr: "Que désirez-vous manger ?" },
      { jp: "私が荷物をお持ちします。", romaji: "Watashi ga nimotsu o omochi shimasu.", fr: "Je porte vos bagages." },
      { jp: "田中と申します。どうぞよろしくお願いします。", romaji: "Tanaka to moushimasu. Douzo yoroshiku onegai shimasu.", fr: "Je m'appelle Tanaka. Enchantée." },
      { jp: "先生は研究室にいらっしゃいます。", romaji: "Sensei wa kenkyuushitsu ni irasshaimasu.", fr: "Le professeur est dans son bureau." }
    ],
    pitfall: {
      says: "Tu utilises le keigo de respect pour toi-même : « 私はいらっしゃいます ».",
      fix: "私は参ります。 (Watashi wa mairimasu.) = J'y vais.",
      why: "Le respect (いらっしゃる, 召し上がる) est réservé à l'autre. Pour parler de toi, on utilise le modeste : 参る, いただく, 申す."
    },
    tip: "Ne cherche pas à tout apprendre : retiens 5 phrases de service (いらっしゃいませ, お待たせしました, 少々お待ちください, お願いします, 失礼します). Le reste viendra avec l'écoute.",
    drill: [
      { q: "« Que désirez-vous manger ? » (à un client) : 何を＿＿＿＿＿か。", ok: "召し上がります", choices: ["召し上がります", "食べます", "いただきます", "いたします"], explanation: "Pour manger quand c'est l'autre : 召し上がる (respect)." },
      { q: "Avant de manger, tu dis : ＿＿＿＿＿。", ok: "いただきます", choices: ["いただきます", "召し上がります", "おっしゃいます", "いらっしゃいます"], explanation: "いただきます : verbe modeste de « manger / recevoir ». C'est toi qui t'abaisses." },
      { q: "« Je m'appelle Tanaka » (poli) : 田中＿＿＿＿＿。", ok: "と申します", choices: ["と申します", "とおっしゃいます", "と召し上がります", "といらっしゃいます"], explanation: "Pour te présenter : 〜と申します (dire, modeste)." },
      { q: "« Le professeur est là » : 先生は＿＿＿＿＿。", ok: "いらっしゃいます", choices: ["いらっしゃいます", "参ります", "おります", "申します"], explanation: "Pour la personne qui est présente : いらっしゃる (respect de いる)." },
      { q: "« Je vais porter vos bagages » : 荷物を＿＿＿します。", ok: "お持ち", choices: ["お持ち", "お持ちに", "お持った", "お持って"], explanation: "お + radical + します = modeste : お持ちします." },
      { q: "Quelle phrase est un keigo correct pour parler de toi ?", ok: "私は明日、京都へ参ります。", choices: ["私は明日、京都へ参ります。", "私は明日、京都へいらっしゃいます。", "私は明日、京都へおっしゃいます。", "私は明日、京都へ召し上がります。"], explanation: "Pour toi : modeste (参る). Les autres verbes sont des verbes de respect ou ne veulent pas dire « aller »." }
    ]
  },
  {
    id: "n4-forme-te",
    title: "Les nuances de la forme en て : てしまう・ておく・てある・てみる",
    icon: "🧩",
    why: "Tu connais déjà la forme en て. Avec quatre petits verbes, elle devient un outil précis : finir, préparer, constater, essayer.",
    rule: [
      "〜てしまう (-te shimau) = terminer complètement, ou regret (« j'ai oublié ! ») : 忘れてしまいました.",
      "〜ておく (-te oku) = préparer à l'avance : 予約しておきます (yoyaku shite okimasu).",
      "〜てある (-te aru) = un résultat déjà là, fait exprès par quelqu'un : メモが書いてあります.",
      "〜てみる (-te miru) = essayer : 食べてみます (tabete mimasu).",
      "〜ている avec un verbe intransitif (開く) décrit l'état : 窓が開いています."
    ],
    table: {
      head: ["Forme", "Idée", "Exemple"],
      rows: [
        ["〜てしまう", "terminer / regret", "財布を忘れてしまいました。(Saifu o wasurete shimaimashita.)"],
        ["〜ておく", "préparer", "ホテルを予約しておきます。(Hoteru o yoyaku shite okimasu.)"],
        ["〜てある", "déjà préparé", "メモが書いてあります。(Memo ga kaite arimasu.)"],
        ["〜てみる", "essayer", "着物を着てみたいです。(Kimono o kite mitai desu.)"]
      ]
    },
    examples: [
      { jp: "電車にかさを忘れてしまいました。", romaji: "Densha ni kasa o wasurete shimaimashita.", fr: "J'ai oublié mon parapluie dans le train." },
      { jp: "宿題は全部やってしまいました。", romaji: "Shukudai wa zenbu yatte shimaimashita.", fr: "J'ai fini tous mes devoirs." },
      { jp: "旅行の前に、ホテルを予約しておきます。", romaji: "Ryokou no mae ni, hoteru o yoyaku shite okimasu.", fr: "Avant le voyage, je réserve l'hôtel." },
      { jp: "黒板に名前が書いてあります。", romaji: "Kokuban ni namae ga kaite arimasu.", fr: "Le nom est écrit au tableau." },
      { jp: "この着物を着てみてもいいですか。", romaji: "Kono kimono o kite mite mo ii desu ka.", fr: "Puis-je essayer ce kimono ?" },
      { jp: "窓が開いています。", romaji: "Mado ga aite imasu.", fr: "La fenêtre est ouverte." }
    ],
    pitfall: {
      says: "Tu dis « 予約してあります » quand tu veux dire « je vais réserver à l'avance ».",
      fix: "予約しておきます。 (Yoyaku shite okimasu.)",
      why: "〜ておく = faire à l'avance (c'est une action à venir). 〜てある = le résultat est déjà là (« c'est déjà réservé »)."
    },
    tip: "〜てしまう se contracte à l'oral : 忘れちゃった, 食べちゃった. Tu l'entendras tout le temps dans les séries et les conversations.",
    drill: [
      { q: "« J'ai oublié mon portefeuille ! » : 財布を忘れ＿＿＿＿＿。", ok: "てしまいました", choices: ["てしまいました", "ておきました", "てありました", "てみました"], explanation: "Un regret : 〜てしまう." },
      { q: "« Je réserve à l'avance » : ホテルを予約し＿＿＿＿＿。", ok: "ておきます", choices: ["ておきます", "てしまいます", "てみます", "てあります"], explanation: "Préparer à l'avance : 〜ておく." },
      { q: "« Le menu est (déjà) écrit sur la table » : メニューが書い＿＿＿＿。", ok: "てあります", choices: ["てあります", "ておきます", "てしまいます", "てみます"], explanation: "Résultat d'une action déjà faite : 〜てある." },
      { q: "« Je vais essayer ce kimono » : 着物を着＿＿＿＿＿。", ok: "てみます", choices: ["てみます", "てしまいます", "ておきます", "てあります"], explanation: "Essayer : 〜てみる." },
      { q: "« J'ai tout fini » (fini complètement) : 宿題は全部やっ＿＿＿＿＿。", ok: "てしまいました", choices: ["てしまいました", "てみました", "ておきました", "てありました"], explanation: "Terminer complètement : 〜てしまう." },
      { q: "« La fenêtre est ouverte » (état) : 窓が開い＿＿＿＿。", ok: "ています", choices: ["ています", "てあります", "ておきます", "てしまいます"], explanation: "開く (s'ouvrir) est intransitif : 〜ている décrit l'état." }
    ]
  },
  {
    id: "n4-cause",
    title: "Cause, but, contraste : ので・のに・ために・ように・おかげで",
    icon: "⚙️",
    why: "Pour expliquer pourquoi tu fais quelque chose, ou dire « et pourtant », ces expressions s'emploient tout le temps à l'examen et dans la vie.",
    rule: [
      "ので (node) = parce que (poli, objectif) : 雨なので、行きません.",
      "のに (noni) = alors que / malgré (surprise, regret) : 勉強したのに、落ちました.",
      "Vる + ために (tame ni) = pour (un but voulu) ; Vない + ように (you ni) = pour que… ne pas…",
      "〜し、〜し (shi, shi) = en plus (raisons qui s'accumulent) : 安いし、おいしいし.",
      "おかげで (okage de) = grâce à (positif) ; せいで (sei de) = à cause de (négatif)."
    ],
    table: {
      head: ["Expression", "Idée", "Exemple"],
      rows: [
        ["ので", "parce que (poli)", "雨なので、行きません。(Ame na node, ikimasen.)"],
        ["のに", "malgré / alors que", "勉強したのに、落ちました。(Benkyou shita noni, ochimashita.)"],
        ["ために", "but volontaire", "日本へ行くために、お金を貯めます。(Nihon e iku tame ni, okane o tamemasu.)"],
        ["ように", "pour que", "忘れないように、メモします。(Wasurenai you ni, memo shimasu.)"],
        ["おかげで / せいで", "grâce à / à cause de", "先生のおかげで合格しました。(Sensei no okage de goukaku shimashita.)"]
      ]
    },
    examples: [
      { jp: "雨なので、今日は出かけません。", romaji: "Ame na node, kyou wa dekakemasen.", fr: "Comme il pleut, je ne sors pas aujourd'hui." },
      { jp: "たくさん勉強したのに、試験に落ちました。", romaji: "Takusan benkyou shita noni, shiken ni ochimashita.", fr: "J'ai beaucoup étudié, et pourtant j'ai raté l'examen." },
      { jp: "この店は安いし、おいしいし、よく行きます。", romaji: "Kono mise wa yasui shi, oishii shi, yoku ikimasu.", fr: "Ce restaurant est pas cher, et en plus il est bon : j'y vais souvent." },
      { jp: "日本語を勉強するために、京都に来ました。", romaji: "Nihongo o benkyou suru tame ni, Kyouto ni kimashita.", fr: "Je suis venue à Kyoto pour étudier le japonais." },
      { jp: "忘れないように、メモをします。", romaji: "Wasurenai you ni, memo o shimasu.", fr: "Je prends des notes pour ne pas oublier." },
      { jp: "先生のおかげで、試験に合格しました。", romaji: "Sensei no okage de, shiken ni goukaku shimashita.", fr: "Grâce à mon professeur, j'ai réussi l'examen." }
    ],
    pitfall: {
      says: "Tu dis « 忘れるために、メモします » pour « je prends des notes pour ne pas oublier ».",
      fix: "忘れないように、メモします。 (Wasurenai you ni, memo shimasu.)",
      why: "Pour éviter quelque chose qu'on ne maîtrise pas à 100 %, on emploie ように + forme négative. ために s'emploie avec un but volontaire (行くために)."
    },
    tip: "ので est ton réflexe poli (au travail, avec un professeur). のに exprime toujours une surprise ou un regret : 高いのに買いました = « je l'ai acheté alors que c'est cher ».",
    drill: [
      { q: "« Comme il pleut, je reste » : 雨＿＿＿、家にいます。", ok: "なので", choices: ["なので", "なのに", "ので", "のに"], explanation: "Avec un nom : 雨 + なので. 雨ので est incorrect." },
      { q: "« J'ai étudié, et pourtant j'ai raté » : 勉強した＿＿＿、落ちました。", ok: "のに", choices: ["のに", "ので", "から", "ために"], explanation: "Un résultat inattendu : のに = alors que, malgré." },
      { q: "« Pour étudier le japonais » : 日本語を勉強する＿＿＿、来ました。", ok: "ために", choices: ["ために", "ように", "おかげで", "せいで"], explanation: "Un but volontaire : Vる + ために." },
      { q: "« Pour ne pas oublier » : 忘れない＿＿＿、メモします。", ok: "ように", choices: ["ように", "ために", "せいで", "のに"], explanation: "Vない + ように = pour que… ne pas…" },
      { q: "« Grâce à mon prof » : 先生の＿＿＿、合格しました。", ok: "おかげで", choices: ["おかげで", "せいで", "のに", "ために"], explanation: "Un résultat positif grâce à quelqu'un : おかげで." },
      { q: "« À cause de la pluie, c'est annulé » (négatif) : 雨の＿＿＿、中止になりました。", ok: "せいで", choices: ["せいで", "おかげで", "ように", "ばかり"], explanation: "Un résultat négatif dont on blâme la cause : せいで." }
    ]
  }
];
