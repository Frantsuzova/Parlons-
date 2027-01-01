"use strict";
// Original beginner-level examples in the present tense, in the same order as the lexical entries in each topic.
const EXAMPLE_ROWS={
questions:`Comment vas-tu ?|Как ты поживаешь?
Pourquoi est-ce que tu pars ?|Почему ты уходишь?
Où est-ce que tu habites ?|Где ты живёшь?
Quand est-ce que tu viens ?|Когда ты приходишь?
Combien de livres est-ce que tu as ?|Сколько у тебя книг?
Tu fais quoi ?|Что ты делаешь?
Qui parle français ?|Кто говорит по-французски?`,
context:`J’ai une idée.|У меня есть идея.
J’ai une opinion.|У меня есть мнение.
Je cherche une raison.|Я ищу причину.
Nous avons un problème.|У нас проблема.
J’ai une question.|У меня вопрос.
Je cherche une réponse.|Я ищу ответ.
Je donne un exemple.|Я привожу пример.
Je fais un choix.|Я делаю выбор.
Je prépare un projet.|Я готовлю проект.
Je prends une décision.|Я принимаю решение.
Le travail est important.|Работа важна.
Je prends le temps de réfléchir.|Я нахожу время подумать.
J’aime l’art.|Я люблю искусство.
Je regarde un film.|Я смотрю фильм.
Ce détail est important.|Эта деталь важна.
Ce film est intéressant.|Этот фильм интересный.
Ce texte est difficile.|Этот текст сложный.
C’est facile.|Это легко.
Ce mot est utile.|Это полезное слово.
Je comprends cette idée.|Я понимаю эту идею.
J’explique le problème.|Я объясняю проблему.
Je pense à ce projet.|Я думаю об этом проекте.
Je crois en vous.|Я верю в вас.
Je lis un livre.|Я читаю книгу.`,
museum:`Je visite un musée.|Я посещаю музей.
Je prépare une exposition.|Я готовлю выставку.
Je regarde une œuvre.|Я рассматриваю произведение.
Le musée présente une collection.|Музей представляет коллекцию.
Je visite une galerie.|Я посещаю галерею.
Nous imaginons une scénographie.|Мы придумываем сценографию.
C’est une commissaire d’exposition.|Она куратор выставки.
Le public regarde les œuvres.|Публика рассматривает произведения.
Je parle avec un visiteur.|Я разговариваю с посетителем.
Nous protégeons le patrimoine.|Мы защищаем культурное наследие.
Je consulte une archive.|Я изучаю архивный документ.
Nous créons un parcours.|Мы создаём маршрут.
Je cherche un espace.|Я ищу пространство.
Je présente un objet.|Я представляю предмет.
Je présente une œuvre.|Я представляю произведение.
J’expose des tableaux.|Я выставляю картины.
Je conserve des archives.|Я сохраняю архивы.
Je mets en valeur la collection.|Я подчёркиваю ценность коллекции.`,
cinema:`J’aime le cinéma.|Я люблю кино.
Je vais au théâtre.|Я иду в театр.
Je rencontre une actrice.|Я встречаюсь с актрисой.
Je parle avec un acteur.|Я разговариваю с актёром.
C’est une réalisatrice.|Она кинорежиссёр.
J’imagine une mise en scène.|Я представляю себе постановку.
J’écris un scénario.|Я пишу сценарий.
Elle incarne un personnage.|Она воплощает персонажа.
Je prépare une scène.|Я готовлю сцену.
J’écris un dialogue.|Я пишу диалог.
Je regarde une image.|Я смотрю на изображение.
J’entends une voix.|Я слышу голос.
J’écoute de la musique.|Я слушаю музыку.
Je propose une interprétation.|Я предлагаю интерпретацию.
Je joue un rôle.|Я играю роль.
Je tourne un film.|Я снимаю фильм.`,
research:`Je travaille dans la culture.|Я работаю в сфере культуры.
La mémoire est importante.|Память важна.
Je fais une recherche.|Я провожу исследование.
Je propose une hypothèse.|Я выдвигаю гипотезу.
J’utilise une méthode.|Я использую метод.
Je fais une analyse.|Я провожу анализ.
J’explique un concept.|Я объясняю концепт.
Je décris un contexte.|Я описываю контекст.
Cette image est un symbole.|Этот образ — символ.
Je découvre une tradition.|Я знакомлюсь с традицией.
Je lis un mythe.|Я читаю миф.
Je cherche une référence.|Я ищу источник.
Je donne un argument.|Я привожу аргумент.
Je propose un point de vue.|Я предлагаю точку зрения.
Je vois une différence.|Я вижу различие.
Je cherche une relation entre les images.|Я ищу связь между изображениями.
J’analyse cette œuvre.|Я анализирую это произведение.
J’interprète ce texte.|Я интерпретирую этот текст.
Je compare les deux images.|Я сравниваю два изображения.
J’étudie la culture.|Я изучаю культуру.`,
project:`Je travaille avec une équipe.|Я работаю с командой.
Je cherche un partenaire.|Я ищу партнёра.
Nous proposons une collaboration.|Мы предлагаем сотрудничество.
Je propose une rencontre.|Я предлагаю встречу.
J’ai une proposition.|У меня есть предложение.
Nous avons un objectif.|У нас есть цель.
Nous préparons un budget.|Мы готовим бюджет.
Je prépare une présentation.|Я готовлю презентацию.
Nous organisons une conférence.|Мы организуем конференцию.
Je prépare un séminaire.|Я готовлю семинар.
Je travaille dans une université.|Я работаю в университете.
Nous proposons un échange.|Мы предлагаем обмен.
Nous cherchons un accord.|Мы ищем соглашение.
Je discute du projet.|Я обсуждаю проект.
Je propose une idée.|Я предлагаю идею.
J’organise une rencontre.|Я организую встречу.
Je rencontre une actrice.|Я встречаюсь с актрисой.`,
love:`L’amour change tout.|Любовь меняет всё.
La passion est forte.|Страсть сильна.
Le désir est intense.|Желание сильно.
Je ressens un sentiment nouveau.|Я испытываю новое чувство.
Je ressens une émotion.|Я испытываю эмоцию.
Elle exprime la tendresse.|Она выражает нежность.
L’intimité est importante.|Близость важна.
La jalousie fait souffrir.|Ревность причиняет страдания.
La fidélité compte pour moi.|Верность важна для меня.
Elle vit une rupture.|Она переживает разрыв.
La séparation est difficile.|Расставание тяжёлое.
Elle vit un amour impossible.|Она переживает невозможную любовь.
C’est un amour non partagé.|Это безответная любовь.
Je raconte une histoire d’amour.|Я рассказываю историю любви.
J’aime la mer.|Я люблю море.
Je désire comprendre.|Я желаю понять.
Je souffre de son absence.|Я страдаю от её отсутствия.
Je ressens une émotion.|Я испытываю эмоцию.
J’ai peur de perdre ma liberté.|Я боюсь потерять свою свободу.
Je suis amoureuse.|Я влюблена.`,
memory:`Cette image évoque un souvenir.|Этот образ вызывает воспоминание.
Le passé revient.|Прошлое возвращается.
Je vis dans le présent.|Я живу в настоящем.
Je pense à l’enfance.|Я думаю о детстве.
Je ressens la nostalgie.|Я испытываю ностальгию.
L’absence est douloureuse.|Отсутствие причиняет боль.
La présence change tout.|Присутствие меняет всё.
L’oubli efface les traces.|Забвение стирает следы.
Il reste une trace.|Остаётся след.
Elle vit une perte.|Она переживает потерю.
J’ai un regret.|У меня есть сожаление.
J’attends un instant.|Я жду мгновение.
Je pense au temps qui passe.|Я думаю о ходе времени.
Je me souviens de cette voix.|Я помню этот голос.
Je me rappelle cette image.|Я вспоминаю этот образ.
J’oublie les détails.|Я забываю детали.
Je reviens ici.|Я возвращаюсь сюда.
Je disparais dans la foule.|Я исчезаю в толпе.`,
inner:`La solitude ne signifie pas la tristesse.|Одиночество не означает грусть.
Elle cherche la liberté.|Она ищет свободу.
L’indépendance est importante.|Независимость важна.
Je ressens la mélancolie.|Я испытываю меланхолию.
Elle exprime la tristesse.|Она выражает печаль.
Je ressens la joie.|Я испытываю радость.
La peur est humaine.|Страх человечен.
L’espoir reste.|Надежда остаётся.
Elle exprime la douleur.|Она выражает боль.
Le courage est nécessaire.|Смелость необходима.
La fragilité me touche.|Хрупкость меня трогает.
Elle garde la dignité.|Она сохраняет достоинство.
Je préfère la sincérité.|Я предпочитаю искренность.
J’ai une conviction.|У меня есть убеждение.
Je fais confiance à l’intuition.|Я доверяю интуиции.
Elle a une obsession.|У неё есть навязчивая идея.
Je vois la contradiction.|Я вижу противоречие.
Elle garde un secret.|Она хранит тайну.
Je cherche la vérité.|Я ищу правду.
Je déteste le mensonge.|Я ненавижу ложь.
Je suis seule.|Я одна.
J’ose poser une question.|Я осмеливаюсь задать вопрос.
Je doute de cette idée.|Я сомневаюсь в этой идее.
J’ai besoin de temps.|Мне нужно время.`,
poetry:`J’aime la poésie.|Я люблю поэзию.
Je lis un poème.|Я читаю стихотворение.
Je cherche un mot.|Я ищу слово.
La parole est libre.|Речь свободна.
Le silence dit beaucoup.|Молчание говорит о многом.
Il reste un non-dit.|Остаётся недосказанность.
Elle échange un regard.|Она обменивается взглядом.
Elle fait un geste.|Она делает жест.
Le corps exprime une émotion.|Тело выражает эмоцию.
J’écoute le souffle.|Я слышу дыхание.
Elle porte une blessure.|Она несёт в себе рану.
J’utilise une métaphore.|Я использую метафору.
Je regarde dans un miroir.|Я смотрю в зеркало.
Je crée un contraste.|Я создаю контраст.
Le personnage exprime une dualité.|Персонаж выражает двойственность.
La scène crée une tension dramatique.|Сцена создаёт драматическое напряжение.
L’imaginaire nourrit le projet.|Воображение питает проект.
Je lis une œuvre tragique.|Я читаю трагическое произведение.
J’incarne un personnage.|Я воплощаю персонажа.
J’évoque un souvenir.|Я вызываю воспоминание.
Je touche la pierre.|Я прикасаюсь к камню.
Je révèle un secret.|Я раскрываю тайну.
Je regarde une rose.|Я смотрю на розу.`,
smallwords:`Je parle avec elle.|Я разговариваю с ней.
Je travaille sans bruit.|Я работаю без шума.
Je prépare un cadeau pour elle.|Я готовлю подарок для неё.
Je parle de cinéma.|Я говорю о кино.
Je vais à Paris.|Я еду в Париж.
Je suis dans la maison.|Я нахожусь в доме.
Je suis entre deux montagnes.|Я нахожусь между двумя горами.
Le livre est sur la table.|Книга на столе.
Le chat est sous la table.|Кот под столом.
Je vais chez une amie.|Я иду к подруге.
J’aime le cinéma et le théâtre.|Я люблю кино и театр.
J’aime ce film, mais je préfère le théâtre.|Я люблю этот фильм, но предпочитаю театр.
Tu préfères le thé ou le café ?|Ты предпочитаешь чай или кофе?
Non, je ne comprends pas.|Нет, я не понимаю.
Oui, je suis d’accord.|Да, я согласна.
Je travaille encore.|Я всё ещё работаю.
Je comprends déjà.|Я уже понимаю.
Je pense toujours à ce projet.|Я всегда думаю об этом проекте.
Je ne regarde jamais ce film.|Я никогда не смотрю этот фильм.
Parfois, je marche seule.|Иногда я гуляю одна.
Je lis souvent.|Я часто читаю.
Je travaille beaucoup.|Я много работаю.
Je parle peu.|Я мало говорю.
Je veux plus de temps.|Я хочу больше времени.
Ce film est très intéressant.|Этот фильм очень интересный.
Je reste ici.|Я остаюсь здесь.
Je travaille ailleurs.|Я работаю в другом месте.
Nous travaillons ensemble.|Мы работаем вместе.
Je lis seulement un chapitre.|Я читаю только одну главу.
Nous avons le même objectif.|У нас одна и та же цель.`,
commonverbs:`Je suis ici.|Я здесь.
J’ai une question.|У меня вопрос.
Je fais une recherche.|Я провожу исследование.
Je vais au théâtre.|Я иду в театр.
Je parle français.|Я говорю по-французски.
J’écoute la musique.|Я слушаю музыку.
Je vois la mer.|Я вижу море.
Je regarde un film.|Я смотрю фильм.
Je connais ce musée.|Я знаю этот музей.
Je sais la réponse.|Я знаю ответ.
Je veux comprendre.|Я хочу понять.
Je peux parler.|Я могу говорить.
Je cherche une idée.|Я ищу идею.
Je cherche une idée et je trouve une réponse.|Я ищу идею и нахожу ответ.
Je perds du temps.|Я теряю время.
Je partage une idée.|Я делюсь идеей.
Je reste ici.|Я остаюсь здесь.
Je change de méthode.|Я меняю метод.
J’exprime mon opinion.|Я выражаю своё мнение.
Je sens le vent.|Я чувствую ветер.
Je viens ici.|Я прихожу сюда.
C’est possible.|Это возможно.
C’est impossible.|Это невозможно.
C’est un sentiment partagé.|Это взаимное чувство.
Je suis libre.|Я свободна.
Je suis seule.|Я одна.
Le souvenir reste vivant.|Воспоминание остаётся живым.
Le sentiment est fort.|Чувство сильное.
C’est un sentiment profond.|Это глубокое чувство.`,
landscape:`Je regarde la mer.|Я смотрю на море.
Je vois la montagne.|Я вижу гору.
On voit les montagnes.|Видны горы.
J’aime le paysage.|Мне нравится пейзаж.
Le ciel est gris.|Небо серое.
Je regarde l’horizon.|Я смотрю на горизонт.
Le soleil se lève.|Солнце восходит.
Elle marche sur la plage.|Она гуляет по пляжу.
Je marche sur le rivage.|Я гуляю по берегу.
Je longe la côte.|Я иду вдоль побережья.
Je vois une vague.|Я вижу волну.
Elle regarde le rocher.|Она смотрит на скалу.
Je touche la pierre.|Я прикасаюсь к камню.
Le sable est chaud.|Песок тёплый.
Je regarde l’eau.|Я смотрю на воду.
La rivière traverse la vallée.|Река пересекает долину.
Je marche dans la forêt.|Я гуляю в лесу.
Je vois la vallée.|Я вижу долину.
Je regarde le sommet.|Я смотрю на вершину.
Je vois une île.|Я вижу остров.`,
daylight:`Le jour se termine.|День заканчивается.
La journée est belle.|День прекрасен.
La nuit tombe.|Наступает ночь.
Je travaille le matin.|Я работаю утром.
Il est midi.|Сейчас полдень.
Je lis l’après-midi.|Я читаю после обеда.
Je marche le soir.|Я гуляю вечером.
Je vois l’aube.|Я вижу рассвет.
Je regarde le crépuscule.|Я смотрю на сумерки.
La lumière éclaire son visage.|Свет освещает её лицо.
Je reste à l’ombre.|Я остаюсь в тени.
Je regarde la lune.|Я смотрю на луну.
Je vois une étoile.|Я вижу звезду.
Le vent souffle sur la mer.|Ветер дует над морем.
J’écoute la pluie.|Я слушаю дождь.
La brume couvre la vallée.|Туман покрывает долину.
Je vois un nuage.|Я вижу облако.
Je sens le froid.|Я чувствую холод.
Je sens la chaleur.|Я чувствую тепло.
Aujourd’hui, je travaille.|Сегодня я работаю.
J’allume une bougie.|Я зажигаю свечу.`,
space:`Je cherche le lieu.|Я ищу место.
Je regarde l’espace.|Я рассматриваю пространство.
Je prends le chemin.|Я иду по тропе.
Je regarde la route.|Я смотрю на дорогу.
La ville est calme.|Город тихий.
Je visite le village.|Я посещаю деревню.
La maison est près de la mer.|Дом находится рядом с морем.
Elle reste près de la fenêtre.|Она остаётся у окна.
J’ouvre la porte.|Я открываю дверь.
Je suis sur la terrasse.|Я на террасе.
Je reste dans la chambre.|Я остаюсь в комнате.
Je marche dans le jardin.|Я гуляю в саду.
Je mesure la distance.|Я измеряю расстояние.
Je prépare le départ.|Я готовлю отъезд.
J’attends l’arrivée du train.|Я жду прибытия поезда.
Je prépare le voyage.|Я готовлю путешествие.
La maison est près de la mer.|Дом находится рядом с морем.
La ville est loin de la mer.|Город далеко от моря.
Elle est devant la maison.|Она перед домом.
Il est derrière la porte.|Он за дверью.
Je marche vers la montagne.|Я иду к горе.
Je reste dehors.|Я остаюсь снаружи.
La porte est à gauche.|Дверь слева.
La fenêtre est à droite.|Окно справа.`
};
const EXAMPLES=new Map();
for(const [topic,rows] of Object.entries(EXAMPLE_ROWS)){
 const words=ITEMS.filter(i=>i.topic===topic&&!i.grammar&&(!/[.…?!]$/.test(i.fr.trim())||/^[^ ]+\s*\?$/.test(i.fr.trim())));
 const lines=rows.split("\n");
 if(lines.length!==words.length)throw Error("Context count "+topic+": "+lines.length+"/"+words.length);
 words.forEach((i,n)=>{let [fr,ru]=lines[n].split("|");EXAMPLES.set(i.id,{fr,ru})});
}

// inf | translation | je phrase | Russian first person | approximate reading | present forms
const VERB_ROWS=`être|быть|je suis|я есть / нахожусь|жэ сюи|suis,es,est,sommes,êtes,sont
avoir|иметь|j’ai|у меня есть|жэ|ai,as,a,avons,avez,ont
faire|делать|je fais|я делаю|жэ фэ|fais,fais,fait,faisons,faites,font
aller|идти / ехать|je vais|я иду / еду|жэ вэ|vais,vas,va,allons,allez,vont
parler|говорить|je parle|я говорю|жэ парль|parle,parles,parle,parlons,parlez,parlent
écouter|слушать|j’écoute|я слушаю|жэкут|écoute,écoutes,écoute,écoutons,écoutez,écoutent
voir|видеть|je vois|я вижу|жэ вуа|vois,vois,voit,voyons,voyez,voient
regarder|смотреть|je regarde|я смотрю|жэ рэгард|regarde,regardes,regarde,regardons,regardez,regardent
connaître|знать|je connais|я знаю (знакома)|жэ конэ|connais,connais,connaît,connaissons,connaissez,connaissent
savoir|знать / уметь|je sais|я знаю / умею|жэ сэ|sais,sais,sait,savons,savez,savent
vouloir|хотеть|je veux|я хочу|жэ вё|veux,veux,veut,voulons,voulez,veulent
pouvoir|мочь|je peux|я могу|жэ пё|peux,peux,peut,pouvons,pouvez,peuvent
chercher|искать|je cherche|я ищу|жэ шэрш|cherche,cherches,cherche,cherchons,cherchez,cherchent
trouver|найти / находить (результат поиска)|je trouve|я нахожу|жэ трув|trouve,trouves,trouve,trouvons,trouvez,trouvent
perdre|терять|je perds|я теряю|жэ пэр|perds,perds,perd,perdons,perdez,perdent
partager|делиться|je partage|я делюсь|жэ партаж|partage,partages,partage,partageons,partagez,partagent
rester|оставаться|je reste|я остаюсь|жэ рэст|reste,restes,reste,restons,restez,restent
changer|менять|je change|я меняю|жэ шаⁿж|change,changes,change,changeons,changez,changent
exprimer|выражать|j’exprime|я выражаю|жэксприм|exprime,exprimes,exprime,exprimons,exprimez,expriment
sentir|чувствовать|je sens|я чувствую|жэ саⁿ|sens,sens,sent,sentons,sentez,sentent
venir|приходить|je viens|я прихожу|жэ вьэⁿ|viens,viens,vient,venons,venez,viennent
comprendre|понимать|je comprends|я понимаю|жэ коⁿпраⁿ|comprends,comprends,comprend,comprenons,comprenez,comprennent
expliquer|объяснять|j’explique|я объясняю|жэксплик|explique,expliques,explique,expliquons,expliquez,expliquent
penser|думать|je pense|я думаю|жэ паⁿс|pense,penses,pense,pensons,pensez,pensent
croire|верить / полагать|je crois|я верю / полагаю|жэ круа|crois,crois,croit,croyons,croyez,croient
présenter|представлять|je présente|я представляю|жэ прэзаⁿт|présente,présentes,présente,présentons,présentez,présentent
exposer|выставлять|j’expose|я выставляю|жэкспоз|expose,exposes,expose,exposons,exposez,exposent
conserver|сохранять|je conserve|я сохраняю|жэ коⁿсэрв|conserve,conserves,conserve,conservons,conservez,conservent
mettre en valeur|подчёркивать ценность|je mets en valeur|я подчёркиваю ценность|жэ мэ аⁿ валёр|mets,mets,met,mettons,mettez,mettent
jouer un rôle|играть роль|je joue un rôle|я играю роль|жэ жу эⁿ роль|joue,joues,joue,jouons,jouez,jouent
tourner un film|снимать фильм|je tourne un film|я снимаю фильм|жэ турн эⁿ фильм|tourne,tournes,tourne,tournons,tournez,tournent
analyser|анализировать|j’analyse|я анализирую|жанализ|analyse,analyses,analyse,analysons,analysez,analysent
interpréter|интерпретировать|j’interprète|я интерпретирую|жэⁿтэрпрэт|interprète,interprètes,interprète,interprétons,interprétez,interprètent
comparer|сравнивать|je compare|я сравниваю|жэ коⁿпар|compare,compares,compare,comparons,comparez,comparent
étudier|изучать|j’étudie|я изучаю|жэтюди|étudie,étudies,étudie,étudions,étudiez,étudient
discuter|обсуждать|je discute|я обсуждаю|жэ дискют|discute,discutes,discute,discutons,discutez,discutent
proposer|предлагать|je propose|я предлагаю|жэ пропоз|propose,proposes,propose,proposons,proposez,proposent
organiser|организовывать|j’organise|я организую|жорганиз|organise,organises,organise,organisons,organisez,organisent
rencontrer|встречать|je rencontre|я встречаю|жэ раⁿкоⁿтр|rencontre,rencontres,rencontre,rencontrons,rencontrez,rencontrent
aimer|любить|j’aime|я люблю|жэм|aime,aimes,aime,aimons,aimez,aiment
désirer|желать|je désire|я желаю|жэ дэзир|désire,désires,désire,désirons,désirez,désirent
souffrir|страдать|je souffre|я страдаю|жэ суфр|souffre,souffres,souffre,souffrons,souffrez,souffrent
ressentir|испытывать|je ressens|я испытываю|жэ рэсаⁿ|ressens,ressens,ressent,ressentons,ressentez,ressentent
avoir peur de perdre|бояться потерять|j’ai peur de perdre|я боюсь потерять|жэ пёр дэ пэрдр|ai,as,a,avons,avez,ont
être amoureux / amoureuse|быть влюблённой|je suis amoureuse|я влюблена|жэ сюи амурёз|suis,es,est,sommes,êtes,sont
se souvenir de|вспоминать|je me souviens de|я вспоминаю / помню|жэ мэ сувьэⁿ дэ|souviens,souviens,souvient,souvenons,souvenez,souviennent
se rappeler|вспоминать|je me rappelle|я вспоминаю|жэ мэ рапэль|rappelle,rappelles,rappelle,rappelons,rappelez,rappellent
oublier|забывать|j’oublie|я забываю|жубли|oublie,oublies,oublie,oublions,oubliez,oublient
revenir|возвращаться|je reviens|я возвращаюсь|жэ рэвьэⁿ|reviens,reviens,revient,revenons,revenez,reviennent
disparaître|исчезать|je disparais|я исчезаю|жэ диспарэ|disparais,disparais,disparaît,disparaissons,disparaissez,disparaissent
être seule|быть одной|je suis seule|я одна|жэ сюи сёль|suis,es,est,sommes,êtes,sont
oser|осмеливаться|j’ose|я осмеливаюсь|жоз|ose,oses,ose,osons,osez,osent
douter|сомневаться|je doute|я сомневаюсь|жэ дут|doute,doutes,doute,doutons,doutez,doutent
avoir besoin de|нуждаться в|j’ai besoin de|мне нужно|жэ бэзуэⁿ дэ|ai,as,a,avons,avez,ont
incarner|воплощать|j’incarne|я воплощаю|жэⁿкарн|incarne,incarnes,incarne,incarnons,incarnez,incarnent
évoquer|вызывать / напоминать|j’évoque|я вызываю / упоминаю|жэвок|évoque,évoques,évoque,évoquons,évoquez,évoquent
toucher|трогать|je touche|я трогаю|жэ туш|touche,touches,touche,touchons,touchez,touchent
révéler|раскрывать|je révèle|я раскрываю|жэ рэвэль|révèle,révèles,révèle,révélons,révélez,révèlent
travailler|работать|je travaille|я работаю|жэ травай|travaille,travailles,travaille,travaillons,travaillez,travaillent
préparer|готовить|je prépare|я готовлю|жэ прэпар|prépare,prépares,prépare,préparons,préparez,préparent
habiter|жить|j’habite|я живу|жабит|habite,habites,habite,habitons,habitez,habitent
détester|ненавидеть|je déteste|я ненавижу|жэ дэтэст|déteste,détestes,déteste,détestons,détestez,détestent
commencer|начинать|je commence|я начинаю|жэ комаⁿс|commence,commences,commence,commençons,commencez,commencent
rechercher|искать|je recherche|я ищу|жэ рэшэрш|recherche,recherches,recherche,recherchons,recherchez,recherchent
inviter|приглашать|j’invite|я приглашаю|жэⁿвит|invite,invites,invite,invitons,invitez,invitent
marcher|идти пешком|je marche|я иду пешком|жэ марш|marche,marches,marche,marchons,marchez,marchent
traverser|пересекать|je traverse|я пересекаю|жэ травэрс|traverse,traverses,traverse,traversons,traversez,traversent
devenir|становиться|je deviens|я становлюсь|жэ дэвьэⁿ|deviens,deviens,devient,devenons,devenez,deviennent
transformer|преобразовывать|je transforme|я преобразовываю|жэ траⁿсформ|transforme,transformes,transforme,transformons,transformez,transforment
signifier|означать|je signifie|я означаю|жэ синьифи|signifie,signifies,signifie,signifions,signifiez,signifient
préférer|предпочитать|je préfère|я предпочитаю|жэ прэфэр|préfère,préfères,préfère,préférons,préférez,préfèrent
dire|говорить|je dis|я говорю|жэ ди|dis,dis,dit,disons,dites,disent
remplacer|заменять|je remplace|я заменяю|жэ раⁿплас|remplace,remplaces,remplace,remplaçons,remplacez,remplacent
ressembler|быть похожим|je ressemble|я похожа|жэ рэсаⁿбль|ressemble,ressembles,ressemble,ressemblons,ressemblez,ressemblent
souhaiter|желать|je souhaite|я желаю|жэ суэт|souhaite,souhaites,souhaite,souhaitons,souhaitez,souhaitent
intéresser|интересовать|je m’intéresse|я интересуюсь|жэ мэⁿтэрэс|intéresse,intéresses,intéresse,intéressons,intéressez,intéressent
reposer|основываться|je repose|я опираюсь|жэ рэпоз|repose,reposes,repose,reposons,reposez,reposent
inspirer|вдохновлять|j’inspire|я вдохновляю|жэⁿспир|inspire,inspires,inspire,inspirons,inspirez,inspirent
apprécier|ценить|j’apprécie|я ценю|жапрэси|apprécie,apprécies,apprécie,apprécions,appréciez,apprécient
souffler|дуть|je souffle|я дую|жэ суфль|souffle,souffles,souffle,soufflons,soufflez,soufflent
éclairer|освещать|j’éclaire|я освещаю|жэклэр|éclaire,éclaires,éclaire,éclairons,éclairez,éclairent
tomber|падать|je tombe|я падаю|жэ тоⁿб|tombe,tombes,tombe,tombons,tombez,tombent
passer|проходить|je passe|я прохожу|жэ пас|passe,passes,passe,passons,passez,passent
sembler|казаться|je semble|я кажусь|жэ саⁿбль|semble,sembles,semble,semblons,semblez,semblent
supposer|предполагать|je suppose|я предполагаю|жэ сюпоз|suppose,supposes,suppose,supposons,supposez,supposent
dépendre|зависеть|je dépends|я завишу|жэ дэпаⁿ|dépends,dépends,dépend,dépendons,dépendez,dépendent
considérer|рассматривать|je considère|я рассматриваю|жэ коⁿсидэр|considère,considères,considère,considérons,considérez,considèrent
lire|читать|je lis|я читаю|жэ ли|lis,lis,lit,lisons,lisez,lisent
terminer|заканчивать|je termine|я заканчиваю|жэ тэрмин|termine,termines,termine,terminons,terminez,terminent
lever|поднимать|je lève|я поднимаю|жэ лэв|lève,lèves,lève,levons,levez,lèvent
prendre|брать|je prends|я беру|жэ праⁿ|prends,prends,prend,prenons,prenez,prennent
rendre|делать / превращать|je rends|я делаю / превращаю|жэ раⁿ|rends,rends,rend,rendons,rendez,rendent`;
const VERBS=new Map(VERB_ROWS.split("\n").map(row=>{let [inf,ru,je,jeru,pron,forms]=row.split("|");return [inf,{inf,ru,je,jeru,pron,forms:forms.split(",")}]}));
const foldFR=s=>s.toLocaleLowerCase().replace(/’/g,"'").normalize("NFC");
const cleanFR=s=>s.replace(/[.…?!,;:]+$/g,"").trim();
function spanOf(text,query){
 const a=foldFR(text),b=foldFR(cleanFR(query));if(!b)return null;
 let pos=a.indexOf(b);
 while(pos>=0){let left=pos===0||!/[\p{L}]/u.test(a[pos-1]),right=pos+b.length===a.length||!/[\p{L}]/u.test(a[pos+b.length]);if(left&&right)return {start:pos,end:pos+b.length,text:text.slice(pos,pos+b.length)};pos=a.indexOf(b,pos+1)}
 return null;
}
function exactContext(item){let x=EXAMPLES.get(item.id);if(!x)return null;let existing=ITEMS.find(i=>foldFR(i.fr)===foldFR(x.fr));return {...x,pron:existing?.pron||""}}
function sentenceFocus(item){
 const text=item.fr;
 let choices=[];
 for(const m of text.matchAll(/[\p{L}]+(?:-[\p{L}]+)*/gu)){
  let word=foldFR(m[0]);
  for(const v of VERBS.values()){
   if(v.inf.includes(" ")&&v.inf!=="se rappeler"&&v.inf!=="se souvenir de")continue;
   if(v.forms.some(f=>foldFR(f)===word))choices.push({start:m.index,end:m.index+m[0].length,text:m[0],verb:v,priority:["être","avoir"].includes(v.inf)?2:0})
  }
 }
 if(choices.length)return choices.sort((a,b)=>a.priority-b.priority||a.start-b.start)[0];
 // A multiword construction stays together when there is no conjugated verb to isolate.
 const clean=cleanFR(text);
 if(text.includes("…")||clean.split(/\s+/).length<=3)return {start:0,end:clean.length,text:clean};
 const candidates=ITEMS.filter(i=>EXAMPLES.has(i.id)).map(i=>({i,span:spanOf(text,i.fr)})).filter(x=>x.span).sort((a,b)=>b.span.text.length-a.span.text.length);
 if(candidates.length)return {...candidates[0].span,lex:candidates[0].i};
 const tokens=[...text.matchAll(/[\p{L}]+/gu)].filter(m=>m[0].length>3);
 const m=tokens.sort((a,b)=>b[0].length-a[0].length)[0];
 return m?{start:m.index,end:m.index+m[0].length,text:m[0]}:{start:0,end:clean.length,text:clean};
}
function lexicalFocus(item,example){
 const v=VERBS.get(item.fr);if(v)return {verb:v,text:v.je};
 const raw=cleanFR(item.fr);
 let span=spanOf(example.fr,raw)||spanOf(example.fr,raw.replace(/^(?:le |la |les |un |une |l[’'])/i,""))||spanOf(example.fr,raw.split(" / ")[0])||spanOf(example.fr,raw.split(" / ").slice(-1)[0]);
 if(!span&&item.fr==="le temps qui passe")span=spanOf(example.fr,"temps qui passe");
 return span||sentenceFocus(example);
}

// Silent mini-dialogues: question, Russian intent, model answer, practical French reading.
// The person speaking is a fictional interlocutor, not an actual public figure.
const SMALLTALK=[
{id:"meet",title:"Знакомство",desc:"Кто ты, чем занимаешься, что любишь",topic:"conversation",turns:[
["Bonjour ! Vous vous appelez comment ?","Здравствуйте! Как вас зовут?","Меня зовут Анна. Я работаю в университете.","Je m’appelle Anna. Je travaille à l’université.","жэ мапэль Анна. жэ травай а люниверситэ"],
["Qu’est-ce que vous faites à l’université ?","Чем вы занимаетесь в университете?","Я преподаю и занимаюсь исследованием.","J’enseigne et je fais une recherche.","жаⁿсэнь э жэ фэ юн рэшэрш"],
["Et qu’est-ce que vous aimez ?","А что вы любите?","Я люблю кино и театр.","J’aime le cinéma et le théâtre.","жэм лё синэма э лё тэатр"],
["Vous aimez parler d’art ?","Вы любите говорить об искусстве?","Да, я думаю, что искусство важно.","Oui, je pense que l’art est important.","уи жэ паⁿс кэ лар э тэⁿпортаⁿ"]]},
{id:"project",title:"О моём проекте",desc:"Идея, исследование, поиск",topic:"context",turns:[
["Sur quoi travaillez-vous ?","Над чем вы работаете?","Я работаю над художественным проектом.","Je travaille sur un projet artistique.","жэ травай сюр эⁿ прожэ артистик"],
["Vous cherchez quoi exactement ?","Что именно вы ищете?","Я ищу идею для фильма.","Je cherche une idée pour un film.","жэ шэрш юн идэ пур эⁿ фильм"],
["Et vous trouvez une idée ?","И вы находите идею?","Да, я нахожу вдохновение в воспоминаниях.","Oui, je trouve l’inspiration dans les souvenirs.","уи жэ трув лэⁿспирасьоⁿ даⁿ ле сувэнир"],
["Pourquoi est-ce que ce projet vous intéresse ?","Почему вас интересует этот проект?","Потому что я хочу говорить о памяти.","Parce que je veux parler de la mémoire.","парс кэ жэ вё парлэ дэ ла мэмуар"]]},
{id:"cinema",title:"После фильма",desc:"Впечатление, мнение, вопрос",topic:"opinion",turns:[
["Vous aimez ce film ?","Вам нравится этот фильм?","Да, мне кажется, что он очень красивый.","Oui, il me semble qu’il est très beau.","уи иль мэ саⁿбль киль э трэ бо"],
["Qu’est-ce qui vous touche ?","Что вас трогает?","Меня трогает история любви.","L’histoire d’amour me touche.","листуар дамур мэ туш"],
["Pourquoi ?","Почему?","Я думаю, что она говорит об одиночестве.","Je pense qu’elle parle de la solitude.","жэ паⁿс кэль парль дэ ла солитюд"],
["Et le personnage principal ?","А главный персонаж?","Я нахожу её очень сильной.","Je la trouve très forte.","жэ ла трув трэ форт"]]},
{id:"sea",title:"У моря",desc:"Пейзаж, чувства, предпочтения",topic:"landscape",turns:[
["Vous aimez cet endroit ?","Вам нравится это место?","Да, я люблю море и горы.","Oui, j’aime la mer et les montagnes.","уи жэм ла мэр э ле моⁿтань"],
["Pourquoi est-ce que vous aimez la mer ?","Почему вы любите море?","Потому что я чувствую себя свободной.","Parce que je me sens libre.","парс кэ жэ мэ саⁿ либр"],
["Vous préférez les montagnes ou la mer ?","Вы предпочитаете горы или море?","Я люблю горы, но предпочитаю море.","J’aime les montagnes, mais je préfère la mer.","жэм ле моⁿтань мэ жэ прэфэр ла мэр"],
["À quoi pensez-vous ici ?","О чём вы думаете здесь?","Я думаю о красоте и о времени.","Je pense à la beauté et au temps.","жэ паⁿс а ла ботэ э о таⁿ"]]},
{id:"memory",title:"О воспоминаниях",desc:"Память, чувства, прошлое как тема",topic:"memory",turns:[
["Qu’est-ce qui est important pour vous ?","Что для вас важно?","Для меня важна память.","Pour moi, la mémoire est importante.","пур муа ла мэмуар э тэⁿпортаⁿт"],
["Pourquoi la mémoire ?","Почему память?","Мне кажется, что воспоминания живут в нас.","Il me semble que les souvenirs vivent en nous.","иль мэ саⁿбль кэ ле сувэнир вив аⁿ ну"],
["Vous pensez souvent à votre enfance ?","Вы часто думаете о своём детстве?","Да, я часто думаю о своём детстве.","Oui, je pense souvent à mon enfance.","уи жэ паⁿс суваⁿ а моⁿ наⁿфаⁿс"],
["Et l’amour ?","А любовь?","Я думаю, что любовь меняет нашу жизнь.","Je pense que l’amour change notre vie.","жэ паⁿс кэ ламур шаⁿж нотр ви"]]},
{id:"coffee",title:"В кафе",desc:"Повседневный разговор",topic:"conversation",turns:[
["Bonjour ! Qu’est-ce que vous prenez ?","Здравствуйте! Что будете брать?","Я беру кофе, пожалуйста.","Je prends un café, s’il vous plaît.","жэ праⁿ эⁿ кафэ силь ву плэ"],
["Vous aimez le café ?","Вы любите кофе?","Да, я очень люблю кофе.","Oui, j’aime beaucoup le café.","уи жэм боку лё кафэ"],
["Vous habitez ici ?","Вы здесь живёте?","Нет, я живу в России.","Non, j’habite en Russie.","ноⁿ жабит аⁿ рюси"],
["Vous parlez français ?","Вы говорите по-французски?","Я немного говорю по-французски.","Je parle un peu français.","жэ парль эⁿ пё фраⁿсэ"]]}
];
