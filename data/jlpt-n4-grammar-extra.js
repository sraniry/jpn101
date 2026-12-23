// ---------- JLPT N4 : points de grammaire supplémentaires + quiz à trous ----------
// Même format que N4_GRAMMAR / N4_GRAMMAR_QUIZ (data/jlpt-n4-grammar.js), qui les ajoute à ses listes.
// Aucun doublon avec les 46 structures existantes. Quiz : la bonne réponse est toujours en premier dans choices.

export const N4_GRAMMAR_EXTRA = [
  { s:"〜てほしい", sRomaji:"-te hoshii", fr:"Dire ce qu'on voudrait qu'une autre personne fasse : « je voudrais que tu… ». Au négatif : 〜ないでほしい.", covered:false, ex:[
    { jp:"もっとゆっくり話してほしいです", romaji:"Motto yukkuri hanashite hoshii desu", fr:"Je voudrais que vous parliez plus lentement" },
    { jp:"ここでたばこを吸わないでほしいです", romaji:"Koko de tabako o suwanaide hoshii desu", fr:"Je voudrais qu'on ne fume pas ici" } ]},
  { s:"〜たがる", sRomaji:"-tagaru", fr:"Dire que quelqu'un d'autre a envie de faire quelque chose (3e personne). Pour « moi », on reste sur 〜たい.", covered:false, ex:[
    { jp:"弟はゲームを買いたがっています", romaji:"Otouto wa geemu o kaitagatte imasu", fr:"Mon petit frère veut acheter un jeu" },
    { jp:"子どもは外で遊びたがります", romaji:"Kodomo wa soto de asobitagarimasu", fr:"Les enfants veulent jouer dehors" } ]},
  { s:"〜ていく / 〜てくる", sRomaji:"-te iku / -te kuru", fr:"〜てくる : faire quelque chose et revenir, ou un changement qui arrive jusqu'à maintenant. 〜ていく : s'éloigner, ou continuer vers l'avenir.", covered:false, ex:[
    { jp:"ちょっとトイレに行ってきます", romaji:"Chotto toire ni itte kimasu", fr:"Je vais aux toilettes (et je reviens)" },
    { jp:"これからも日本語を勉強していきたいです", romaji:"Korekara mo nihongo o benkyou shite ikitai desu", fr:"Je veux continuer à étudier le japonais à l'avenir" } ]},
  { s:"〜たばかりだ", sRomaji:"-ta bakari da", fr:"« Je viens de… » : l'action vient juste de se terminer (dans un passé récent ressenti comme très proche).", covered:false, ex:[
    { jp:"今、昼ごはんを食べたばかりです", romaji:"Ima, hirugohan o tabeta bakari desu", fr:"Je viens de déjeuner" },
    { jp:"日本に来たばかりで、まだ慣れていません", romaji:"Nihon ni kita bakari de, mada narete imasen", fr:"Je viens d'arriver au Japon, je ne suis pas encore habituée" } ]},
  { s:"〜てばかりいる", sRomaji:"-te bakari iru", fr:"« Ne faire que… » : on répète la même chose sans arrêt, souvent avec un petit reproche.", covered:false, ex:[
    { jp:"弟はゲームをしてばかりいます", romaji:"Otouto wa geemu o shite bakari imasu", fr:"Mon frère ne fait que jouer aux jeux vidéo" },
    { jp:"昨日は一日中寝てばかりいました", romaji:"Kinou wa ichinichijuu nete bakari imashita", fr:"Hier, je n'ai fait que dormir toute la journée" } ]},
  { s:"〜ところだ（これから・ている・たばかり）", sRomaji:"-tokoro da", fr:"Moment précis de l'action : Vる + ところ = sur le point de ; Vている + ところ = en train de ; Vた + ところ = tout juste fini.", covered:false, ex:[
    { jp:"今から出かけるところです", romaji:"Ima kara dekakeru tokoro desu", fr:"Je suis sur le point de sortir" },
    { jp:"今、ご飯を食べているところです", romaji:"Ima, gohan o tabete iru tokoro desu", fr:"Je suis en train de manger" },
    { jp:"今、家に着いたところです", romaji:"Ima, ie ni tsuita tokoro desu", fr:"Je viens tout juste d'arriver chez moi" } ]},
  { s:"〜について", sRomaji:"ni tsuite", fr:"« À propos de », « sur » : le thème dont on parle, qu'on étudie ou qu'on demande.", covered:false, ex:[
    { jp:"日本の文化について調べています", romaji:"Nihon no bunka ni tsuite shirabete imasu", fr:"Je fais des recherches sur la culture japonaise" },
    { jp:"この漢字の意味について教えてください", romaji:"Kono kanji no imi ni tsuite oshiete kudasai", fr:"Expliquez-moi le sens de ce kanji" } ]},
  { s:"〜によって", sRomaji:"ni yotte", fr:"« Selon / en fonction de » (ça change), ou « par » (agent d'une œuvre, avec le passif).", covered:false, ex:[
    { jp:"国によって習慣が違います", romaji:"Kuni ni yotte shuukan ga chigaimasu", fr:"Les coutumes diffèrent selon les pays" },
    { jp:"この橋は有名な建築家によって造られました", romaji:"Kono hashi wa yuumei na kenchikuka ni yotte tsukuraremashita", fr:"Ce pont a été construit par un architecte célèbre" } ]},
  { s:"〜として", sRomaji:"to shite", fr:"« En tant que », « comme » : le rôle ou la qualité dans lesquels quelqu'un ou quelque chose agit.", covered:false, ex:[
    { jp:"留学生として京都に住んでいます", romaji:"Ryuugakusei to shite Kyouto ni sunde imasu", fr:"J'habite à Kyoto en tant qu'étudiante étrangère" },
    { jp:"お土産として八つ橋を買いました", romaji:"Omiyage to shite yatsuhashi o kaimashita", fr:"J'ai acheté des yatsuhashi comme souvenir" } ]},
  { s:"〜ずに", sRomaji:"-zu ni", fr:"« Sans faire… » : comme 〜ないで, mais plus écrit. Les verbes en う-groupe changent ない en ず ; する → せずに.", covered:false, ex:[
    { jp:"朝ごはんを食べずに家を出ました", romaji:"Asagohan o tabezu ni ie o demashita", fr:"Je suis sortie sans prendre de petit-déjeuner" },
    { jp:"辞書を使わずに読んでみます", romaji:"Jisho o tsukawazu ni yonde mimasu", fr:"Je vais essayer de lire sans dictionnaire" } ]},
  { s:"〜くらい / 〜ぐらい", sRomaji:"-kurai / -gurai", fr:"Environ (une quantité) ou « à tel point que » (un degré). Aussi « au moins ça ».", covered:false, ex:[
    { jp:"駅まで歩いて十分ぐらいです", romaji:"Eki made aruite juppun gurai desu", fr:"Il y a environ dix minutes à pied jusqu'à la gare" },
    { jp:"泣きたいくらい嬉しかったです", romaji:"Nakitai kurai ureshikatta desu", fr:"J'étais si contente que j'en aurais pleuré" } ]},
  { s:"〜ながら", sRomaji:"-nagara", fr:"Deux actions en même temps par la même personne : « tout en… ». L'action principale est à la fin.", covered:false, ex:[
    { jp:"音楽を聞きながら勉強します", romaji:"Ongaku o kikinagara benkyou shimasu", fr:"J'étudie en écoutant de la musique" },
    { jp:"歩きながらスマホを見ないでください", romaji:"Arukinagara sumaho o minaide kudasai", fr:"Ne regardez pas votre téléphone en marchant" } ]},
  { s:"Causatif-passif（〜させられる）", sRomaji:"-saserareru", fr:"« Être obligé de… » : on a dû faire quelque chose contre son gré. Forme courte pour les verbes en う : 飲ます → 飲まされる.", covered:false, ex:[
    { jp:"子どものとき、母に野菜を食べさせられました", romaji:"Kodomo no toki, haha ni yasai o tabesaseraremashita", fr:"Enfant, ma mère m'obligeait à manger des légumes" },
    { jp:"昨日は残業させられて、疲れました", romaji:"Kinou wa zangyou saserarete, tsukaremashita", fr:"Hier, on m'a fait faire des heures sup, je suis fatiguée" } ]},
  { s:"〜（さ）せてください", sRomaji:"-(sa)sete kudasai", fr:"Demander la permission de faire quelque chose : « laissez-moi… ». Causatif en て + ください.", covered:false, ex:[
    { jp:"少し考えさせてください", romaji:"Sukoshi kangaesasete kudasai", fr:"Laissez-moi réfléchir un peu" },
    { jp:"私にやらせてください", romaji:"Watashi ni yarasete kudasai", fr:"Laissez-moi le faire" } ]},
  { s:"〜らしい", sRomaji:"-rashii", fr:"« Il paraît que… » : une information entendue ou déduite d'indices. Aussi « typique de » (子どもらしい = enfantin).", covered:false, ex:[
    { jp:"彼は京都出身らしいです", romaji:"Kare wa Kyouto shusshin rashii desu", fr:"Il paraît qu'il vient de Kyoto" },
    { jp:"明日は雨が降るらしいです", romaji:"Ashita wa ame ga furu rashii desu", fr:"Il paraît qu'il va pleuvoir demain" } ]},
  { s:"〜によると", sRomaji:"ni yoru to", fr:"« D'après… » : annonce la source d'une information. La fin de phrase est souvent そうだ / らしい.", covered:false, ex:[
    { jp:"ニュースによると、明日は台風が来るそうです", romaji:"Nyuusu ni yoru to, ashita wa taifuu ga kuru sou desu", fr:"D'après les infos, un typhon arrive demain" },
    { jp:"友達の話によると、あの店はおいしいらしいです", romaji:"Tomodachi no hanashi ni yoru to, ano mise wa oishii rashii desu", fr:"D'après une amie, ce restaurant est bon" } ]},
  { s:"〜と言われている", sRomaji:"to iwarete iru", fr:"« On dit que… », « il est dit que… » : opinion largement partagée (passif de 言う).", covered:false, ex:[
    { jp:"京都の夏は暑いと言われています", romaji:"Kyouto no natsu wa atsui to iwarete imasu", fr:"On dit que l'été à Kyoto est chaud" },
    { jp:"この神社は縁結びの神様だと言われています", romaji:"Kono jinja wa enmusubi no kamisama da to iwarete imasu", fr:"On dit que ce sanctuaire est celui du dieu des rencontres" } ]},
  { s:"〜はじめる / 〜つづける / 〜おわる", sRomaji:"-hajimeru / -tsuzukeru / -owaru", fr:"Verbe (radical en ます) + ces verbes : commencer à, continuer à, finir de.", covered:false, ex:[
    { jp:"雨が降り始めました", romaji:"Ame ga furihajimemashita", fr:"Il a commencé à pleuvoir" },
    { jp:"三時間も話し続けました", romaji:"Sanjikan mo hanashitsuzukemashita", fr:"Nous avons parlé trois heures sans nous arrêter" },
    { jp:"本を読み終わりました", romaji:"Hon o yomiowarimashita", fr:"J'ai fini de lire le livre" } ]},
  { s:"〜かた", sRomaji:"-kata", fr:"Verbe (radical en ます) + 方 = la manière de faire : « comment écrire », « comment utiliser ».", covered:false, ex:[
    { jp:"漢字の書き方を教えてください", romaji:"Kanji no kakikata o oshiete kudasai", fr:"Apprenez-moi à écrire ce kanji" },
    { jp:"この機械の使い方がわかりません", romaji:"Kono kikai no tsukaikata ga wakarimasen", fr:"Je ne sais pas comment utiliser cette machine" } ]},
  { s:"〜しか〜ない", sRomaji:"shika ... nai", fr:"« Ne… que » : on insiste sur le peu. しか est toujours suivi d'un négatif.", covered:false, ex:[
    { jp:"財布に百円しかありません", romaji:"Saifu ni hyakuen shika arimasen", fr:"Je n'ai que cent yens dans mon portefeuille" },
    { jp:"漢字は十個しか知りません", romaji:"Kanji wa jukko shika shirimasen", fr:"Je ne connais que dix kanji" } ]},
  { s:"〜なさい", sRomaji:"-nasai", fr:"Ordre doux d'un parent, d'un prof ou d'un exercice : « fais… ». Radical en ます + なさい.", covered:false, ex:[
    { jp:"早く寝なさい", romaji:"Hayaku nenasai", fr:"Va te coucher vite" },
    { jp:"次の文を読みなさい", romaji:"Tsugi no bun o yominasai", fr:"Lisez la phrase suivante" } ]},
  { s:"〜ことだ（conseil）", sRomaji:"koto da", fr:"Donner un conseil fort : « le mieux, c'est de… ». Vる / Vない + ことだ.", covered:false, ex:[
    { jp:"日本語が上手になりたいなら、毎日話すことです", romaji:"Nihongo ga jouzu ni naritai nara, mainichi hanasu koto desu", fr:"Si tu veux progresser en japonais, le mieux est de parler tous les jours" },
    { jp:"風邪をひいたら、早く寝ることです", romaji:"Kaze o hiitara, hayaku neru koto desu", fr:"Quand on est enrhumé, le mieux est de se coucher tôt" } ]},
  { s:"〜ようとする", sRomaji:"-you to suru", fr:"Essayer de faire, ou être sur le point de faire (volitif + とする).", covered:false, ex:[
    { jp:"電車に乗ろうとしたとき、ドアが閉まりました", romaji:"Densha ni norou to shita toki, doa ga shimarimashita", fr:"Au moment où j'allais monter dans le train, les portes se sont fermées" },
    { jp:"毎日早く起きようとしていますが、難しいです", romaji:"Mainichi hayaku okiyou to shite imasu ga, muzukashii desu", fr:"J'essaie de me lever tôt chaque jour, mais c'est difficile" } ]},
  { s:"〜はずがない", sRomaji:"hazu ga nai", fr:"« Il est impossible que… » : on est certain que ce n'est pas vrai (déduction forte).", covered:false, ex:[
    { jp:"彼が嘘をつくはずがありません", romaji:"Kare ga uso o tsuku hazu ga arimasen", fr:"Il est impossible qu'il mente" },
    { jp:"こんなに安いはずがない", romaji:"Konna ni yasui hazu ga nai", fr:"Ça ne peut pas être aussi bon marché" } ]},
  { s:"〜とおり（に）", sRomaji:"-toori (ni)", fr:"« Exactement comme… » : on suit ce qui a été dit, écrit ou montré.", covered:false, ex:[
    { jp:"先生が言ったとおりにやりました", romaji:"Sensei ga itta toori ni yarimashita", fr:"J'ai fait exactement comme le prof l'a dit" },
    { jp:"地図のとおりに行くと、駅に着きます", romaji:"Chizu no toori ni iku to, eki ni tsukimasu", fr:"En suivant la carte, on arrive à la gare" } ]},
  { s:"〜あいだに / 〜あいだ", sRomaji:"aida ni / aida", fr:"あいだ = pendant toute la durée ; あいだに = à un moment pendant cette durée.", covered:false, ex:[
    { jp:"京都にいるあいだに、金閣寺へ行きたいです", romaji:"Kyouto ni iru aida ni, Kinkakuji e ikitai desu", fr:"Pendant mon séjour à Kyoto, je veux aller au Kinkaku-ji" },
    { jp:"母が料理をしているあいだ、私は部屋を掃除しました", romaji:"Haha ga ryouri o shite iru aida, watashi wa heya o soujishimashita", fr:"Pendant que maman cuisinait, j'ai nettoyé la chambre" } ]},
  { s:"〜うちに", sRomaji:"-uchi ni", fr:"« Tant que… », « avant que ça change » : agir pendant que la situation est encore là.", covered:false, ex:[
    { jp:"温かいうちに食べてください", romaji:"Atatakai uchi ni tabete kudasai", fr:"Mangez pendant que c'est chaud" },
    { jp:"若いうちにいろいろな国へ行きたいです", romaji:"Wakai uchi ni iroiro na kuni e ikitai desu", fr:"Je veux voyager dans plein de pays tant que je suis jeune" } ]},
  { s:"〜まま", sRomaji:"-mama", fr:"Rester dans le même état, sans le changer : « en laissant… », « tel quel ».", covered:false, ex:[
    { jp:"電気をつけたまま出かけてしまいました", romaji:"Denki o tsuketa mama dekakete shimaimashita", fr:"Je suis sortie en laissant la lumière allumée" },
    { jp:"窓を開けたまま寝ました", romaji:"Mado o aketa mama nemashita", fr:"J'ai dormi la fenêtre ouverte" } ]},
  { s:"〜おかげで / 〜せいで", sRomaji:"okage de / sei de", fr:"Cause d'un résultat : おかげで = grâce à (positif) ; せいで = à cause de (négatif, reproche).", covered:false, ex:[
    { jp:"先生のおかげで、試験に合格しました", romaji:"Sensei no okage de, shiken ni goukaku shimashita", fr:"Grâce à mon prof, j'ai réussi l'examen" },
    { jp:"雨のせいで、遠足が中止になりました", romaji:"Ame no sei de, ensoku ga chuushi ni narimashita", fr:"À cause de la pluie, la sortie a été annulée" } ]},
  { s:"〜てもらえませんか / 〜ていただけませんか", sRomaji:"-te moraemasen ka / -te itadakemasen ka", fr:"Demande polie : « pourriez-vous… ? ». ていただけませんか est encore plus poli (magasin, hôtel).", covered:false, ex:[
    { jp:"すみません、写真を撮ってもらえませんか？", romaji:"Sumimasen, shashin o totte moraemasen ka?", fr:"Excusez-moi, pourriez-vous me prendre en photo ?" },
    { jp:"もう一度言っていただけませんか？", romaji:"Mou ichido itte itadakemasen ka?", fr:"Pourriez-vous répéter, s'il vous plaît ?" } ]},
  { s:"〜という + nom", sRomaji:"to iu", fr:"« Nommé… », « appelé… » : présenter un nom propre ou un mot qu'on ne connaît pas encore.", covered:false, ex:[
    { jp:"「金閣寺」という寺に行きました", romaji:"\"Kinkakuji\" to iu tera ni ikimashita", fr:"Je suis allée dans un temple appelé « Kinkaku-ji »" },
    { jp:"これは日本語で何といいますか？", romaji:"Kore wa nihongo de nan to iimasu ka?", fr:"Comment dit-on ça en japonais ?" } ]},
  { s:"〜とき（に）", sRomaji:"-toki (ni)", fr:"« Quand… ». Forme du dictionnaire : l'action n'est pas encore faite. Forme en た : elle est déjà faite.", covered:false, ex:[
    { jp:"家を出るとき、鍵をかけます", romaji:"Ie o deru toki, kagi o kakemasu", fr:"Quand je sors de chez moi, je ferme à clé" },
    { jp:"駅に着いたとき、電話してください", romaji:"Eki ni tsuita toki, denwa shite kudasai", fr:"Quand vous arriverez à la gare, appelez-moi" } ]},
  { s:"〜まで / 〜までに", sRomaji:"made / made ni", fr:"まで = jusqu'à (action qui dure) ; までに = au plus tard d'ici (échéance, action ponctuelle).", covered:false, ex:[
    { jp:"五時まで働きます", romaji:"Goji made hatarakimasu", fr:"Je travaille jusqu'à cinq heures" },
    { jp:"金曜日までにレポートを出してください", romaji:"Kinyoubi made ni repooto o dashite kudasai", fr:"Rendez le rapport d'ici vendredi" } ]},
  { s:"〜でも（exemple）", sRomaji:"demo", fr:"« Par exemple », « ou quelque chose comme ça » pour proposer sans insister ; aussi « même… ».", covered:false, ex:[
    { jp:"お茶でも飲みませんか？", romaji:"Ocha demo nomimasen ka?", fr:"Si on buvait un thé, ou quelque chose ?" },
    { jp:"子どもでも知っています", romaji:"Kodomo demo shitte imasu", fr:"Même un enfant le sait" } ]},
  { s:"〜ないといけない", sRomaji:"-nai to ikenai", fr:"« Il faut que… » : version orale de 〜なければならない. Négatif + と + いけない.", covered:false, ex:[
    { jp:"もう帰らないといけません", romaji:"Mou kaeranai to ikemasen", fr:"Je dois déjà rentrer" },
    { jp:"明日は早く起きないといけない", romaji:"Ashita wa hayaku okinai to ikenai", fr:"Demain, je dois me lever tôt" } ]},
  { s:"〜ことがある（parfois）", sRomaji:"koto ga aru", fr:"« Il m'arrive de… » : avec la forme du dictionnaire ou négative, ça dit que c'est parfois le cas (≠ 〜たことがある, expérience).", covered:false, ex:[
    { jp:"朝ごはんを食べないことがあります", romaji:"Asagohan o tabenai koto ga arimasu", fr:"Il m'arrive de ne pas prendre de petit-déjeuner" },
    { jp:"夜、友達と電話で話すことがあります", romaji:"Yoru, tomodachi to denwa de hanasu koto ga arimasu", fr:"Le soir, il m'arrive de parler à des amis au téléphone" } ]},
  { s:"〜ように言う / 頼む", sRomaji:"-you ni iu / tanomu", fr:"Rapporter un ordre ou une demande : « on m'a dit de… ». Vる / Vない + ように + 言う.", covered:false, ex:[
    { jp:"先生は私に毎日復習するように言いました", romaji:"Sensei wa watashi ni mainichi fukushuu suru you ni iimashita", fr:"Le prof m'a dit de réviser tous les jours" },
    { jp:"医者に薬を飲むように言われました", romaji:"Isha ni kusuri o nomu you ni iwaremashita", fr:"Le médecin m'a dit de prendre mes médicaments" } ]},
  { s:"〜ようにしている", sRomaji:"-you ni shite iru", fr:"« Je m'efforce de… » : un effort régulier, sans garantie d'y arriver à chaque fois.", covered:false, ex:[
    { jp:"毎朝、ニュースを見るようにしています", romaji:"Maiasa, nyuusu o miru you ni shite imasu", fr:"Je m'efforce de regarder les infos chaque matin" },
    { jp:"甘いものを食べすぎないようにしています", romaji:"Amai mono o tabesuginai you ni shite imasu", fr:"Je fais attention à ne pas trop manger de sucré" } ]},
  { s:"〜ことにしている", sRomaji:"koto ni shite iru", fr:"« J'ai pour règle de… » : une décision personnelle devenue habitude.", covered:false, ex:[
    { jp:"毎晩、十時に寝ることにしています", romaji:"Maiban, juuji ni neru koto ni shite imasu", fr:"J'ai pour règle de me coucher à dix heures chaque soir" },
    { jp:"日曜日は何も予定を入れないことにしています", romaji:"Nichiyoubi wa nani mo yotei o irenai koto ni shite imasu", fr:"Le dimanche, je ne prévois jamais rien (c'est ma règle)" } ]},
  { s:"Keigo de respect avec le passif（〜（ら）れる）", sRomaji:"-(ra)reru", fr:"Même forme que le passif, mais utilisée pour élever la personne qui fait l'action (prof, chef). Le contexte fait la différence.", covered:false, ex:[
    { jp:"先生は毎朝、新聞を読まれます", romaji:"Sensei wa maiasa, shinbun o yomaremasu", fr:"Le professeur lit le journal chaque matin" },
    { jp:"社長は明日、京都へ行かれます", romaji:"Shachou wa ashita, Kyouto e ikaremasu", fr:"Le président ira à Kyoto demain" } ]},
];

export const N4_GRAMMAR_QUIZ_EXTRA = [
  { q:"もっとゆっくり話して＿＿＿です。", qRomaji:"Motto yukkuri hanashite ___ desu.", choices:["ほしい","たい","ください","ほしく"], choicesRomaji:["hoshii","tai","kudasai","hoshiku"], ok:"ほしい", explanation:"〜てほしいです = « je voudrais que tu / vous… ». On exprime ce qu'on attend de l'autre." },
  { q:"弟はゲームを買い＿＿＿います。", qRomaji:"Otouto wa geemu o kai ___ imasu.", choices:["たがって","たくて","たいで","たそうで"], choicesRomaji:["tagatte","takute","taide","tasoude"], ok:"たがって", explanation:"Pour dire ce que veut une autre personne (ton frère), on prend 〜たがっている, pas 〜たい." },
  { q:"ちょっとトイレに行って＿＿＿ね。すぐ戻ります。", qRomaji:"Chotto toire ni itte ___ ne. Sugu modorimasu.", choices:["きます","います","あります","しまいます"], choicesRomaji:["kimasu","imasu","arimasu","shimaimasu"], ok:"きます", explanation:"〜てきます = aller faire quelque chose et revenir. C'est la phrase qu'on dit en partant (行ってきます)." },
  { q:"日本に来た＿＿＿で、まだ慣れていません。", qRomaji:"Nihon ni kita ___ de, mada narete imasen.", choices:["ばかり","だけ","あいだ","ため"], choicesRomaji:["bakari","dake","aida","tame"], ok:"ばかり", explanation:"Vた + ばかり = « je viens de… ». On vient d'arriver, donc on n'est pas encore habituée." },
  { q:"弟はゲームを＿＿＿ばかりいます。", qRomaji:"Otouto wa geemu o ___ bakari imasu.", choices:["して","する","した","しない"], choicesRomaji:["shite","suru","shita","shinai"], ok:"して", explanation:"〜てばかりいる = « ne faire que… ». Le verbe se met à la forme en て." },
  { q:"今、ご飯を食べている＿＿＿です。", qRomaji:"Ima, gohan o tabete iru ___ desu.", choices:["ところ","はず","つもり","ため"], choicesRomaji:["tokoro","hazu","tsumori","tame"], ok:"ところ", explanation:"Vている + ところ = « être en train de… », au moment précis où on parle." },
  { q:"日本の文化＿＿＿調べています。", qRomaji:"Nihon no bunka ___ shirabete imasu.", choices:["について","によって","として","までに"], choicesRomaji:["ni tsuite","ni yotte","to shite","made ni"], ok:"について", explanation:"〜について = « à propos de / sur ». On fait des recherches sur la culture japonaise." },
  { q:"国＿＿＿習慣が違います。", qRomaji:"Kuni ___ shuukan ga chigaimasu.", choices:["によって","について","として","までに"], choicesRomaji:["ni yotte","ni tsuite","to shite","made ni"], ok:"によって", explanation:"〜によって = « selon / en fonction de » : la coutume change d'un pays à l'autre." },
  { q:"留学生＿＿＿京都に住んでいます。", qRomaji:"Ryuugakusei ___ Kyouto ni sunde imasu.", choices:["として","について","によって","のために"], choicesRomaji:["to shite","ni tsuite","ni yotte","no tame ni"], ok:"として", explanation:"〜として = « en tant que ». On décrit son statut : étudiante étrangère." },
  { q:"朝ごはんを食べ＿＿＿家を出ました。", qRomaji:"Asagohan o tabe ___ ie o demashita.", choices:["ずに","なくて","ないに","ずで"], choicesRomaji:["zu ni","nakute","nai ni","zu de"], ok:"ずに", explanation:"〜ずに = « sans… » (comme 〜ないで). 食べ + ずに = sans manger." },
  { q:"駅まで歩いて十分＿＿＿です。", qRomaji:"Eki made aruite juppun ___ desu.", choices:["ぐらい","しか","ながら","ため"], choicesRomaji:["gurai","shika","nagara","tame"], ok:"ぐらい", explanation:"〜ぐらい / くらい après une quantité = « environ ». Environ dix minutes à pied." },
  { q:"音楽を聞き＿＿＿勉強します。", qRomaji:"Ongaku o kiki ___ benkyou shimasu.", choices:["ながら","たり","ても","ので"], choicesRomaji:["nagara","tari","temo","node"], ok:"ながら", explanation:"Radical en ます + ながら = deux actions en même temps (« tout en… »)." },
  { q:"子どものとき、母に野菜を食べ＿＿＿＿＿。（obligée）", qRomaji:"Kodomo no toki, haha ni yasai o tabe ___.", choices:["させられました","させました","られました","たがりました"], choicesRomaji:["saseraremashita","sasemashita","raremashita","tagarimashita"], ok:"させられました", explanation:"〜させられる (causatif-passif) = « être obligé de… ». On a mangé les légumes contre son gré." },
  { q:"私にその仕事をやら＿＿＿ください。", qRomaji:"Watashi ni sono shigoto o yara ___ kudasai.", choices:["せて","せられて","れて","せない"], choicesRomaji:["sete","serarete","rete","senai"], ok:"せて", explanation:"〜（さ）せてください = « laissez-moi… » : on demande la permission de faire quelque chose." },
  { q:"彼は京都出身＿＿＿です。（il paraît）", qRomaji:"Kare wa Kyouto shusshin ___ desu.", choices:["らしい","そう","ようで","みたいに"], choicesRomaji:["rashii","sou","you de","mitai ni"], ok:"らしい", explanation:"Nom + らしい = « il paraît que c'est… ». Avec un nom, そう ne marche pas directement (il faudrait だそうです)." },
  { q:"ニュース＿＿＿＿、明日は台風が来るそうです。", qRomaji:"Nyuusu ___, ashita wa taifuu ga kuru sou desu.", choices:["によると","について","として","にとって"], choicesRomaji:["ni yoru to","ni tsuite","to shite","ni totte"], ok:"によると", explanation:"〜によると = « d'après… ». On cite la source de l'information." },
  { q:"京都の夏は暑い＿＿＿＿＿います。（on dit que）", qRomaji:"Kyouto no natsu wa atsui ___ imasu.", choices:["と言われて","と言って","と話されて","を言われて"], choicesRomaji:["to iwarete","to itte","to hanasarete","o iwarete"], ok:"と言われて", explanation:"〜と言われている = « on dit que… ». C'est une opinion répandue." },
  { q:"雨が降り＿＿＿＿ました。（a commencé）", qRomaji:"Ame ga furi ___ mashita.", choices:["始め","続け","終わり","過ぎ"], choicesRomaji:["hajime","tsuzuke","owari","sugi"], ok:"始め", explanation:"降り + 始める = commencer à pleuvoir. 続ける = continuer, 終わる = finir." },
  { q:"漢字の書き＿＿を教えてください。", qRomaji:"Kanji no kaki ___ o oshiete kudasai.", choices:["かた","やすい","すぎ","ながら"], choicesRomaji:["kata","yasui","sugi","nagara"], ok:"かた", explanation:"Radical en ます + 方 (かた) = la manière de faire. 書き方 = la façon d'écrire." },
  { q:"財布に百円＿＿＿ありません。", qRomaji:"Saifu ni hyakuen ___ arimasen.", choices:["しか","だけ","も","ばかり"], choicesRomaji:["shika","dake","mo","bakari"], ok:"しか", explanation:"〜しか + négatif = « ne… que ». Ici, il ne reste que cent yens." },
  { q:"早く寝＿＿＿＿。（ordre doux d'une mère）", qRomaji:"Hayaku ne ___.", choices:["なさい","ください","ましょう","たい"], choicesRomaji:["nasai","kudasai","mashou","tai"], ok:"なさい", explanation:"Radical en ます + なさい = ordre doux, d'un parent ou d'un professeur." },
  { q:"日本語が上手になりたいなら、毎日話す＿＿＿です。（conseil）", qRomaji:"Nihongo ga jouzu ni naritai nara, mainichi hanasu ___ desu.", choices:["こと","つもり","はず","ため"], choicesRomaji:["koto","tsumori","hazu","tame"], ok:"こと", explanation:"Vる + ことだ = « le mieux, c'est de… ». Un conseil direct." },
  { q:"電車に乗ろ＿としたとき、ドアが閉まりました。", qRomaji:"Densha ni noro ___ to shita toki, doa ga shimarimashita.", choices:["う","る","て","ない"], choicesRomaji:["u","ru","te","nai"], ok:"う", explanation:"Forme volitive (乗ろう) + とする = « être sur le point de… ». Les portes se sont fermées pile à ce moment-là." },
  { q:"あの人が嘘をつく＿＿＿ありません。（c'est impossible）", qRomaji:"Ano hito ga uso o tsuku ___ arimasen.", choices:["はずが","ことが","ように","つもりが"], choicesRomaji:["hazu ga","koto ga","you ni","tsumori ga"], ok:"はずが", explanation:"〜はずがない = « il est impossible que… ». Une déduction forte." },
  { q:"先生が言った＿＿＿＿やりました。", qRomaji:"Sensei ga itta ___ yarimashita.", choices:["とおりに","あいだに","うちに","ばかりに"], choicesRomaji:["toori ni","aida ni","uchi ni","bakari ni"], ok:"とおりに", explanation:"〜とおりに = « exactement comme… ». J'ai fait comme le professeur l'a dit." },
  { q:"京都にいる＿＿＿＿、金閣寺へ行きたいです。", qRomaji:"Kyouto ni iru ___, Kinkakuji e ikitai desu.", choices:["あいだに","ところに","とおりに","ままに"], choicesRomaji:["aida ni","tokoro ni","toori ni","mama ni"], ok:"あいだに", explanation:"〜あいだに = « pendant que… ». On veut le faire à un moment durant le séjour." },
  { q:"若い＿＿＿に、いろいろな国へ行きたいです。", qRomaji:"Wakai ___ ni, iroiro na kuni e ikitai desu.", choices:["うち","まま","とおり","ばかり"], choicesRomaji:["uchi","mama","toori","bakari"], ok:"うち", explanation:"〜うちに = « tant que… » : on profite de l'état actuel (être jeune) avant qu'il change." },
  { q:"電気をつけた＿＿＿出かけてしまいました。", qRomaji:"Denki o tsuketa ___ dekakete shimaimashita.", choices:["まま","ばかり","うちに","ところ"], choicesRomaji:["mama","bakari","uchi ni","tokoro"], ok:"まま", explanation:"Vた + まま = « en laissant dans le même état ». La lumière est restée allumée." },
  { q:"先生の＿＿＿＿、試験に合格しました。（grâce à）", qRomaji:"Sensei no ___, shiken ni goukaku shimashita.", choices:["おかげで","せいで","ために","のに"], choicesRomaji:["okage de","sei de","tame ni","noni"], ok:"おかげで", explanation:"おかげで = « grâce à… » (résultat positif). せいで serait pour un résultat négatif." },
  { q:"すみません、写真を撮って＿＿＿＿ませんか？（très poli）", qRomaji:"Sumimasen, shashin o totte ___ masen ka?", choices:["いただけ","あげ","しまえ","みせ"], choicesRomaji:["itadake","age","shimae","mise"], ok:"いただけ", explanation:"〜ていただけませんか = « pourriez-vous… ? », la demande très polie." },
  { q:"「金閣寺」＿＿＿寺に行きました。", qRomaji:"\"Kinkakuji\" ___ tera ni ikimashita.", choices:["という","として","について","のような"], choicesRomaji:["to iu","to shite","ni tsuite","no you na"], ok:"という", explanation:"Nom + という + nom = « appelé… ». On présente le nom du temple." },
  { q:"家を出る＿＿＿、鍵をかけます。", qRomaji:"Ie o deru ___, kagi o kakemasu.", choices:["とき","あいだ","うち","まま"], choicesRomaji:["toki","aida","uchi","mama"], ok:"とき", explanation:"Vる + とき = « quand… » (avant de sortir). Avec 出た, ce serait après être sorti." },
  { q:"金曜日＿＿＿＿レポートを出してください。", qRomaji:"Kinyoubi ___ repooto o dashite kudasai.", choices:["までに","まで","から","より"], choicesRomaji:["made ni","made","kara","yori"], ok:"までに", explanation:"までに = « d'ici… au plus tard » pour une échéance. まで s'utiliserait pour une action qui dure." },
  { q:"お茶＿＿＿飲みませんか？", qRomaji:"Ocha ___ nomimasen ka?", choices:["でも","しか","ばかり","ほど"], choicesRomaji:["demo","shika","bakari","hodo"], ok:"でも", explanation:"お茶でも = « un thé ou quelque chose ». On propose sans insister." },
  { q:"もう帰らないと＿＿＿＿＿。", qRomaji:"Mou kaeranai to ___.", choices:["いけません","いいです","ほしいです","できません"], choicesRomaji:["ikemasen","ii desu","hoshii desu","dekimasen"], ok:"いけません", explanation:"〜ないといけません = « il faut que… » (forme orale de なければならない)." },
  { q:"朝ごはんを食べない＿＿＿があります。（il m'arrive de）", qRomaji:"Asagohan o tabenai ___ ga arimasu.", choices:["こと","はず","つもり","ため"], choicesRomaji:["koto","hazu","tsumori","tame"], ok:"こと", explanation:"〜ことがある = « il m'arrive de… ». Ça arrive de temps en temps." },
  { q:"先生は私に毎日復習する＿＿＿言いました。", qRomaji:"Sensei wa watashi ni mainichi fukushuu suru ___ iimashita.", choices:["ように","ために","ことに","ばかりに"], choicesRomaji:["you ni","tame ni","koto ni","bakari ni"], ok:"ように", explanation:"〜ように言う = rapporter ce qu'on a demandé de faire : « il m'a dit de réviser »." },
  { q:"毎朝、ニュースを見る＿＿＿しています。（je m'efforce de）", qRomaji:"Maiasa, nyuusu o miru ___ shite imasu.", choices:["ように","ことに","ばかりに","ために"], choicesRomaji:["you ni","koto ni","bakari ni","tame ni"], ok:"ように", explanation:"〜ようにしている = « je m'efforce de… ». ことにしている serait une règle fixée." },
  { q:"毎晩、十時に寝る＿＿＿しています。（c'est ma règle）", qRomaji:"Maiban, juuji ni neru ___ shite imasu.", choices:["ことに","ように","ために","ばかりに"], choicesRomaji:["koto ni","you ni","tame ni","bakari ni"], ok:"ことに", explanation:"〜ことにしている = « j'ai pour règle de… ». Une décision personnelle devenue habitude." },
  { q:"先生は毎朝、新聞を読＿＿＿＿。（respect）", qRomaji:"Sensei wa maiasa, shinbun o yo ___.", choices:["まれます","ませます","みます","もうます"], choicesRomaji:["maremasu","masemasu","mimasu","moumasu"], ok:"まれます", explanation:"La forme en 〜（ら）れる sert aussi à élever la personne : 読まれます = « le professeur lit » (avec respect)." },
];
