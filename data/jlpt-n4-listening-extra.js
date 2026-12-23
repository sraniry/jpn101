// 60 écoutes N4 supplémentaires (même format que jlpt-n4-listening.js). La bonne réponse est toujours choices[0] : l'appli mélange.
// Lignes : [qui, japonais, romaji, français]
const L = (id, type, setting, lines, q, choices, explanation) => ({
  id, type, setting,
  lines: lines.map(([who, jp, romaji, fr]) => ({ who, jp, romaji, fr })),
  q, choices, ok: choices[0], explanation,
});

export const N4_LISTENING_EXTRA = [
  // ── TÂCHE ───────────────────────────────────────────────
  L('t15', 'tâche', 'À la gare de Kyoto', [
    ['F', 'すみません、大阪まで行きたいんですが、どの電車に乗ればいいですか。', 'Sumimasen, Oosaka made ikitai n desu ga, dono densha ni noreba ii desu ka.', 'Pardon, je voudrais aller à Osaka. Quel train dois-je prendre ?'],
    ['M', '次の快速に乗ってください。新快速のほうが早いですが、あと十五分待たなければなりません。', 'Tsugi no kaisoku ni notte kudasai. Shinkaisoku no hou ga hayai desu ga, ato juugofun matanakereba narimasen.', 'Prenez le prochain rapide. Le nouveau rapide est plus rapide, mais il faut attendre encore 15 minutes.'],
    ['F', '急いでいるので、次のにします。', 'Isoide iru node, tsugi no ni shimasu.', 'Je suis pressée, donc je prends le prochain.'],
  ], 'Quel train la femme va-t-elle prendre ?',
  ['Le prochain train rapide', 'Le nouveau rapide, dans 15 minutes', 'Un bus pour Osaka', 'Le métro'],
  '急いでいるので、次のにします : « je suis pressée, donc je prends le prochain ». 次の快速 (tsugi no kaisoku) part tout de suite ; le 新快速 demande 15 minutes d\'attente de plus.'),

  L('t16', 'tâche', 'Dans un restaurant de ramen', [
    ['M', 'ご注文はお決まりですか。', 'Gochuumon wa okimari desu ka.', 'Vous avez choisi ?'],
    ['F', 'ラーメンを一つと、餃子を二つお願いします。', 'Raamen o hitotsu to, gyouza o futatsu onegai shimasu.', 'Un ramen et deux gyoza, s\'il vous plaît.'],
    ['M', 'お飲み物はいかがですか。', 'Onomimono wa ikaga desu ka.', 'Et comme boisson ?'],
    ['F', '水だけで大丈夫です。', 'Mizu dake de daijoubu desu.', 'Juste de l\'eau, ça ira.'],
  ], 'Qu\'est-ce que la cliente commande ?',
  ['Un ramen et deux gyoza, sans autre boisson', 'Deux ramen et un gyoza', 'Un ramen, deux gyoza et un thé', 'Un ramen seulement'],
  '一つ (hitotsu) = 1, 二つ (futatsu) = 2 : un ramen, deux gyoza. 水だけ (mizu dake) = seulement de l\'eau, donc pas de boisson payante.'),

  L('t17', 'tâche', 'Prendre rendez-vous chez le médecin', [
    ['F', '来週の火曜日に予約したいんですが。', 'Raishuu no kayoubi ni yoyaku shitai n desu ga.', 'Je voudrais prendre rendez-vous mardi prochain.'],
    ['M', '火曜日は午前しか空いていません。十時はいかがですか。', 'Kayoubi wa gozen shika aite imasen. Juuji wa ikaga desu ka.', 'Mardi, il ne reste que le matin. 10 h, ça irait ?'],
    ['F', '午前は仕事があるので、水曜日の午後はどうですか。', 'Gozen wa shigoto ga aru node, suiyoubi no gogo wa dou desu ka.', 'J\'ai du travail le matin. Et mercredi après-midi ?'],
    ['M', '水曜日なら、二時半が空いています。', 'Suiyoubi nara, nijihan ga aite imasu.', 'Mercredi, il y a de la place à 14 h 30.'],
    ['F', 'ではそれでお願いします。', 'Dewa sore de onegai shimasu.', 'Alors je prends celui-là.'],
  ], 'Quand est le rendez-vous ?',
  ['Mercredi à 14 h 30', 'Mardi à 10 h', 'Mercredi à 10 h', 'Mardi à 14 h 30'],
  'Elle refuse mardi matin (仕事がある) et choisit 水曜日の二時半 : mercredi 14 h 30. 二時半 = deux heures et demie.'),

  L('t18', 'tâche', 'En cours de japonais', [
    ['M', '来週は試験なので、宿題はありません。でも、教科書の三十ページから四十ページまで、よく復習しておいてください。', 'Raishuu wa shiken na node, shukudai wa arimasen. Demo, kyoukasho no sanjuppeeji kara yonjuppeeji made, yoku fukushuu shite oite kudasai.', 'La semaine prochaine, c\'est l\'examen, donc pas de devoirs. Mais révisez bien le manuel des pages 30 à 40.'],
    ['F', '作文は出さなくてもいいですか。', 'Sakubun wa dasanakute mo ii desu ka.', 'On n\'a pas besoin de rendre la rédaction ?'],
    ['M', 'はい、作文は再来週で大丈夫です。', 'Hai, sakubun wa saraishuu de daijoubu desu.', 'Non, la rédaction, c\'est pour dans deux semaines.'],
  ], 'Que doivent faire les étudiants d\'ici l\'examen ?',
  ['Réviser les pages 30 à 40 du manuel', 'Rendre une rédaction', 'Faire des exercices écrits', 'Ils n\'ont rien à faire'],
  '復習しておいてください = « révisez d\'avance ». Les pages sont 三十 à 四十. La rédaction est pour 再来週 (dans deux semaines).'),

  L('t19', 'tâche', 'Deux amis, avant de sortir', [
    ['F', '天気予報では、午後から雨だって。', 'Tenki yohou de wa, gogo kara ame datte.', 'Selon la météo, il pleut à partir de l\'après-midi.'],
    ['M', '本当？傘、持ってきてないよ。', 'Hontou? Kasa, motte kite nai yo.', 'Vraiment ? Je n\'ai pas apporté de parapluie.'],
    ['F', '私、折りたたみ傘が二本あるから、一つ貸してあげる。', 'Watashi, oritatami-gasa ga nihon aru kara, hitotsu kashite ageru.', 'J\'ai deux parapluies pliants, je t\'en prête un.'],
    ['M', 'ありがとう。助かる。', 'Arigatou. Tasukaru.', 'Merci. Tu me sauves.'],
  ], 'Que va faire l\'homme ?',
  ['Emprunter un parapluie pliant à la femme', 'Acheter un parapluie au konbini', 'Rentrer avant la pluie', 'Prendre un taxi'],
  '貸してあげる (kashite ageru) = « je te prête ». 助かる = « ça m\'aide, tu me sauves ».'),

  L('t20', 'tâche', 'Au téléphone, dans une entreprise', [
    ['F', 'もしもし、田中さんをお願いします。', 'Moshimoshi, Tanaka-san o onegai shimasu.', 'Allô, je voudrais parler à M. Tanaka.'],
    ['M', '申し訳ありません。田中は今、会議中です。一時間後に戻る予定です。', 'Moushiwake arimasen. Tanaka wa ima, kaigichuu desu. Ichijikan-go ni modoru yotei desu.', 'Désolé. M. Tanaka est en réunion. Il doit revenir dans une heure.'],
    ['F', 'では、また後でかけ直します。', 'Dewa, mata ato de kakenaoshimasu.', 'Alors je rappellerai plus tard.'],
    ['M', 'かしこまりました。お名前をお伺いしてもよろしいですか。', 'Kashikomarimashita. Onamae o ukagatte mo yoroshii desu ka.', 'Très bien. Puis-je avoir votre nom ?'],
    ['F', '山本です。', 'Yamamoto desu.', 'Yamamoto.'],
  ], 'Que va faire Mme Yamamoto ?',
  ['Rappeler plus tard', 'Laisser un message', 'Attendre au bureau', 'Envoyer un e-mail'],
  'かけ直します (kakenaoshimasu) = « je rappellerai ». 一時間後 = dans une heure. Elle ne laisse pas de message.'),

  L('t21', 'tâche', 'Au konbini, à la caisse', [
    ['M', '袋はご利用ですか。', 'Fukuro wa goriyou desu ka.', 'Vous voulez un sac ?'],
    ['F', 'いいえ、持っているので結構です。', 'Iie, motte iru node kekkou desu.', 'Non, j\'en ai un, ça ira.'],
    ['M', 'お弁当は温めますか。', 'Obentou wa atatamemasu ka.', 'Je réchauffe le bento ?'],
    ['F', 'はい、お願いします。', 'Hai, onegai shimasu.', 'Oui, s\'il vous plaît.'],
  ], 'Que demande la cliente ?',
  ['Pas de sac, mais faire réchauffer le bento', 'Un sac et faire réchauffer le bento', 'Pas de sac et ne pas réchauffer', 'Un sac sans réchauffer'],
  '結構です (kekkou desu) = « non merci, c\'est bon ». 温めますか → はい、お願いします : elle accepte le réchauffage.'),

  L('t22', 'tâche', 'Demander son chemin', [
    ['F', 'すみません、郵便局はどこですか。', 'Sumimasen, yuubinkyoku wa doko desu ka.', 'Pardon, où est la poste ?'],
    ['M', 'この道をまっすぐ行って、二つ目の信号を右に曲がってください。銀行の隣にあります。', 'Kono michi o massugu itte, futatsume no shingou o migi ni magatte kudasai. Ginkou no tonari ni arimasu.', 'Allez tout droit, tournez à droite au deuxième feu. C\'est à côté de la banque.'],
  ], 'Où se trouve la poste ?',
  ['Au deuxième feu, à droite, à côté de la banque', 'Au premier feu, à droite, à côté de la banque', 'Au deuxième feu, à gauche, en face de la banque', 'Tout droit, juste avant la banque'],
  '二つ目の信号 = le 2e feu ; 右 (migi) = droite ; 隣 (tonari) = à côté.'),

  L('t23', 'tâche', 'Deux amis fixent un rendez-vous', [
    ['M', '日曜日、映画に行かない？', 'Nichiyoubi, eiga ni ikanai?', 'Dimanche, on va au cinéma ?'],
    ['F', 'ごめん、日曜日は友達の引っ越しを手伝う約束なんだ。土曜日ならいいよ。', 'Gomen, nichiyoubi wa tomodachi no hikkoshi o tetsudau yakusoku nan da. Doyoubi nara ii yo.', 'Désolée, dimanche j\'ai promis d\'aider une amie à déménager. Samedi, ça va.'],
    ['M', '土曜日は部活があるから、午後からなら大丈夫。', 'Doyoubi wa bukatsu ga aru kara, gogo kara nara daijoubu.', 'Samedi j\'ai mon club, mais l\'après-midi, ça va.'],
    ['F', 'じゃ、土曜日の四時に駅で会おう。', 'Ja, doyoubi no yoji ni eki de aou.', 'Alors on se retrouve samedi à 16 h à la gare.'],
  ], 'Quand vont-ils se retrouver ?',
  ['Samedi à 16 h, à la gare', 'Dimanche à 16 h, à la gare', 'Samedi à 14 h, au cinéma', 'Dimanche après-midi, chez elle'],
  '日曜日 est refusé (引っ越し). 土曜日の四時に駅で : samedi 4 h (16 h) à la gare.'),

  L('t24', 'tâche', 'À la réception d\'un hôtel', [
    ['F', 'チェックアウトは何時までですか。', 'Chekkuauto wa nanji made desu ka.', 'Le départ est possible jusqu\'à quelle heure ?'],
    ['M', '十一時までです。ただ、お荷物は夕方六時まで預かることができます。', 'Juuichiji made desu. Tada, onimotsu wa yuugata rokuji made azukaru koto ga dekimasu.', 'Jusqu\'à 11 h. Mais nous pouvons garder vos bagages jusqu\'à 18 h.'],
    ['F', 'じゃ、荷物を預けて、観光してから取りに来ます。', 'Ja, nimotsu o azukete, kankou shite kara tori ni kimasu.', 'Alors je laisse mes bagages, je visite, puis je reviens les chercher.'],
  ], 'Que va faire la cliente ?',
  ['Laisser ses bagages et revenir les chercher', 'Partir à 18 h', 'Prolonger sa chambre', 'Envoyer ses bagages par la poste'],
  '預けて (azukete) = « laisser en dépôt » ; 取りに来ます = « je viendrai les prendre ».'),

  L('t25', 'tâche', 'À la bibliothèque', [
    ['M', '本を借りたいんですが。', 'Hon o karitai n desu ga.', 'Je voudrais emprunter des livres.'],
    ['F', '図書館カードはお持ちですか。', 'Toshokan kaado wa omochi desu ka.', 'Vous avez une carte de bibliothèque ?'],
    ['M', 'いいえ、まだ作っていません。', 'Iie, mada tsukutte imasen.', 'Non, je n\'en ai pas encore fait.'],
    ['F', 'では、こちらの用紙に名前と住所を書いてください。身分証明書も見せてくださいね。', 'Dewa, kochira no youshi ni namae to juusho o kaite kudasai. Mibun shoumeisho mo misete kudasai ne.', 'Alors écrivez votre nom et votre adresse sur ce formulaire. Montrez aussi une pièce d\'identité.'],
  ], 'Que doit faire l\'homme d\'abord ?',
  ['Remplir un formulaire et montrer une pièce d\'identité', 'Emprunter directement les livres', 'Payer l\'abonnement', 'Revenir avec une photo'],
  'Pas de carte : il faut en créer une. 用紙に書く (remplir le formulaire) + 身分証明書を見せる (montrer une pièce d\'identité).'),

  L('t26', 'tâche', 'Dans un magasin de vêtements', [
    ['F', 'このシャツ、Mサイズはありますか。', 'Kono shatsu, emu saizu wa arimasu ka.', 'Cette chemise existe en taille M ?'],
    ['M', '申し訳ありません、Mは売り切れです。Lでしたら、ございますが。', 'Moushiwake arimasen, emu wa urikire desu. Eru deshitara, gozaimasu ga.', 'Désolé, le M est épuisé. Le L est disponible.'],
    ['F', 'Lは大きすぎるかもしれません。', 'Eru wa ookisugiru kamo shiremasen.', 'Le L est peut-être trop grand.'],
    ['M', '来週、入荷する予定です。', 'Raishuu, nyuuka suru yotei desu.', 'Nous devons en recevoir la semaine prochaine.'],
    ['F', 'じゃ、来週また来ます。', 'Ja, raishuu mata kimasu.', 'Alors je reviendrai la semaine prochaine.'],
  ], 'Que fait la cliente ?',
  ['Elle reviendra la semaine prochaine', 'Elle achète la taille L', 'Elle commande en ligne', 'Elle achète une autre chemise'],
  '売り切れ = épuisé ; 入荷 = arrivage. 来週また来ます : elle reviendra la semaine prochaine.'),

  L('t27', 'tâche', 'À l\'arrêt de bus', [
    ['M', 'このバスは清水寺に行きますか。', 'Kono basu wa Kiyomizu-dera ni ikimasu ka.', 'Ce bus va au Kiyomizu-dera ?'],
    ['F', 'いいえ、これは行きません。五番のバスに乗ってください。あそこの停留所です。', 'Iie, kore wa ikimasen. Goban no basu ni notte kudasai. Asoko no teiryuujo desu.', 'Non, celui-ci n\'y va pas. Prenez le bus n° 5, à l\'arrêt là-bas.'],
  ], 'Que doit faire l\'homme ?',
  ['Prendre le bus n° 5 à l\'autre arrêt', 'Monter dans ce bus', 'Marcher jusqu\'au temple', 'Prendre le bus n° 15 ici'],
  '五番 (goban) = n° 5. あそこの停留所 = l\'arrêt là-bas. Ce bus-ci ne va pas au temple (行きません).'),

  L('t28', 'tâche', 'À la poste', [
    ['F', 'この荷物を台湾に送りたいんですが。', 'Kono nimotsu o Taiwan ni okuritai n desu ga.', 'Je voudrais envoyer ce colis à Taïwan.'],
    ['M', '航空便と船便がありますが、船便は一か月ぐらいかかります。', 'Koukuubin to funabin ga arimasu ga, funabin wa ikkagetsu gurai kakarimasu.', 'Il y a l\'avion et le bateau. Le bateau prend environ un mois.'],
    ['F', '来週までに着いてほしいので、航空便にします。', 'Raishuu made ni tsuite hoshii node, koukuubin ni shimasu.', 'Je veux qu\'il arrive d\'ici la semaine prochaine, donc je prends l\'avion.'],
  ], 'Comment la femme va-t-elle envoyer le colis ?',
  ['Par avion', 'Par bateau', 'Par train', 'Elle ne l\'envoie pas'],
  '航空便 (koukuubin) = courrier par avion ; 船便 (funabin) = par bateau, environ un mois. Elle veut qu\'il arrive vite.'),

  L('t29', 'tâche', 'Deux étudiants à la cantine', [
    ['M', '今日のランチ、何にする？', 'Kyou no ranchi, nani ni suru?', 'Qu\'est-ce que tu prends pour le déjeuner ?'],
    ['F', '私はカレーにしようかな。でも、辛いのはちょっと…。', 'Watashi wa karee ni shiyou kana. Demo, karai no wa chotto…', 'Je vais peut-être prendre le curry. Mais le piquant, bof…'],
    ['M', '食堂のカレーは甘口だよ。僕もそれにする。', 'Shokudou no karee wa amakuchi da yo. Boku mo sore ni suru.', 'Le curry de la cantine est doux. Je prends la même chose.'],
  ], 'Que vont manger les deux étudiants ?',
  ['Du curry doux', 'Du curry épicé', 'Des ramen', 'Un menu du jour différent chacun'],
  '甘口 (amakuchi) = doux, pas piquant (辛口 = relevé). 僕もそれにする : « je prends ça aussi ».'),

  L('t30', 'tâche', 'À propos d\'un jour férié', [
    ['F', '来週の月曜日は祝日だから、図書館は休みだよね。', 'Raishuu no getsuyoubi wa shukujitsu da kara, toshokan wa yasumi da yo ne.', 'Lundi prochain est férié, donc la bibliothèque est fermée, non ?'],
    ['M', 'うん。でも、火曜日は開いているよ。', 'Un. Demo, kayoubi wa aite iru yo.', 'Oui. Mais mardi elle est ouverte.'],
    ['F', 'じゃ、返す本は火曜日に持っていこう。', 'Ja, kaesu hon wa kayoubi ni motte ikou.', 'Alors j\'apporterai les livres à rendre mardi.'],
  ], 'Quand la femme rendra-t-elle les livres ?',
  ['Mardi', 'Lundi', 'Mercredi', 'Le week-end'],
  '祝日 (shukujitsu) = jour férié, donc fermé lundi. 火曜日に持っていこう : « j\'irai les apporter mardi ».'),

  L('t31', 'tâche', 'La veille d\'un voyage', [
    ['F', '明日の朝、何時に家を出る？', 'Ashita no asa, nanji ni ie o deru?', 'Demain matin, on part de la maison à quelle heure ?'],
    ['M', '飛行機が九時だから、七時に出たほうがいいと思う。', 'Hikouki ga kuji da kara, shichiji ni deta hou ga ii to omou.', 'L\'avion est à 9 h, donc je pense qu\'il vaut mieux partir à 7 h.'],
    ['F', 'じゃあ、六時に起きなきゃね。', 'Jaa, rokuji ni okinakya ne.', 'Alors il faut se lever à 6 h.'],
  ], 'À quelle heure vont-ils se lever ?',
  ['À 6 h', 'À 7 h', 'À 9 h', 'À 5 h'],
  '起きなきゃ = « il faut se lever » (起きなければ). Départ à 7 h (七時), lever à 6 h (六時). Attention : l\'avion est à 9 h.'),

  L('t32', 'tâche', 'Réservation par téléphone', [
    ['M', '金曜日の夜、四人で予約できますか。', 'Kinyoubi no yoru, yonin de yoyaku dekimasu ka.', 'Vendredi soir, je peux réserver pour quatre ?'],
    ['F', '金曜日は七時か九時なら空いております。', 'Kinyoubi wa shichiji ka kuji nara aite orimasu.', 'Vendredi, il reste 19 h ou 21 h.'],
    ['M', '七時でお願いします。', 'Shichiji de onegai shimasu.', '19 h, s\'il vous plaît.'],
    ['F', 'お名前とお電話番号をお願いします。', 'Onamae to odenwa bangou o onegai shimasu.', 'Votre nom et votre numéro de téléphone, s\'il vous plaît.'],
  ], 'Quelle réservation l\'homme fait-il ?',
  ['Vendredi 19 h pour 4 personnes', 'Vendredi 21 h pour 4 personnes', 'Vendredi 19 h pour 7 personnes', 'Samedi 19 h pour 4 personnes'],
  '四人 (yonin) = 4 personnes (pas 4 et 7 : 七 = shichi). 七時 = 19 h. Piège classique : 四 (yon) et 七 (shichi/nana).'),

  L('t33', 'tâche', 'Au bureau de change', [
    ['F', '日本のお金に替えたいんですが。', 'Nihon no okane ni kaetai n desu ga.', 'Je voudrais changer pour de l\'argent japonais.'],
    ['M', 'パスポートを見せてください。', 'Pasupooto o misete kudasai.', 'Montrez-moi votre passeport, s\'il vous plaît.'],
    ['F', 'はい。一万円ぐらい替えたいです。', 'Hai. Ichiman-en gurai kaetai desu.', 'Voilà. Je voudrais changer environ 10 000 yens.'],
    ['M', '五万円までなら、ここで替えられます。', 'Goman-en made nara, koko de kaeraremasu.', 'Jusqu\'à 50 000 yens, vous pouvez changer ici.'],
  ], 'Que doit montrer la cliente ?',
  ['Son passeport', 'Sa carte de séjour', 'Son billet d\'avion', 'Sa carte bancaire'],
  'Il demande パスポートを見せてください : le passeport. 一万 = 10 000 ; 五万 = 50 000.'),

  L('t34', 'tâche', 'Dans le bureau d\'un professeur', [
    ['F', '先生、レポートの締め切りを延ばしていただけませんか。', 'Sensei, repooto no shimekiri o nobashite itadakemasen ka.', 'Professeur, pourriez-vous repousser la date limite du rapport ?'],
    ['M', 'どうしましたか。', 'Dou shimashita ka.', 'Que se passe-t-il ?'],
    ['F', '先週から熱があって、書けなかったんです。', 'Senshuu kara netsu ga atte, kakenakatta n desu.', 'J\'ai de la fièvre depuis la semaine dernière, je n\'ai pas pu l\'écrire.'],
    ['M', 'わかりました。では金曜日までに出してください。', 'Wakarimashita. Dewa kinyoubi made ni dashite kudasai.', 'Je vois. Alors rendez-le d\'ici vendredi.'],
  ], 'Quand l\'étudiante doit-elle rendre le rapport ?',
  ['D\'ici vendredi', 'D\'ici lundi', 'Aujourd\'hui', 'À la fin du mois'],
  '締め切りを延ばす = repousser la date limite. 金曜日までに出してください : « rendez-le d\'ici vendredi ».'),

  L('t35', 'tâche', 'Au guichet du Shinkansen', [
    ['M', '京都から東京まで、新幹線の切符を二枚ください。', 'Kyouto kara Toukyou made, shinkansen no kippu o nimai kudasai.', 'Deux billets de Shinkansen de Kyoto à Tokyo, s\'il vous plaît.'],
    ['F', '指定席と自由席がありますが。', 'Shiteiseki to jiyuuseki ga arimasu ga.', 'Nous avons des places réservées et des places libres.'],
    ['M', '指定席でお願いします。窓側がいいです。', 'Shiteiseki de onegai shimasu. Madogawa ga ii desu.', 'Places réservées, s\'il vous plaît. Côté fenêtre de préférence.'],
  ], 'Quels billets l\'homme achète-t-il ?',
  ['Deux places réservées, côté fenêtre', 'Deux places libres, côté fenêtre', 'Un billet réservé', 'Deux places réservées, côté couloir'],
  '二枚 = 2 billets (plats). 指定席 = place réservée (自由席 = libre). 窓側 = côté fenêtre.'),

  L('t36', 'tâche', 'À la pharmacie', [
    ['F', '薬は一日三回、食事の後に飲んでください。', 'Kusuri wa ichinichi sankai, shokuji no ato ni nonde kudasai.', 'Prenez ce médicament trois fois par jour, après les repas.'],
    ['M', 'お酒は飲んでもいいですか。', 'Osake wa nonde mo ii desu ka.', 'Je peux boire de l\'alcool ?'],
    ['F', 'いいえ、薬を飲んでいる間は飲まないでください。', 'Iie, kusuri o nonde iru aida wa nomanaide kudasai.', 'Non, ne buvez pas pendant que vous prenez ce médicament.'],
  ], 'Qu\'est-ce que l\'homme ne doit pas faire ?',
  ['Boire de l\'alcool', 'Prendre le médicament après le repas', 'Manger pendant le traitement', 'Prendre le médicament trois fois par jour'],
  '飲まないでください = « ne buvez pas ». お酒 (osake) = alcool. Le médicament se prend bien après les repas, 3 fois par jour.'),

  L('t37', 'tâche', 'Changement de réunion', [
    ['M', '打ち合わせは三時からでしたよね。', 'Uchiawase wa sanji kara deshita yo ne.', 'La réunion était bien à 15 h ?'],
    ['F', '実は、部長が急に出張になったので、明日の十時に変更になりました。', 'Jitsu wa, buchou ga kyuu ni shucchou ni natta node, ashita no juuji ni henkou ni narimashita.', 'En fait, le directeur part soudain en déplacement, donc elle est déplacée à demain 10 h.'],
    ['M', 'わかりました。会議室は同じですか。', 'Wakarimashita. Kaigishitsu wa onaji desu ka.', 'D\'accord. La salle est la même ?'],
    ['F', 'いいえ、三階の小さい部屋です。', 'Iie, sankai no chiisai heya desu.', 'Non, c\'est la petite salle du 3e étage.'],
  ], 'Comment la réunion a-t-elle changé ?',
  ['Demain à 10 h, dans la petite salle du 3e étage', 'Aujourd\'hui à 15 h, même salle', 'Demain à 15 h, même salle', 'Demain à 10 h, au rez-de-chaussée'],
  '変更 (henkou) = changement. 明日の十時 + 三階の小さい部屋. Le 3e étage se dit 三階 (sangai).'),

  L('t38', 'tâche', 'Un couple se partage les tâches', [
    ['F', '今日は私が料理するから、あなたは洗濯してくれる？', 'Kyou wa watashi ga ryouri suru kara, anata wa sentaku shite kureru?', 'Aujourd\'hui je cuisine, tu peux faire la lessive ?'],
    ['M', 'いいよ。ゴミも出しておこうか。', 'Ii yo. Gomi mo dashite okou ka.', 'D\'accord. Je sors aussi les poubelles ?'],
    ['F', 'ありがとう。お願い。', 'Arigatou. Onegai.', 'Merci, volontiers.'],
  ], 'Que va faire l\'homme ?',
  ['La lessive et sortir les poubelles', 'La cuisine', 'La lessive seulement', 'La cuisine et les poubelles'],
  '洗濯 = lessive ; ゴミを出す = sortir les poubelles. La cuisine (料理), c\'est elle.'),

  // ── POINT (détail, raison) ─────────────────────────────
  L('p11', 'point', 'Deux amis qui se retrouvent', [
    ['F', '遅いよ。三十分も待ったんだから。', 'Osoi yo. Sanjuppun mo matta n da kara.', 'Tu es en retard ! J\'ai attendu 30 minutes.'],
    ['M', 'ごめん。電車が事故で止まっちゃって。', 'Gomen. Densha ga jiko de tomacchatte.', 'Désolé. Le train s\'est arrêté à cause d\'un accident.'],
    ['F', '連絡してくれればよかったのに。', 'Renraku shite kurereba yokatta noni.', 'Tu aurais pu me prévenir.'],
    ['M', '携帯の電池が切れてたんだ。', 'Keitai no denchi ga kireteta n da.', 'La batterie de mon portable était à plat.'],
  ], 'Pourquoi l\'homme n\'a-t-il pas prévenu ?',
  ['Son portable n\'avait plus de batterie', 'Le train était arrêté', 'Il a oublié', 'Il dormait'],
  '電池が切れてた = « la batterie était vide ». Le train arrêté explique le retard, pas l\'absence de message.'),

  L('p12', 'point', 'Préparer un pique-nique', [
    ['F', '明日は晴れるって。', 'Ashita wa hareru tte.', 'Il paraît qu\'il fera beau demain.'],
    ['M', '本当？でも、夕方から風が強くなるらしいよ。', 'Hontou? Demo, yuugata kara kaze ga tsuyoku naru rashii yo.', 'Vraiment ? Mais il paraît que le vent sera fort à partir de la fin d\'après-midi.'],
    ['F', 'じゃあ、ピクニックは昼のうちにしよう。', 'Jaa, pikunikku wa hiru no uchi ni shiyou.', 'Alors faisons le pique-nique en plein jour.'],
  ], 'Pourquoi font-ils le pique-nique en journée ?',
  ['Le vent se lèvera le soir', 'Il pleuvra le soir', 'Il fera trop chaud', 'Ils travaillent le soir'],
  '夕方から風が強くなる : à partir du soir, le vent se renforce. 昼のうちに = pendant la journée.'),

  L('p13', 'point', 'Choisir un restaurant', [
    ['M', 'あの店にしない？', 'Ano mise ni shinai?', 'On va dans ce restaurant ?'],
    ['F', 'あそこは人気だけど、いつも混んでるでしょう。', 'Asoko wa ninki da kedo, itsumo konderu deshou.', 'Il est populaire, mais il y a toujours du monde, non ?'],
    ['M', '今日は平日だから大丈夫だよ。それに、野菜料理がおいしいんだ。', 'Kyou wa heijitsu da kara daijoubu da yo. Sore ni, yasai ryouri ga oishii n da.', 'On est en semaine, ça ira. Et les plats de légumes sont délicieux.'],
    ['F', 'ベジタリアンの友達も来るから、ちょうどいいね。', 'Bejitarian no tomodachi mo kuru kara, choudo ii ne.', 'Une amie végétarienne vient aussi, donc c\'est parfait.'],
  ], 'Pourquoi ce restaurant convient-il ?',
  ['Il a de bons plats de légumes pour l\'amie végétarienne', 'Il n\'est jamais bondé', 'Il est très bon marché', 'Il est tout près de la gare'],
  '野菜料理がおいしい + ベジタリアンの友達 = ちょうどいい (parfait). Il est bondé d\'habitude, mais pas en semaine (平日).'),

  L('p14', 'point', 'Dans une boutique', [
    ['F', 'このかばん、五千円ですか。', 'Kono kaban, gosen-en desu ka.', 'Ce sac coûte 5 000 yens ?'],
    ['M', 'はい。でも今週は二割引きですので、四千円になります。', 'Hai. Demo konshuu wa niwaribiki desu node, yonsen-en ni narimasu.', 'Oui. Mais cette semaine il est à 20 % de réduction, donc 4 000 yens.'],
  ], 'Combien coûte le sac cette semaine ?',
  ['4 000 yens', '5 000 yens', '2 000 yens', '4 500 yens'],
  '二割引き (niwaribiki) = 20 % de réduction : 5 000 − 1 000 = 4 000 yens. 割 (wari) = 10 %.'),

  L('p15', 'point', 'Horaires de la mairie', [
    ['F', '市役所は何時まで開いていますか。', 'Shiyakusho wa nanji made aite imasu ka.', 'La mairie est ouverte jusqu\'à quelle heure ?'],
    ['M', '平日は五時までですが、水曜日だけ七時まで開いています。', 'Heijitsu wa goji made desu ga, suiyoubi dake shichiji made aite imasu.', 'En semaine jusqu\'à 17 h, mais le mercredi seulement jusqu\'à 19 h.'],
    ['F', 'じゃあ、水曜日に行きます。', 'Jaa, suiyoubi ni ikimasu.', 'Alors j\'irai mercredi.'],
  ], 'Jusqu\'à quelle heure la mairie ouvre-t-elle le mercredi ?',
  ['19 h', '17 h', '21 h', '15 h'],
  '五時 = 17 h (semaine) ; 七時 = 19 h (mercredi seulement). Piège : 五 (go) et 七 (shichi).'),

  L('p16', 'point', 'Au restaurant, au moment de payer', [
    ['M', '今日は僕がごちそうするよ。', 'Kyou wa boku ga gochisou suru yo.', 'Aujourd\'hui, c\'est moi qui t\'invite.'],
    ['F', 'え、悪いよ。先週も出してもらったし。', 'E, warui yo. Senshuu mo dashite moratta shi.', 'Oh, ce n\'est pas bien. Tu as déjà payé la semaine dernière.'],
    ['M', '今日は誕生日でしょう。遠慮しないで。', 'Kyou wa tanjoubi deshou. Enryo shinaide.', 'C\'est ton anniversaire aujourd\'hui. Ne te gêne pas.'],
  ], 'Pourquoi l\'homme invite-t-il la femme ?',
  ['C\'est l\'anniversaire de la femme', 'Il a été augmenté', 'C\'est son tour de payer', 'Elle a payé la semaine dernière'],
  '誕生日 (tanjoubi) = anniversaire. 遠慮しないで = « ne te retiens pas, ne fais pas de manières ».'),

  L('p17', 'point', 'Une conversation en classe', [
    ['F', 'どうして日本語を勉強しているんですか。', 'Doushite nihongo o benkyou shite iru n desu ka.', 'Pourquoi étudiez-vous le japonais ?'],
    ['M', '日本のアニメが好きなのと、いつか京都で働きたいからです。', 'Nihon no anime ga suki na no to, itsuka Kyouto de hatarakitai kara desu.', 'Parce que j\'aime les animés japonais et que je voudrais travailler à Kyoto un jour.'],
  ], 'Pourquoi l\'homme étudie-t-il le japonais ?',
  ['Il aime les animés et veut travailler à Kyoto', 'Pour un voyage de deux semaines', 'Sa famille est japonaise', 'Pour passer un examen d\'entrée'],
  '〜のと、〜から : deux raisons. アニメが好き (il aime les animés) et 京都で働きたい (il veut travailler à Kyoto).'),

  L('p18', 'point', 'Au bureau', [
    ['F', '山田さん、今日は来ませんね。', 'Yamada-san, kyou wa kimasen ne.', 'M. Yamada ne vient pas aujourd\'hui ?'],
    ['M', '子どもが熱を出したので、病院に連れていくそうです。午後には来ると言っていました。', 'Kodomo ga netsu o dashita node, byouin ni tsurete iku sou desu. Gogo ni wa kuru to itte imashita.', 'Son enfant a de la fièvre, donc il l\'emmène à l\'hôpital. Il a dit qu\'il viendrait dans l\'après-midi.'],
  ], 'Pourquoi M. Yamada est-il absent ce matin ?',
  ['Il emmène son enfant malade à l\'hôpital', 'Il est lui-même malade', 'Il est en voyage d\'affaires', 'Il a un jour de congé'],
  '熱を出す = avoir de la fièvre ; 連れていく = emmener. Il vient l\'après-midi (午後には来る).'),

  L('p19', 'point', 'Annonce en gare', [
    ['F', 'ただいま、強い雨のため、京都線は運転を見合わせております。再開は午後八時ごろの見込みです。', 'Tadaima, tsuyoi ame no tame, Kyouto-sen wa unten o miawasete orimasu. Saikai wa gogo hachiji goro no mikomi desu.', 'En ce moment, à cause de la forte pluie, la ligne de Kyoto est suspendue. La reprise est prévue vers 20 h.'],
  ], 'Que dit l\'annonce ?',
  ['Le service est suspendu à cause de la pluie, reprise vers 20 h', 'Le train a du retard à cause d\'un accident', 'Le service est supprimé aujourd\'hui', 'La reprise est prévue vers 18 h'],
  '運転を見合わせる = suspendre la circulation. 強い雨のため = à cause de la forte pluie. 午後八時 = 20 h.'),

  L('p20', 'point', 'Les règles de la colocation', [
    ['M', 'ゴミは月曜日と木曜日に出してください。', 'Gomi wa getsuyoubi to mokuyoubi ni dashite kudasai.', 'Sortez les poubelles le lundi et le jeudi.'],
    ['F', '朝何時までですか。', 'Asa nanji made desu ka.', 'Jusqu\'à quelle heure le matin ?'],
    ['M', '八時までです。夜に出してはいけません。カラスが来ますから。', 'Hachiji made desu. Yoru ni dashite wa ikemasen. Karasu ga kimasu kara.', 'Jusqu\'à 8 h. Il ne faut pas les sortir la nuit, car les corbeaux viennent.'],
  ], 'Pourquoi ne faut-il pas sortir les poubelles le soir ?',
  ['À cause des corbeaux', 'À cause du bruit', 'Le camion passe la nuit', 'C\'est interdit par la mairie'],
  '〜てはいけません = c\'est interdit. カラス (karasu) = corbeau. Autres infos : lundi et jeudi, jusqu\'à 8 h.'),

  L('p21', 'point', 'Kyoto ou Osaka ?', [
    ['M', '京都と大阪、どっちが好き？', 'Kyouto to Oosaka, docchi ga suki?', 'Kyoto ou Osaka, laquelle préfères-tu ?'],
    ['F', '大阪も楽しいけど、私は静かな京都のほうが好き。食べ物は大阪のほうが安いけどね。', 'Oosaka mo tanoshii kedo, watashi wa shizuka na Kyouto no hou ga suki. Tabemono wa Oosaka no hou ga yasui kedo ne.', 'Osaka est amusante aussi, mais je préfère le calme de Kyoto. Par contre, la nourriture est moins chère à Osaka.'],
  ], 'Qu\'est-ce qui est moins cher à Osaka ?',
  ['La nourriture', 'Les hôtels', 'Les transports', 'Les temples'],
  '〜のほうが安い = « est moins cher ». Elle préfère Kyoto (静か = calme), mais 食べ物は大阪のほうが安い.'),

  L('p22', 'point', 'Un voyage menacé par le typhon', [
    ['F', '来週の旅行、天気が心配だね。', 'Raishuu no ryokou, tenki ga shinpai da ne.', 'Pour le voyage de la semaine prochaine, la météo m\'inquiète.'],
    ['M', '台風が来るかもしれないって。もし来たら、延期しよう。', 'Taifuu ga kuru kamo shirenai tte. Moshi kitara, enki shiyou.', 'Il paraît qu\'un typhon pourrait arriver. S\'il vient, on reporte.'],
    ['F', 'キャンセル料はかからないの？', 'Kyanseru-ryou wa kakaranai no?', 'Il n\'y a pas de frais d\'annulation ?'],
    ['M', '前の日までなら、無料だって。', 'Mae no hi made nara, muryou datte.', 'Jusqu\'à la veille, c\'est gratuit, paraît-il.'],
  ], 'Jusqu\'à quand l\'annulation est-elle gratuite ?',
  ['Jusqu\'à la veille du départ', 'Jusqu\'à une semaine avant', 'Le jour même', 'Jamais'],
  '前の日まで = jusqu\'à la veille. 無料 (muryou) = gratuit. 延期 = report.'),

  L('p23', 'point', 'Que fais-tu le week-end ?', [
    ['M', '週末は何をしてるの？', 'Shuumatsu wa nani o shiteru no?', 'Tu fais quoi le week-end ?'],
    ['F', 'たいてい、家で本を読んでるよ。でも先月から、ヨガ教室に通い始めたんだ。', 'Taitei, ie de hon o yonderu yo. Demo sengetsu kara, yoga kyoushitsu ni kayoi hajimeta n da.', 'En général, je lis à la maison. Mais depuis le mois dernier, j\'ai commencé des cours de yoga.'],
  ], 'Qu\'a-t-elle commencé le mois dernier ?',
  ['Des cours de yoga', 'La lecture', 'Un travail à temps partiel', 'Un cours de japonais'],
  '通い始めた = « a commencé à suivre (régulièrement) ». ヨガ教室 = cours de yoga ; 先月 = le mois dernier.'),

  L('p24', 'point', 'Changement d\'horaire d\'un cours', [
    ['F', '授業は何時からですか。', 'Jugyou wa nanji kara desu ka.', 'Le cours commence à quelle heure ?'],
    ['M', '今日は先生の都合で、十時半からになりました。いつもより三十分遅いです。', 'Kyou wa sensei no tsugou de, juujihan kara ni narimashita. Itsumo yori sanjuppun osoi desu.', 'Aujourd\'hui, pour des raisons liées au professeur, il commence à 10 h 30. C\'est 30 minutes plus tard que d\'habitude.'],
  ], 'À quelle heure le cours commence-t-il d\'habitude ?',
  ['À 10 h', 'À 10 h 30', 'À 11 h', 'À 9 h 30'],
  'Aujourd\'hui 10 h 30, soit 30 minutes plus tard qu\'habituellement : donc 10 h. 都合 (tsugou) = contraintes personnelles.'),

  L('p25', 'point', 'Un colis en retard', [
    ['M', '荷物、午前中に届くはずだったのに、まだ来ないな。', 'Nimotsu, gozenchuu ni todoku hazu datta noni, mada konai na.', 'Le colis devait arriver ce matin, et il n\'est toujours pas là.'],
    ['F', '配達の人に電話してみたら？', 'Haitatsu no hito ni denwa shite mitara?', 'Tu pourrais appeler le livreur ?'],
    ['M', 'さっきかけたよ。道が込んでいて、夕方になるって。', 'Sakki kaketa yo. Michi ga konde ite, yuugata ni naru tte.', 'Je l\'ai fait tout à l\'heure. La route est encombrée, il dit que ce sera en fin d\'après-midi.'],
  ], 'Quand le colis arrivera-t-il ?',
  ['En fin d\'après-midi', 'Ce matin', 'Demain', 'À midi'],
  '夕方 (yuugata) = fin d\'après-midi / début de soirée. 道が込んでいる = la route est encombrée.'),

  L('p26', 'point', 'Dans un café', [
    ['F', 'コーヒー、砂糖は入れますか。', 'Koohii, satou wa iremasu ka.', 'Du sucre dans votre café ?'],
    ['M', 'いいえ、ブラックで。でも、ミルクは少しお願いします。', 'Iie, burakku de. Demo, miruku wa sukoshi onegai shimasu.', 'Non, noir. Mais un peu de lait, s\'il vous plaît.'],
  ], 'Comment l\'homme prend-il son café ?',
  ['Sans sucre, avec un peu de lait', 'Avec du sucre, sans lait', 'Noir, sans rien', 'Avec du sucre et du lait'],
  'ブラック (noir) est corrigé aussitôt : でも、ミルクは少し. Sans sucre, un peu de lait.'),

  L('p27', 'point', 'Résultats d\'un examen', [
    ['M', 'テストの結果はどうだった？', 'Tesuto no kekka wa dou datta?', 'Alors, tes résultats au test ?'],
    ['F', '漢字は良かったけど、聞き取りが全然だめだった。', 'Kanji wa yokatta kedo, kikitori ga zenzen dame datta.', 'Les kanji, c\'était bien, mais l\'écoute, c\'était nul.'],
    ['M', '毎日ニュースを聞くといいよ。', 'Mainichi nyuusu o kiku to ii yo.', 'Tu devrais écouter les infos tous les jours.'],
  ], 'Quelle partie du test s\'est mal passée ?',
  ['La compréhension orale', 'Les kanji', 'La grammaire', 'La rédaction'],
  '聞き取り (kikitori) = compréhension orale ; 全然だめ = complètement raté. 漢字は良かった.'),

  L('p28', 'point', 'Préparer une réunion', [
    ['F', '会議には何人来ますか。', 'Kaigi ni wa nannin kimasu ka.', 'Combien de personnes viennent à la réunion ?'],
    ['M', '営業部から五人、技術部から三人、それから私たち二人です。', 'Eigyoubu kara gonin, gijutsubu kara sannin, sorekara watashitachi futari desu.', 'Cinq du service commercial, trois du service technique, et nous deux.'],
  ], 'Combien de personnes participent en tout ?',
  ['10 personnes', '8 personnes', '5 personnes', '12 personnes'],
  '五人 + 三人 + 二人 = 10. 人 se compte : 二人 (futari), 三人 (sannin), 五人 (gonin).'),

  L('p29', 'point', 'Une nouvelle inattendue', [
    ['M', '来月、京都を離れるんだ。', 'Raigetsu, Kyouto o hanareru n da.', 'Le mois prochain, je quitte Kyoto.'],
    ['F', 'え、どうして？', 'E, doushite?', 'Quoi ? Pourquoi ?'],
    ['M', '会社の転勤で、福岡に行くことになったんだ。', 'Kaisha no tenkin de, Fukuoka ni iku koto ni natta n da.', 'Une mutation de l\'entreprise : je dois aller à Fukuoka.'],
  ], 'Pourquoi l\'homme quitte-t-il Kyoto ?',
  ['Mutation professionnelle à Fukuoka', 'Il change d\'université', 'Il déménage pour se marier', 'Il part en voyage'],
  '転勤 (tenkin) = mutation. 〜ことになった = « il a été décidé que… » (décision extérieure).'),

  L('p30', 'point', 'Au restaurant, une allergie', [
    ['M', '卵は大丈夫ですか。', 'Tamago wa daijoubu desu ka.', 'Les œufs, ça va ?'],
    ['F', '卵は食べられますが、そばアレルギーがあります。', 'Tamago wa taberaremasu ga, soba arerugii ga arimasu.', 'Je peux manger des œufs, mais je suis allergique au soba.'],
  ], 'Que ne peut pas manger la femme ?',
  ['Le soba', 'Les œufs', 'Le poisson', 'Le riz'],
  '食べられます (taberaremasu) = « je peux manger ». Elle a une allergie au そば (soba, nouilles de sarrasin).'),

  // ── RÉPONSE (meilleure réplique) ───────────────────────
  L('r07', 'réponse', 'Un collègue part avant toi', [
    ['M', 'お先に失礼します。', 'Osaki ni shitsurei shimasu.', 'Je m\'en vais avant vous (formule de politesse au bureau).'],
  ], 'Quelle est la meilleure réponse ?',
  ['お疲れ様でした。 (Otsukaresama deshita.)', 'いらっしゃいませ。 (Irasshaimase.)', 'いただきます。 (Itadakimasu.)', 'はじめまして。 (Hajimemashite.)'],
  'お疲れ様でした est la réponse standard quand un collègue quitte le bureau. いらっしゃいませ accueille un client, いただきます se dit avant de manger.'),

  L('r08', 'réponse', 'Un repas chez des amis', [
    ['M', 'どうぞ、召し上がってください。', 'Douzo, meshiagatte kudasai.', 'Je vous en prie, servez-vous.'],
  ], 'Quelle est la meilleure réponse ?',
  ['いただきます。 (Itadakimasu.)', 'ごちそうさまでした。 (Gochisousama deshita.)', 'いってきます。 (Ittekimasu.)', 'おやすみなさい。 (Oyasumi nasai.)'],
  'Avant de manger : いただきます. ごちそうさまでした se dit à la fin du repas.'),

  L('r09', 'réponse', 'Chez un ami, à l\'entrée', [
    ['F', 'どうぞ、上がってください。', 'Douzo, agatte kudasai.', 'Entrez, je vous en prie.'],
  ], 'Quelle est la meilleure réponse ?',
  ['お邪魔します。 (Ojama shimasu.)', 'ただいま。 (Tadaima.)', 'さようなら。 (Sayounara.)', 'いってきます。 (Ittekimasu.)'],
  'お邪魔します = « excusez-moi de vous déranger » : on le dit en entrant chez quelqu\'un. ただいま se dit en rentrant chez soi.'),

  L('r10', 'réponse', 'Tu croises une connaissance', [
    ['F', 'あ、田中さん！お久しぶりです。', 'A, Tanaka-san! Ohisashiburi desu.', 'Ah, M. Tanaka ! Ça fait longtemps.'],
  ], 'Quelle est la meilleure réponse ?',
  ['お久しぶりです。お元気でしたか。 (Ohisashiburi desu. Ogenki deshita ka.)', 'はじめまして。 (Hajimemashite.)', 'いってらっしゃい。 (Itterasshai.)', 'ごちそうさまでした。 (Gochisousama deshita.)'],
  'お久しぶりです = « ça fait longtemps ». On rend la formule et on demande des nouvelles. はじめまして est pour une première rencontre.'),

  L('r11', 'réponse', 'Tu arrives en retard', [
    ['F', '遅れて、すみません。', 'Okurete, sumimasen.', 'Désolée d\'être en retard.'],
  ], 'Quelle est la meilleure réponse ?',
  ['いいえ、大丈夫ですよ。 (Iie, daijoubu desu yo.)', 'どういたしまして。 (Dou itashimashite.)', 'お願いします。 (Onegai shimasu.)', 'はい、遅いですね。 (Hai, osoi desu ne.)'],
  'Face à des excuses : いいえ、大丈夫です (« pas de souci »). どういたしまして répond à un merci.'),

  L('r12', 'réponse', 'Un collègue propose son aide', [
    ['M', '荷物、手伝いましょうか。', 'Nimotsu, tetsudaimashou ka.', 'Je vous aide avec vos bagages ?'],
  ], 'Quelle est la meilleure réponse ?',
  ['ありがとうございます。お願いします。 (Arigatou gozaimasu. Onegai shimasu.)', 'どういたしまして。 (Dou itashimashite.)', 'いいえ、手伝いません。 (Iie, tetsudaimasen.)', '手伝ってあげます。 (Tetsudatte agemasu.)'],
  '〜ましょうか = « je vous propose… ». On accepte avec お願いします. どういたしまして vient après un merci.'),

  L('r13', 'réponse', 'Dans une boutique', [
    ['M', 'いらっしゃいませ。何かお探しですか。', 'Irasshaimase. Nanika osagashi desu ka.', 'Bienvenue. Vous cherchez quelque chose ?'],
  ], 'Quelle est la meilleure réponse ?',
  ['いいえ、見ているだけです。 (Iie, miteiru dake desu.)', 'いらっしゃいませ。 (Irasshaimase.)', 'ありがとうございました。 (Arigatou gozaimashita.)', 'いただきます。 (Itadakimasu.)'],
  '見ているだけです = « je regarde seulement » : la réponse classique en boutique.'),

  L('r14', 'réponse', 'Quelqu\'un quitte la maison', [
    ['F', 'いってきます。', 'Ittekimasu.', 'J\'y vais (je pars et je reviens).'],
  ], 'Quelle est la meilleure réponse ?',
  ['いってらっしゃい。 (Itterasshai.)', 'おかえりなさい。 (Okaeri nasai.)', 'いただきます。 (Itadakimasu.)', 'おやすみなさい。 (Oyasumi nasai.)'],
  'いってきます → いってらっしゃい. おかえりなさい répond à ただいま (retour).'),

  L('r15', 'réponse', 'Un compliment sur ton japonais', [
    ['M', '日本語が上手ですね。', 'Nihongo ga jouzu desu ne.', 'Vous parlez bien japonais.'],
  ], 'Quelle est la meilleure réponse ?',
  ['いえいえ、まだまだです。 (Ie ie, mada mada desu.)', 'はい、上手です。 (Hai, jouzu desu.)', 'そうですね、上手です。 (Sou desu ne, jouzu desu.)', 'どうぞよろしく。 (Douzo yoroshiku.)'],
  'Au Japon, on modère un compliment : まだまだです (« je suis encore loin du compte »). Accepter franchement paraîtrait prétentieux.'),

  L('r16', 'réponse', 'Une invitation', [
    ['F', '今度の日曜日、一緒に買い物に行きませんか。', 'Kondo no nichiyoubi, issho ni kaimono ni ikimasen ka.', 'Dimanche prochain, voulez-vous aller faire du shopping avec moi ?'],
  ], 'Quelle est la meilleure réponse ?',
  ['いいですね。何時にしますか。 (Ii desu ne. Nanji ni shimasu ka.)', 'いいえ、行きませんでした。 (Iie, ikimasen deshita.)', 'はい、行きました。 (Hai, ikimashita.)', '買い物はおいしいです。 (Kaimono wa oishii desu.)'],
  '〜ませんか est une invitation. On accepte (いいですね) et on propose l\'heure. Le passé (行きました) ne convient pas : il s\'agit d\'un projet.'),

  L('r17', 'réponse', 'Une demande de permission', [
    ['M', 'ちょっと窓を開けてもいいですか。', 'Chotto mado o akete mo ii desu ka.', 'Je peux ouvrir un peu la fenêtre ?'],
  ], 'Quelle est la meilleure réponse ?',
  ['ええ、どうぞ。 (Ee, douzo.)', 'いいえ、どういたしまして。 (Iie, dou itashimashite.)', 'はい、開けています。 (Hai, akete imasu.)', 'ええ、開けませんでした。 (Ee, akemasen deshita.)'],
  '〜てもいいですか = demander la permission. On accepte avec ええ、どうぞ, ou on refuse poliment avec すみません、ちょっと…'),

  L('r18', 'réponse', 'Un ami est malade', [
    ['F', '昨日から熱があるんです。', 'Kinou kara netsu ga aru n desu.', 'J\'ai de la fièvre depuis hier.'],
  ], 'Quelle est la meilleure réponse ?',
  ['それはいけませんね。お大事に。 (Sore wa ikemasen ne. Odaiji ni.)', 'それはよかったですね。 (Sore wa yokatta desu ne.)', 'おめでとうございます。 (Omedetou gozaimasu.)', 'いってらっしゃい。 (Itterasshai.)'],
  'お大事に = « soignez-vous bien, rétablissez-vous ». それはいけませんね = « ce n\'est pas bon, ça ».'),

  L('r19', 'réponse', 'Tu n\'as pas bien entendu', [
    ['F', 'すみません、よく聞こえませんでした。', 'Sumimasen, yoku kikoemasen deshita.', 'Excusez-moi, je n\'ai pas bien entendu.'],
  ], 'Quelle est la meilleure réponse ?',
  ['あ、すみません。もう一度言いますね。 (A, sumimasen. Mou ichido iimasu ne.)', 'はい、聞こえました。 (Hai, kikoemashita.)', 'いいえ、よく聞こえます。 (Iie, yoku kikoemasu.)', 'どういたしまして。 (Dou itashimashite.)'],
  '聞こえませんでした = « je n\'ai pas entendu ». Réponse naturelle : s\'excuser et répéter (もう一度言います).'),

  L('r20', 'réponse', 'Une bonne nouvelle', [
    ['F', '来月、結婚するんです。', 'Raigetsu, kekkon suru n desu.', 'Le mois prochain, je me marie.'],
  ], 'Quelle est la meilleure réponse ?',
  ['おめでとうございます！ (Omedetou gozaimasu!)', 'お大事に。 (Odaiji ni.)', 'ご苦労様です。 (Gokurousama desu.)', '残念ですね。 (Zannen desu ne.)'],
  'おめでとうございます = « félicitations ». 残念ですね = « dommage » (mauvaise nouvelle). お大事に est pour un malade.'),

  L('r21', 'réponse', 'À la fin du repas', [
    ['M', 'すみません、お会計をお願いします。', 'Sumimasen, okaikei o onegai shimasu.', 'Excusez-moi, l\'addition, s\'il vous plaît.'],
  ], 'Quelle est la meilleure réponse du serveur ?',
  ['はい、少々お待ちください。 (Hai, shoushou omachi kudasai.)', 'いらっしゃいませ。 (Irasshaimase.)', 'いってきます。 (Ittekimasu.)', 'いただきます。 (Itadakimasu.)'],
  '少々お待ちください = « un instant, s\'il vous plaît » (poli). いらっしゃいませ accueille à l\'entrée.'),

  L('r22', 'réponse', 'Après avoir été invité', [
    ['F', 'ごちそうさまでした。とてもおいしかったです。', 'Gochisousama deshita. Totemo oishikatta desu.', 'Merci pour le repas. C\'était délicieux.'],
  ], 'Quelle est la meilleure réponse ?',
  ['いえいえ、また行きましょう。 (Ie ie, mata ikimashou.)', 'いただきます。 (Itadakimasu.)', 'ただいま。 (Tadaima.)', 'はじめまして。 (Hajimemashite.)'],
  'Quand on est remercié de l\'invitation, on répond いえいえ et on propose de recommencer (また行きましょう).'),
];
