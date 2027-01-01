const TOPICS=[
{id:"opinion",name:"Выражаем мнение",fr:"À mon avis…",icon:"💬",color:"#236b79",desc:"Думаю, кажется, на мой взгляд"},
{id:"cause",name:"Объясняем причины",fr:"La raison, c’est que…",icon:"💡",color:"#a65d37",desc:"Почему, причина, аргумент"},
{id:"links",name:"Связываем мысли",fr:"D’un côté…",icon:"🔗",color:"#7573aa",desc:"Однако, например, поэтому"},
{id:"agree",name:"Соглашаемся и сомневаемся",fr:"Ça dépend…",icon:"🤝",color:"#39795b",desc:"Согласие, сомнение, уверенность"},
{id:"questions",name:"Задаём вопросы",fr:"Est-ce que… ?",icon:"❔",color:"#bd7342",desc:"Вопросительные конструкции"},
{id:"context",name:"Слова для разговора",fr:"Les idées et la vie",icon:"📚",color:"#507e99",desc:"Мнение, работа, время, искусство"}
];
const D={
opinion:[
["Je pense que…","жэ паⁿс кэ","Я думаю, что…"],
["Je crois que…","жэ круа кэ","Я полагаю, что…"],
["Il me semble que…","иль мэ саⁿбль кэ","Мне кажется, что…"],
["À mon avis…","а моⁿ нави","По моему мнению…"],
["Selon moi…","сэлоⁿ муа","На мой взгляд…"],
["Personnellement…","персонэльмаⁿ","Лично я…"],
["Je trouve que…","жэ трув кэ","Я считаю, что…"],
["Je dirais que…","жэ дирэ кэ","Я бы сказала, что…"],
["Pour moi…","пур муа","Для меня…"],
["Je suis sûre que…","жэ сюи сюр кэ","Я уверена, что…"],
["Je pense que c’est une bonne idée.","жэ паⁿс кэ сэт юн бон иде","Я думаю, что это хорошая идея."],
["À mon avis, ce film est intéressant.","а моⁿ нави, сэ фильм э эⁿтэрэсаⁿ","По моему мнению, этот фильм интересный."],
["Je trouve que c’est important.","жэ трув кэ сэт эⁿпортаⁿ","Я считаю, что это важно."]
],
cause:[
["Si on regarde les causes…","си оⁿ рэгард ле коз","Если посмотреть на причины…"],
["Si on considère que…","си оⁿ коⁿсидэр кэ","Если учитывать, что…"],
["Le problème, c’est que…","лэ проблем, сэ кэ","Проблема в том, что…"],
["La raison, c’est que…","ля рэзоⁿ, сэ кэ","Причина в том, что…"],
["Ce qui est important, c’est que…","сэ ки э эⁿпортаⁿ, сэ кэ","Важно то, что…"],
["Tout dépend de…","ту дэпаⁿ дэ","Всё зависит от…"],
["En fait…","аⁿ фэт","На самом деле…"],
["En général…","аⁿ женераль","В целом…"],
["Parce que…","парс кэ","Потому что…"],
["Grâce à…","грас а","Благодаря…"],
["À cause de…","а коз дэ","Из-за…"],
["Tout dépend du temps.","ту дэпаⁿ дю таⁿ","Всё зависит от времени."],
["Le problème, c’est que je travaille.","лэ проблем, сэ кэ жэ травай","Проблема в том, что я работаю."]
],
links:[
["D’un côté…","дэⁿ котэ","С одной стороны…"],
["De l’autre côté…","дэ лотр котэ","С другой стороны…"],
["Par contre…","пар коⁿтр","Однако / зато…"],
["Pourtant…","пуртаⁿ","Тем не менее…"],
["Par exemple…","пар эгзаⁿпль","Например…"],
["En plus…","аⁿ плюс","Кроме того…"],
["C’est pourquoi…","сэ пуркуа","Вот почему…"],
["Donc…","доⁿк","Итак / поэтому…"],
["Autrement dit…","отрэмаⁿ ди","Другими словами…"],
["En tout cas…","аⁿ ту ка","В любом случае…"],
["D’abord…","дабор","Сначала…"],
["Ensuite…","аⁿсюит","Затем…"],
["Finalement…","финальмаⁿ","В конце концов…"],
["En plus, c’est facile.","аⁿ плюс, сэ фасиль","Кроме того, это легко."]
],
agree:[
["Je suis d’accord.","жэ сюи дакор","Я согласна."],
["Pas forcément.","па форсэмаⁿ","Не обязательно."],
["Peut-être.","пё-тэтр","Возможно."],
["Ça dépend.","са дэпаⁿ","Смотря по обстоятельствам."],
["Je ne pense pas.","жэ нэ паⁿс па","Не думаю."],
["C’est possible.","сэ посибль","Это возможно."],
["Pas vraiment.","па врэмаⁿ","Не совсем."],
["Bien sûr.","бьяⁿ сюр","Конечно."],
["Exactement.","эгзактэмаⁿ","Именно."],
["Je ne sais pas.","жэ нэ сэ па","Я не знаю."],
["Je ne suis pas d’accord.","жэ нэ сюи па дакор","Я не согласна."],
["Je ne suis pas sûre.","жэ нэ сюи па сюр","Я не уверена."]
],
questions:[
["Est-ce que… ?","эс кэ","Маркер общего вопроса"],
["Comment ?","комаⁿ","Как?"],
["Pourquoi ?","пуркуа","Почему?"],
["Où ?","у","Где / куда?"],
["Quand ?","каⁿ","Когда?"],
["Combien ?","коⁿбьяⁿ","Сколько?"],
["Quoi ?","куа","Что?"],
["Qui ?","ки","Кто?"],
["Est-ce que tu travailles ?","эс кэ тю травай","Ты работаешь?"],
["Comment est-ce que tu vas chez ta tante ?","комаⁿ тэс кэ тю ва ше та таⁿт","Как ты ездишь к своей тёте?"],
["Pourquoi est-ce que tu détestes l’art moderne ?","пуркуа эс кэ тю детэст лар модерн","Почему ты ненавидишь современное искусство?"],
["Où est-ce qu’elle habite ?","у эс кэль абит","Где она живёт?"],
["Comment est-ce qu’elle va au travail ?","комаⁿ тэс кэль ва о травай","Как она ездит на работу?"],
["Qu’est-ce que tu fais ?","кэс кэ тю фэ","Что ты делаешь?"],
["Quand est-ce que vous travaillez ?","каⁿ тэс кэ ву травайе","Когда вы работаете?"]
],
context:[
["une idée","юн иде","идея"],["une opinion","юн опиньоⁿ","мнение"],["une raison","юн рэзоⁿ","причина"],["un problème","эⁿ проблем","проблема"],["une question","юн кэстьоⁿ","вопрос"],["une réponse","юн рэпоⁿс","ответ"],["un exemple","эⁿ н-эгзаⁿпль","пример"],["un choix","эⁿ шуа","выбор"],["un projet","эⁿ прожэ","проект"],["une décision","юн дэсизьоⁿ","решение"],["le travail","лэ травай","работа"],["le temps","лэ таⁿ","время"],["l’art","лар","искусство"],["un film","эⁿ фильм","фильм"],["important","эⁿпортаⁿ","важный"],["intéressant","эⁿтэрэсаⁿ","интересный"],["difficile","дифисиль","сложный"],["facile","фасиль","лёгкий"],["utile","ютиль","полезный"],["comprendre","коⁿпраⁿдр","понимать"],["expliquer","эксплике","объяснять"],["penser","паⁿсе","думать"],["croire","круар","полагать / верить"]
]};

TOPICS.push(
{id:"museum",name:"Музей и выставки",fr:"Le musée et l’exposition",icon:"🏛️",color:"#946645",desc:"Кураторство, экспозиция, зрители"},
{id:"cinema",name:"Кино и театр",fr:"Le cinéma et le théâtre",icon:"🎭",color:"#976080",desc:"Режиссура, актёры, художественный образ"},
{id:"research",name:"Исследование и идеи",fr:"La recherche et les idées",icon:"🔎",color:"#527696",desc:"Культура, память, метод, аргумент"},
{id:"project",name:"Проекты и переговоры",fr:"Les projets et les échanges",icon:"🤝",color:"#3b8275",desc:"Команда, партнёрство, обсуждение"},
{id:"sentences",name:"Фразы в контексте",fr:"Des phrases utiles",icon:"📝",color:"#386e8f",desc:"Живые примеры в настоящем времени"}
);
D.opinion.push(["Je suppose que…","жэ сюпоз кэ","Я предполагаю, что…"],["J’ai l’impression que…","жэ лэⁿпрэсьоⁿ кэ","У меня такое впечатление, что…"],["Pour être précise…","пур этр прэсиз","Если точнее…"]);
D.museum=[
["un musée","эⁿ мюзе","музей"],
["une exposition","юн экспозисьоⁿ","выставка"],
["une œuvre","юн ёвр","произведение"],
["une collection","юн коллексьоⁿ","коллекция"],
["une galerie","юн галэри","галерея"],
["une scénographie","юн сэнографи","сценография"],
["une commissaire d’exposition","юн комисэр дэкспозисьоⁿ","куратор выставки (женщина)"],
["le public","лэ пюблик","публика"],
["un visiteur","эⁿ визитёр","посетитель"],
["le patrimoine","лэ патримуан","культурное наследие"],
["une archive","юн аршив","архивный документ"],
["un parcours","эⁿ паркур","маршрут / путь"],
["un espace","эⁿ н-эспас","пространство"],
["un objet","эⁿ н-обжэ","предмет"],
["présenter","прэзаⁿте","представлять"],
["exposer","экспозе","выставлять"],
["conserver","коⁿсэрве","сохранять"],
["mettre en valeur","мэтр аⁿ валёр","подчёркивать ценность"],
["Je prépare une exposition.","жэ прэпар юн экспозисьоⁿ","Я готовлю выставку."],
["Le musée conserve des œuvres.","лэ мюзе коⁿсэрв дэ з-ёвр","Музей хранит произведения."]
];
D.cinema=[
["le cinéma","лэ синэма","кино"],
["le théâtre","лэ тэатр","театр"],
["une actrice","юн актрис","актриса"],
["un acteur","эⁿ н-актёр","актёр"],
["une réalisatrice","юн рэализатрис","режиссёр кино (женщина)"],
["une mise en scène","юн миз аⁿ сэн","режиссура / постановка"],
["un scénario","эⁿ сэнарьо","сценарий"],
["un personnage","эⁿ пэрсонаж","персонаж"],
["une scène","юн сэн","сцена"],
["un dialogue","эⁿ дьялог","диалог"],
["une image","юн имаж","образ / изображение"],
["une voix","юн вуа","голос"],
["une musique","юн мюзик","музыка"],
["une interprétation","юн эⁿтэрпрэтасьоⁿ","интерпретация"],
["jouer un rôle","жуэ эⁿ роль","играть роль"],
["tourner un film","турнэ эⁿ фильм","снимать фильм"],
["Je travaille sur un scénario.","жэ травай сюр эⁿ сэнарьо","Я работаю над сценарием."],
["Cette scène est importante.","сэт сэн эт эⁿпортаⁿт","Эта сцена важна."]
];
D.research=[
["la culture","ля кюльтюр","культура"],
["la mémoire","ля мэмуар","память"],
["la recherche","ля рэшэрш","исследование"],
["une hypothèse","юн ипотэз","гипотеза"],
["une méthode","юн мэтод","метод"],
["une analyse","юн анализ","анализ"],
["un concept","эⁿ коⁿсэпт","концепт"],
["un contexte","эⁿ коⁿтэкст","контекст"],
["un symbole","эⁿ сэⁿболь","символ"],
["une tradition","юн традисьоⁿ","традиция"],
["un mythe","эⁿ мит","миф"],
["une référence","юн рэфэраⁿс","ссылка / отсылка"],
["un argument","эⁿ н-аргюмаⁿ","аргумент"],
["un point de vue","эⁿ пуаⁿ дэ вю","точка зрения"],
["une différence","юн дифэраⁿс","различие"],
["une relation","юн рэласьоⁿ","связь / отношение"],
["analyser","анализе","анализировать"],
["interpréter","эⁿтэрпрэте","интерпретировать"],
["comparer","коⁿпаре","сравнивать"],
["étudier","этюдье","изучать"],
["Je cherche une autre interprétation.","жэ шэрш юн отр эⁿтэрпрэтасьоⁿ","Я ищу другую интерпретацию."],
["Le contexte change le sens.","лэ коⁿтэкст шаⁿж лэ саⁿс","Контекст меняет смысл."]
];
D.project=[
["une équipe","юн экип","команда"],
["un partenaire","эⁿ партэнэр","партнёр"],
["une collaboration","юн колаборасьоⁿ","сотрудничество"],
["une rencontre","юн раⁿкоⁿтр","встреча"],
["une proposition","юн пропозисьоⁿ","предложение"],
["un objectif","эⁿ н-обжэктив","цель"],
["un budget","эⁿ бюджэ","бюджет"],
["une présentation","юн прэзаⁿтасьоⁿ","презентация"],
["une conférence","юн коⁿфэраⁿс","конференция"],
["un séminaire","эⁿ сэминэр","семинар"],
["une université","юн юнивэрситэ","университет"],
["un échange","эⁿ н-эшаⁿж","обмен / обсуждение"],
["un accord","эⁿ н-акор","соглашение"],
["discuter","дискютэ","обсуждать"],
["proposer","пропозе","предлагать"],
["organiser","организе","организовывать"],
["rencontrer","раⁿкоⁿтрэ","встречаться"],
["Nous cherchons des partenaires.","ну шэршоⁿ дэ партэнэр","Мы ищем партнёров."],
["Je propose une rencontre.","жэ пропоз юн раⁿкоⁿтр","Я предлагаю встречу."],
["Nous organisons un séminaire.","ну зорганизоⁿ эⁿ сэминэр","Мы организуем семинар."]
];
D.sentences=[];
// Each grammar unit: a single pattern, two models and short exercises in present tense.
const GRAMMAR=[
{id:"q-yes",group:"question",title:"Вопрос «да / нет»",level:"Начало",rule:"Est-ce que превращает обычную фразу в вопрос. Порядок слов после конструкции не меняется.",formula:"Est-ce que + кто + глагол + … ?",models:[["Tu travailles.","Ты работаешь."],["Est-ce que tu travailles ?","Ты работаешь?"]],rows:[
["Est-ce que tu aimes le cinéma ?","эс кэ тю эм лэ синэма","Ты любишь кино?"],
["Est-ce que vous avez un projet ?","эс кэ ву завэ эⁿ прожэ","У вас есть проект?"],
["Est-ce que tu comprends le problème ?","эс кэ тю коⁿпраⁿ лэ проблем","Ты понимаешь проблему?"],
["Est-ce que nous avons le temps ?","эс кэ ну завоⁿ лэ таⁿ","У нас есть время?"],
["Est-ce que tu connais ce musée ?","эс кэ тю конэ сэ мюзе","Ты знаешь этот музей?"],
["Est-ce que vous travaillez ensemble ?","эс кэ ву травайе аⁿсаⁿбль","Вы работаете вместе?"]]},
{id:"q-wh",group:"question",title:"Где, как, почему, когда",level:"Следующий шаг",rule:"Ставь вопросительное слово перед est-ce que. Comment — как, pourquoi — почему, où — где/куда, quand — когда, combien — сколько.",formula:"Вопросительное слово + est-ce que + кто + глагол ?",models:[["Pourquoi est-ce que tu travailles ?","Почему ты работаешь?"],["Où est-ce que vous habitez ?","Где вы живёте?"]],rows:[
["Pourquoi est-ce que tu aimes ce film ?","пуркуа эс кэ тю эм сэ фильм","Почему тебе нравится этот фильм?"],
["Où est-ce que tu travailles ?","у эс кэ тю травай","Где ты работаешь?"],
["Comment est-ce que tu comprends ce texte ?","комаⁿ тэс кэ тю коⁿпраⁿ сэ тэкст","Как ты понимаешь этот текст?"],
["Quand est-ce que vous travaillez ?","каⁿ тэс кэ ву травайе","Когда вы работаете?"],
["Combien de livres est-ce que tu as ?","коⁿбьяⁿ дэ ливр эс кэ тю а","Сколько у тебя книг?"],
["Pourquoi est-ce que tu proposes cette idée ?","пуркуа эс кэ тю пропоз сэт иде","Почему ты предлагаешь эту идею?"]]},
{id:"q-elision",group:"question",title:"Que или qu’ + гласная",level:"Один нюанс",rule:"Перед гласной или немым h сокращаем que до qu’. Это правило действует не только в вопросах, но и в je pense qu’elle… .",formula:"est-ce que + tu  /  est-ce qu’ + elle",models:[["Est-ce qu’elle travaille ?","Она работает?"],["Où est-ce qu’il habite ?","Где он живёт?"]],rows:[
["Est-ce qu’elle aime le théâtre ?","эс кэль эм лэ тэатр","Она любит театр?"],
["Est-ce qu’il travaille ici ?","эс киль травай иси","Он работает здесь?"],
["Où est-ce qu’elle habite ?","у эс кэль абит","Где она живёт?"],
["Pourquoi est-ce qu’il parle de ce film ?","пуркуа эс киль парль дэ сэ фильм","Почему он говорит об этом фильме?"],
["Est-ce qu’on commence ?","эс коⁿ комаⁿс","Начинаем?"],
["Comment est-ce qu’elle explique ce concept ?","комаⁿ тэс кэль эксплик сэ коⁿсэпт","Как она объясняет этот концепт?"]]},
{id:"q-what",group:"question",title:"Что и кого: qu’est-ce que / qui",level:"Практика",rule:"Если спрашиваем «что?», используем qu’est-ce que. Если спрашиваем «кто/кого?» как объект действия, используем qui est-ce que. Если «кто?» сам действует, можно сказать Qui + глагол; например, Qui parle ?",formula:"Qu’est-ce que + кто + глагол ?  /  Qui + глагол ?",models:[["Qu’est-ce que tu fais ?","Что ты делаешь?"],["Qui est-ce que tu connais ?","Кого ты знаешь?"]],rows:[
["Qu’est-ce que tu recherches ?","кэс кэ тю рэшэрш","Что ты ищешь?"],
["Qu’est-ce que tu proposes ?","кэс кэ тю пропоз","Что ты предлагаешь?"],
["Qu’est-ce qu’elle prépare ?","кэс кэль прэпар","Что она готовит?"],
["Qui est-ce que vous invitez ?","ки эс кэ ву зэⁿвитэ","Кого вы приглашаете?"],
["Qui parle français ?","ки парль фраⁿсэ","Кто говорит по-французски?"],
["Qui organise le séminaire ?","ки организ лэ сэминэр","Кто организует семинар?"]]},
{id:"s-order",group:"sentence",title:"Основной порядок слов",level:"Начало",rule:"В обычной фразе сначала называем, кто действует, затем — что делает, и потом дополняем мысль. Подлежащее обычно нельзя опускать.",formula:"Кто + глагол + дополнение",models:[["Je prépare une exposition.","Я готовлю выставку."],["Nous organisons un séminaire.","Мы организуем семинар."]],rows:[
["Je prépare une présentation.","жэ прэпар юн прэзаⁿтасьоⁿ","Я готовлю презентацию."],
["Elle travaille dans un musée.","эль травай даⁿ зэⁿ мюзе","Она работает в музее."],
["Nous discutons du projet.","ну дискютоⁿ дю прожэ","Мы обсуждаем проект."],
["Tu regardes un film.","тю рэгард эⁿ фильм","Ты смотришь фильм."],
["Vous présentez une idée.","ву прэзаⁿтэ юн иде","Вы представляете идею."],
["Ils cherchent des partenaires.","иль шэрш дэ партэнэр","Они ищут партнёров."]]},
{id:"s-present",group:"sentence",title:"Глаголы в настоящем времени",level:"Понемногу",rule:"Форма глагола зависит от подлежащего. Для обычных глаголов на -er: je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils/elles parlent. Être, avoir, aller, faire — частые неправильные глаголы.",formula:"je suis / j’ai / je fais / je vais",models:[["J’ai une idée.","У меня есть идея."],["Nous sommes au musée.","Мы в музее."]],rows:[
["J’ai une question.","жэ юн кэстьоⁿ","У меня есть вопрос."],
["Nous sommes au musée.","ну сом о мюзе","Мы в музее."],
["Elle est réalisatrice.","эль э рэализатрис","Она режиссёр."],
["Je fais une recherche.","жэ фэ юн рэшэрш","Я провожу исследование."],
["Vous avez le temps.","ву завэ лэ таⁿ","У вас есть время."],
["Nous allons au théâtre.","ну залоⁿ о тэатр","Мы идём в театр."]]},
{id:"s-neg",group:"sentence",title:"Отрицание",level:"Один шаблон",rule:"Ne ставим перед глаголом, pas — после. Перед гласной ne превращается в n’. В разговоре ne часто опускают, но здесь тренируем полную форму.",formula:"Кто + ne / n’ + глагол + pas + …",models:[["Je travaille.","Я работаю."],["Je ne travaille pas.","Я не работаю."]],rows:[
["Je ne comprends pas ce texte.","жэ нэ коⁿпраⁿ па сэ тэкст","Я не понимаю этот текст."],
["Elle n’aime pas ce film.","эль нэм па сэ фильм","Ей не нравится этот фильм."],
["Nous ne sommes pas d’accord.","ну нэ сом па дакор","Мы не согласны."],
["Je ne sais pas.","жэ нэ сэ па","Я не знаю."],
["Tu ne connais pas ce musée.","тю нэ конэ па сэ мюзе","Ты не знаешь этот музей."],
["Vous ne parlez pas français.","ву нэ парле па фраⁿсэ","Вы не говорите по-французски."]]},
{id:"s-thought",group:"sentence",title:"Выражаем мысль целиком",level:"Разговор",rule:"После pense que, crois que или il me semble que идёт полноценная фраза с подлежащим и глаголом. Перед гласной que сокращаем в qu’.",formula:"Je pense que + кто + глагол + …",models:[["Je pense que le film est intéressant.","Я думаю, что фильм интересный."],["Il me semble qu’elle comprend.","Мне кажется, что она понимает."]],rows:[
["Je pense que cette idée est utile.","жэ паⁿс кэ сэт иде э ютиль","Я думаю, что эта идея полезна."],
["Je crois que le projet est important.","жэ круа кэ лэ прожэ эт эⁿпортаⁿ","Я полагаю, что проект важен."],
["Il me semble que tu as raison.","иль мэ саⁿбль кэ тю а рэзоⁿ","Мне кажется, что ты права."],
["Je trouve que ce film est intéressant.","жэ трув кэ сэ фильм э эⁿтэрэсаⁿ","Я считаю, что этот фильм интересен."],
["Je pense qu’elle a une idée.","жэ паⁿс кэль а юн иде","Я думаю, что у неё есть идея."],
["Je crois que nous avons le temps.","жэ круа кэ ну завоⁿ лэ таⁿ","Я полагаю, что у нас есть время."]]}
];
const ITEMS=TOPICS.flatMap(t=>D[t.id].map(([fr,pron,ru],n)=>({id:t.id+"-"+n,topic:t.id,fr,pron,ru}))).filter(i=>i.fr!=="Je dirais que…");
for(const g of GRAMMAR)g.rows.forEach(([fr,pron,ru],n)=>ITEMS.push({id:g.id+"-"+n,topic:g.group==="question"?"questions":"sentences",fr,pron,ru,grammar:g.id}));
const ARDANT_TOPICS=[
{id:"love",name:"Любовь и страсть",fr:"L’amour et la passion",icon:"❤️",color:"#ae5062",desc:"Чувства, желание, близость и разрыв"},
{id:"memory",name:"Память и время",fr:"La mémoire et le temps",icon:"🕰️",color:"#976645",desc:"Воспоминания, ностальгия, отсутствие"},
{id:"inner",name:"Внутренний мир",fr:"Le monde intérieur",icon:"🌙",color:"#746597",desc:"Свобода, одиночество, страх и надежда"},
{id:"poetry",name:"Поэзия и художественный образ",fr:"La poésie et l’imaginaire",icon:"🎭",color:"#8c5c6e",desc:"Слово, голос, молчание, персонаж"},
{id:"conversation",name:"Разговор о проекте",fr:"Parler d’un projet artistique",icon:"💬",color:"#247e7a",desc:"Фразы для беседы с актрисой"}
];
TOPICS.push(...ARDANT_TOPICS);
D.love=[
["l’amour","ламур","любовь"],["la passion","ля пасьоⁿ","страсть"],["le désir","лэ дэзир","желание"],["un sentiment","эⁿ саⁿтимаⁿ","чувство"],["une émotion","юн эмо­сьоⁿ","эмоция"],["la tendresse","ля таⁿдрэс","нежность"],["l’intimité","лэⁿтимитэ","близость / интимность"],["la jalousie","ля жалузи","ревность"],["la fidélité","ля фидэлитэ","верность"],["une rupture","юн рюптюр","разрыв отношений"],["la séparation","ля сэпарасьоⁿ","расставание"],["un amour impossible","эⁿ намур эⁿпосибль","невозможная любовь"],["un amour non partagé","эⁿ намур ноⁿ партажэ","безответная любовь"],["une histoire d’amour","юн истуар дамур","история любви"],["aimer","эмэ","любить"],["désirer","дэзирэ","желать"],["souffrir","суфрир","страдать"],["ressentir","рэсаⁿтир","чувствовать"],["avoir peur de perdre","авуар пёр дэ пэрдр","бояться потерять"],["être amoureux / amoureuse","этр амурё / амурёз","быть влюблённым / влюблённой"],
["L’amour change tout.","ламур шаⁿж ту","Любовь меняет всё."],
["Elle aime sans condition.","эль эм саⁿ коⁿдисьоⁿ","Она любит без условий."],
["Il y a une tension entre les personnages.","иль я юн таⁿсьоⁿ аⁿтр ле пэрсонаж","Между персонажами есть напряжение."],
["Je pense que l’amour est une force.","жэ паⁿс кэ ламур эт юн форс","Я думаю, что любовь — это сила."],
["Pourquoi est-ce que l’amour nous fait souffrir ?","пуркуа эс кэ ламур ну фэ суфрир","Почему любовь заставляет нас страдать?"],
["Elle ne comprend pas ses propres sentiments.","эль нэ коⁿпраⁿ па сэ пропр саⁿтимаⁿ","Она не понимает собственных чувств."]
];
D.memory=[
["un souvenir","эⁿ сувэнир","воспоминание"],["le passé","лэ пасэ","прошлое"],["le présent","лэ прэзаⁿ","настоящее"],["l’enfance","лаⁿфаⁿс","детство"],["la nostalgie","ля ностальжи","ностальгия"],["l’absence","лапсаⁿс","отсутствие"],["la présence","ля прэзаⁿс","присутствие"],["l’oubli","луб­ли","забвение"],["une trace","юн трас","след"],["une perte","юн пэрт","потеря"],["un regret","эⁿ рэгрэ","сожаление"],["un instant","эⁿ н-эⁿстаⁿ","мгновение"],["le temps qui passe","лэ таⁿ ки пас","ход времени"],["se souvenir de","сэ сувэнир дэ","помнить / вспоминать"],["se rappeler","сэ рапэлэ","вспоминать"],["oublier","ублиэ","забывать"],["revenir","рэвэнир","возвращаться"],["disparaître","диспарэтр","исчезать"],
["Je me souviens de cette voix.","жэ мэ сувьяⁿ дэ сэт вуа","Я помню этот голос."],
["Le souvenir reste vivant.","лэ сувэнир рэст виваⁿ","Воспоминание остаётся живым."],
["Le passé revient dans le présent.","лэ пасэ рэвьяⁿ даⁿ лэ прэзаⁿ","Прошлое возвращается в настоящее."],
["Cette image évoque un souvenir.","сэт имаж эвок эⁿ сувэнир","Этот образ вызывает воспоминание."],
["Le temps transforme les souvenirs.","лэ таⁿ траⁿсформ ле сувэнир","Время меняет воспоминания."],
["Qu’est-ce qui reste de cette histoire ?","кэс ки рэст дэ сэт истуар","Что остаётся от этой истории?"],
["Est-ce que la mémoire change notre regard ?","эс кэ ля мэмуар шаⁿж нотр рэгар","Меняет ли память наше восприятие?"]
];
D.inner=[
["la solitude","ля солитюд","одиночество"],["la liberté","ля либэртэ","свобода"],["l’indépendance","лэⁿдэпаⁿдаⁿс","независимость"],["la mélancolie","ля мэлаⁿколи","меланхолия"],["la tristesse","ля тристэс","печаль"],["la joie","ля жуа","радость"],["la peur","ля пёр","страх"],["l’espoir","лэспуар","надежда"],["la douleur","ля дулёр","боль"],["le courage","лэ кураж","смелость"],["la fragilité","ля фражилитэ","хрупкость"],["la dignité","ля диньитэ","достоинство"],["la sincérité","ля сэⁿсэритэ","искренность"],["une conviction","юн коⁿвиксьоⁿ","убеждение"],["l’intuition","лэⁿтюисьоⁿ","интуиция"],["une obsession","юн обсэсьоⁿ","навязчивая идея / одержимость"],["la contradiction","ля коⁿтрадиксьоⁿ","противоречие"],["un secret","эⁿ сэкрэ","тайна"],["la vérité","ля вэритэ","правда"],["le mensonge","лэ маⁿсоⁿж","ложь"],["être seule","этр сёль","быть одной"],["oser","озэ","осмеливаться"],["douter","дутэ","сомневаться"],["avoir besoin de","авуар бэзуэⁿ дэ","нуждаться в"],
["Elle cherche sa liberté.","эль шэрш са либэртэ","Она ищет свою свободу."],
["Je fais confiance à mon intuition.","жэ фэ коⁿфьяⁿс а моⁿ нэⁿтюисьоⁿ","Я доверяю своей интуиции."],
["La solitude ne signifie pas la tristesse.","ля солитюд нэ синьиф­и па ля тристэс","Одиночество не означает печаль."],
["Je préfère la sincérité.","жэ прэфэр ля сэⁿсэритэ","Я предпочитаю искренность."],
["Elle a peur de perdre sa liberté.","эль а пёр дэ пэрдр са либэртэ","Она боится потерять свою свободу."]
];
D.poetry=[
["la poésie","ля поэзи","поэзия"],["un poème","эⁿ поэм","стихотворение"],["un mot","эⁿ мо","слово"],["la parole","ля пароль","речь / слово"],["le silence","лэ силаⁿс","молчание"],["un non-dit","эⁿ ноⁿ ди","то, что остаётся невысказанным"],["un regard","эⁿ рэгар","взгляд"],["un geste","эⁿ жэст","жест"],["le corps","лэ кор","тело"],["le souffle","лэ суфль","дыхание"],["une blessure","юн блэсюр","рана"],["une métaphore","юн мэтафор","метафора"],["un miroir","эⁿ мируар","зеркало"],["un contraste","эⁿ коⁿтраст","контраст"],["une dualité","юн дюалитэ","двойственность"],["une tension dramatique","юн таⁿсьоⁿ драматик","драматическое напряжение"],["l’imaginaire","лимажинэр","воображаемое / мир воображения"],["une œuvre tragique","юн ёвр тражик","трагическое произведение"],["incarner","эⁿкарнэ","воплощать"],["évoquer","эвокэ","вызывать / напоминать"],["toucher","тушэ","трогать"],["révéler","рэвэлэ","раскрывать"],
["Le silence dit beaucoup.","лэ силаⁿс ди боку","Молчание говорит о многом."],
["La voix révèle une émotion.","ля вуа рэвэль юн эмосьоⁿ","Голос раскрывает эмоцию."],
["Le regard remplace les mots.","лэ рэгар раⁿплас ле мо","Взгляд заменяет слова."],
["Les deux personnages se ressemblent.","ле дё пэрсонаж сэ рэсаⁿбль","Два персонажа похожи друг на друга."],
["Une actrice incarne deux personnages.","юн актрис эⁿкарн дё пэрсонаж","Одна актриса воплощает двух персонажей."],
["Ce texte me touche profondément.","сэ тэкст мэ туш профоⁿдэмаⁿ","Этот текст глубоко меня трогает."],
["Le théâtre rend visible l’invisible.","лэ тэатр раⁿ визибль лэⁿвизибль","Театр делает невидимое видимым."]
];
D.conversation=[
["Je souhaite vous présenter un projet.","жэ суэт ву прэзаⁿте эⁿ прожэ","Я хочу представить вам проект."],
["Je travaille sur l’univers de Cocteau.","жэ травай сюр люнивэр дэ кокто","Я работаю над художественным миром Кокто."],
["Je m’intéresse à la psychologie des personnages.","жэ мэⁿтэрэс а ля псиколожи дэ пэрсонаж","Меня интересует психология персонажей."],
["Ce qui m’intéresse, c’est la mémoire.","сэ ки мэⁿтэрэс сэ ля мэмуар","Меня интересует память."],
["Je cherche une forme entre le théâtre et le cinéma.","жэ шэрш юн форм аⁿтр лэ тэатр э лэ синэма","Я ищу форму между театром и кино."],
["Le projet repose sur deux personnages.","лэ прожэ рэпоз сюр дё пэрсонаж","Проект строится на двух персонажах."],
["Je ne cherche pas une simple adaptation.","жэ нэ шэрш па юн сэⁿпль адаптасьоⁿ","Я не ищу простой адаптации."],
["Votre travail m’inspire.","вотр травай мэⁿспир","Ваша работа меня вдохновляет."],
["J’apprécie votre interprétation.","жапрэси вотр эⁿтэрпрэтасьоⁿ","Я ценю вашу интерпретацию."],
["Qu’est-ce qui vous touche dans ce texte ?","кэс ки ву туш даⁿ сэ тэкст","Что вас трогает в этом тексте?"],
["Comment est-ce que vous voyez ce personnage ?","комаⁿ тэс кэ ву вуайе сэ пэрсонаж","Как вы видите этого персонажа?"],
["Qu’est-ce que vous pensez de cette idée ?","кэс кэ ву паⁿсе дэ сэт иде","Что вы думаете об этой идее?"],
["Est-ce que ce projet vous intéresse ?","эс кэ сэ прожэ вуз эⁿтэрэс","Вас интересует этот проект?"],
["Je souhaite connaître votre avis.","жэ суэт конэтр вотр ави","Я хочу узнать ваше мнение."],
["Je ne parle pas encore bien français.","жэ нэ парль па аⁿкор бьяⁿ фраⁿсэ","Я пока не очень хорошо говорю по-французски."],
["Est-ce que vous pouvez parler plus lentement ?","эс кэ ву пувэ парле плю лаⁿтэмаⁿ","Вы можете говорить медленнее?"],
["Je comprends l’idée, mais pas tous les mots.","жэ коⁿпраⁿ лидэ мэ па ту ле мо","Я понимаю идею, но не все слова."],
["Merci de prendre le temps de m’écouter.","мэрси дэ праⁿдр лэ таⁿ дэ мэкутэ","Спасибо, что уделяете время, чтобы меня выслушать."]
];
for(const t of ARDANT_TOPICS)D[t.id].forEach(([fr,pron,ru],n)=>ITEMS.push({id:t.id+"-"+n,topic:t.id,fr,pron:pron.replace(/­/g,""),ru}));
const TALK=[
{q:["Pourquoi est-ce que ce projet vous intéresse ?","пуркуа эс кэ сэ прожэ вуз эⁿтэрэс","Почему вас интересует этот проект?"],a:["Je m’intéresse à la mémoire et aux émotions.","жэ мэⁿтэрэс а ля мэмуар э оз эмосьоⁿ","Меня интересуют память и эмоции."]},
{q:["Qu’est-ce que vous cherchez dans ce projet ?","кэс кэ ву шэрше даⁿ сэ прожэ","Что вы ищете в этом проекте?"],a:["Je cherche une forme entre le théâtre et le cinéma.","жэ шэрш юн форм аⁿтр лэ тэатр э лэ синэма","Я ищу форму между театром и кино."]},
{q:["Quel est le sujet de votre film ?","кэль э лэ сюжэ дэ вотр фильм","Какова тема вашего фильма?"],a:["Le film parle de l’amour, de la mémoire et de l’absence.","лэ фильм парль дэ ламур, дэ ля мэмуар э дэ лапсаⁿс","Фильм говорит о любви, памяти и отсутствии."]},
{q:["Comment est-ce que vous voyez les personnages ?","комаⁿ тэс кэ ву вуайе ле пэрсонаж","Как вы видите персонажей?"],a:["Je pense que les deux personnages se complètent.","жэ паⁿс кэ ле дё пэрсонаж сэ коⁿплэт","Я думаю, что персонажи дополняют друг друга."]},
{q:["Qu’est-ce qui vous touche dans une œuvre ?","кэс ки ву туш даⁿ зюн ёвр","Что вас трогает в произведении?"],a:["Ce qui me touche, c’est la sincérité des émotions.","сэ ки мэ туш сэ ля сэⁿсэритэ дэ зэмосьоⁿ","Меня трогает искренность эмоций."]},
{q:["Pourquoi est-ce que la voix est importante ?","пуркуа эс кэ ля вуа эт эⁿпортаⁿт","Почему голос важен?"],a:["À mon avis, la voix révèle le monde intérieur.","а моⁿ нави ля вуа рэвэль лэ моⁿд эⁿтэрьёр","На мой взгляд, голос раскрывает внутренний мир."]},
{q:["Quelle place est-ce que le silence occupe ?","кэль плас эс кэ лэ силаⁿс окюп","Какое место занимает молчание?"],a:["Le silence exprime parfois plus que les mots.","лэ силаⁿс эксприм парфуа плю кэ ле мо","Молчание иногда выражает больше, чем слова."]},
{q:["Qu’est-ce que vous souhaitez proposer ?","кэс кэ ву суэтэ пропозэ","Что вы хотите предложить?"],a:["Je souhaite vous présenter le projet et connaître votre avis.","жэ суэт ву прэзаⁿте лэ прожэ э конэтр вотр ави","Я хочу представить вам проект и узнать ваше мнение."]},
{q:["Qu’est-ce que l’amour signifie pour vous ?","кэс кэ ламур синь­ифи пур ву","Что для вас означает любовь?"],a:["Pour moi, l’amour est une force intime et libre.","пур муа ламур эт юн форс эⁿтим э либр","Для меня любовь — внутренняя и свободная сила."]},
{q:["Est-ce que la mémoire change notre identité ?","эс кэ ля мэмуар шаⁿж нотр идэⁿтитэ","Меняет ли память нашу идентичность?"],a:["Je pense que les souvenirs changent notre regard.","жэ паⁿс кэ ле сувэнир шаⁿж нотр рэгар","Я думаю, что воспоминания меняют наше восприятие."]}
];
const CORE_TOPICS=[
{id:"smallwords",name:"Маленькие слова",fr:"Les petits mots",icon:"✎",color:"#527696",desc:"Связки, предлоги и частые слова"},
{id:"commonverbs",name:"Глаголы и качества",fr:"Les mots du quotidien",icon:"Aa",color:"#39795b",desc:"Слова из фраз, чтобы строить свои"}
];
TOPICS.push(...CORE_TOPICS);
D.smallwords=[
["avec","авэк","с / вместе с"],["sans","саⁿ","без"],["pour","пур","для / ради"],["de","дэ","из / от / о"],["à","а","к / в / на"],["dans","даⁿ","внутри / в"],["entre","аⁿтр","между"],["sur","сюр","на / о"],["sous","су","под"],["chez","ше","у кого-либо / к кому-либо"],["et","э","и"],["mais","мэ","но"],["ou","у","или"],["non","ноⁿ","нет / не"],["oui","уи","да"],["encore","аⁿкор","ещё"],["déjà","дэжа","уже"],["toujours","тужур","всегда"],["jamais","жамэ","никогда"],["parfois","парфуа","иногда"],["souvent","суваⁿ","часто"],["beaucoup","боку","много"],["peu","пё","мало"],["plus","плю","больше (в зависимости от контекста)"],["très","трэ","очень"],["ici","иси","здесь"],["ailleurs","айёр","в другом месте"],["ensemble","аⁿсаⁿбль","вместе"],["seulement","сёльмаⁿ","только"],["même","мэм","даже / тот же"]
];
D.commonverbs=[
["être","этр","быть"],["avoir","авуар","иметь"],["faire","фэр","делать"],["aller","алэ","идти / ехать"],["parler","парлэ","говорить"],["écouter","экутэ","слушать"],["voir","вуар","видеть"],["regarder","рэгардэ","смотреть"],["connaître","конэтр","знать / быть знакомым"],["savoir","савуар","знать / уметь"],["vouloir","вулуар","хотеть"],["pouvoir","пувуар","мочь"],["chercher","шэршэ","искать"],["trouver","трувэ","найти / находить (результат поиска)"],["perdre","пэрдр","терять"],["partager","партажэ","разделять / делиться"],["rester","рэстэ","оставаться"],["changer","шаⁿжэ","менять"],["exprimer","экспримэ","выражать"],["sentir","саⁿтир","чувствовать"],["venir","вэнир","приходить"],["comprendre","коⁿпраⁿдр","понимать"],["possible","посибль","возможный"],["impossible","эⁿпосибль","невозможный"],["partagé","партажэ","разделённый / взаимный (о чувстве)"],["libre","либр","свободный"],["seul / seule","сёль / сёль","один / одна"],["vivant / vivante","виваⁿ / виваⁿт","живой / живая"],["fort / forte","фор / форт","сильный / сильная"],["profond / profonde","профоⁿ / профоⁿд","глубокий / глубокая"]
];
for(const t of CORE_TOPICS)D[t.id].forEach(([fr,pron,ru],n)=>{if(!ITEMS.some(i=>i.fr===fr))ITEMS.push({id:t.id+"-"+n,topic:t.id,fr,pron,ru})});

const LANDSCAPE_TOPICS=[
{id:"landscape",name:"Море и горы",fr:"La mer et les montagnes",icon:"🏔️",color:"#28559a",desc:"Природа, берег, горизонт и пейзаж"},
{id:"daylight",name:"День, ночь и свет",fr:"Le jour et la nuit",icon:"☀️",color:"#b62f41",desc:"Время суток, погода, свет и тень"},
{id:"space",name:"Место и пространство",fr:"L’espace et les lieux",icon:"🧭",color:"#345b91",desc:"Описываем место действия, движение и расстояние"}
];
TOPICS.push(...LANDSCAPE_TOPICS);
D.landscape=[
["la mer","ля мэр","море"],
["la montagne","ля моⁿтань","гора"],
["les montagnes","ле моⁿтань","горы"],
["le paysage","лэ пэизаж","пейзаж"],
["le ciel","лэ сьель","небо"],
["l’horizon","лоризоⁿ","горизонт"],
["le soleil","лэ солэй","солнце"],
["la plage","ля плаж","пляж"],
["le rivage","лэ риваж","берег"],
["la côte","ля кот","побережье"],
["une vague","юн ваг","волна"],
["le rocher","лэ рошэ","скала"],
["la pierre","ля пьэр","камень"],
["le sable","лэ сабль","песок"],
["l’eau","ло","вода"],
["la rivière","ля ривьэр","река"],
["la forêt","ля форэ","лес"],
["la vallée","ля валэ","долина"],
["le sommet","лэ сомэ","вершина"],
["une île","юн иль","остров"],
["Je regarde la mer.","жэ рэгард ля мэр","Я смотрю на море."],
["Elle marche sur la plage.","эль марш сюр ля плаж","Она идёт по пляжу."],
["On voit les montagnes.","оⁿ вуа ле моⁿтань","Мы видим горы."],
["La mer est calme.","ля мэр э кальм","Море спокойно."],
["La rivière traverse la vallée.","ля ривьэр травэрс ля валэ","Река пересекает долину."],
["Le paysage change avec la lumière.","лэ пэизаж шаⁿж авэк ля люмьэр","Пейзаж меняется вместе со светом."]
];
D.daylight=[
["le jour","лэ жур","день (светлое время / сутки)"],
["la journée","ля журнэ","день (как промежуток времени)"],
["la nuit","ля нюи","ночь"],
["le matin","лэ матэⁿ","утро"],
["midi","миди","полдень"],
["l’après-midi","ляпрэ-миди","послеобеденное время"],
["le soir","лэ суар","вечер"],
["l’aube","лоб","рассвет"],
["le crépuscule","лэ крэпюскюль","сумерки"],
["la lumière","ля люмьэр","свет"],
["l’ombre","лоⁿбр","тень"],
["la lune","ля люн","луна"],
["une étoile","юн этуаль","звезда"],
["le vent","лэ ваⁿ","ветер"],
["la pluie","ля плюи","дождь"],
["la brume","ля брюм","дымка / туман"],
["un nuage","эⁿ нюаж","облако"],
["le froid","лэ фруа","холод"],
["la chaleur","ля шалёр","тепло / жара"],
["aujourd’hui","ожурдюи","сегодня"],
["Le soleil se lève.","лэ солэй сэ лэв","Солнце восходит."],
["Le jour se termine.","лэ жур сэ тэрмин","День заканчивается."],
["Le vent souffle sur la mer.","лэ ваⁿ суфль сюр ля мэр","Ветер дует над морем."],
["La nuit tombe sur la ville.","ля нюи тоⁿб сюр ля виль","Ночь опускается на город."],
["La lumière éclaire son visage.","ля люмьэр эклэр соⁿ визаж","Свет освещает её лицо."],
["Le ciel est gris.","лэ сьель э гри","Небо серое."]
];
D.space=[
["le lieu","лэ льё","место"],
["l’espace","лэспас","пространство"],
["le chemin","лэ шэмэⁿ","путь / тропа"],
["la route","ля рут","дорога"],
["la ville","ля виль","город"],
["le village","лэ вилаж","деревня / посёлок"],
["la maison","ля мэзоⁿ","дом"],
["la fenêtre","ля фэнэтр","окно"],
["la porte","ля порт","дверь"],
["la terrasse","ля тэрас","терраса"],
["la chambre","ля шаⁿбр","комната / спальня"],
["le jardin","лэ жардэⁿ","сад"],
["la distance","ля дистаⁿс","расстояние"],
["le départ","лэ дэпар","отъезд / отправление"],
["l’arrivée","ларивэ","прибытие"],
["le voyage","лэ вуаяж","путешествие"],
["près de","прэ дэ","рядом с"],
["loin de","луэⁿ дэ","далеко от"],
["devant","дэваⁿ","перед"],
["derrière","дэрьэр","позади / за"],
["vers","вэр","по направлению к"],
["dehors","дэор","снаружи / на улице"],
["à gauche","а гош","слева"],
["à droite","а друат","справа"],
["La maison est près de la mer.","ля мэзоⁿ э прэ дэ ля мэр","Дом находится рядом с морем."],
["Elle reste près de la fenêtre.","эль рэст прэ дэ ля фэнэтр","Она остаётся у окна."],
["Je marche vers la montagne.","жэ марш вэр ля моⁿтань","Я иду к горе."],
["La scène se passe au bord de la mer.","ля сэн сэ пас о бор дэ ля мэр","Действие сцены происходит на берегу моря."],
["Le village se trouve dans la vallée.","лэ вилаж сэ трув даⁿ ля валэ","Деревня находится в долине."],
["Elle regarde au loin.","эль рэгард о луэⁿ","Она смотрит вдаль."]
];
for(const t of LANDSCAPE_TOPICS)D[t.id].forEach(([fr,pron,ru],n)=>{if(!ITEMS.some(i=>i.fr===fr))ITEMS.push({id:t.id+"-"+n,topic:t.id,fr,pron,ru})});

// Visual vocabulary: cells in the locally bundled 4×4 photo sheet.
for(const [id,topic,fr,pron,ru] of [
 ["visual-book","context","un livre","эⁿ ливр","книга"],
 ["visual-rose","poetry","une rose","юн роз","роза"],
 ["visual-candle","daylight","une bougie","юн бужи","свеча"]
])ITEMS.push({id,topic,fr,pron,ru});
const VISUAL_IDS=["landscape-0","landscape-1","landscape-16","landscape-15","landscape-7","daylight-16","daylight-11","landscape-6","space-6","space-8","space-7","space-11","space-3","visual-book","visual-rose","visual-candle"];
const VISUALS=new Map(VISUAL_IDS.map((id,n)=>[id,n]));

// Thirty sequential lessons; prompts are for independent speaking, not automated pronunciation grading.
const DAILY=[
["Я и мой мир",["commonverbs","context","sentences"],"Представься: кто ты, чем занимаешься и что любишь.","Je travaille dans le domaine de la culture. J’aime le cinéma.","Я работаю в сфере культуры. Я люблю кино."],
["Человек и действие",["commonverbs","sentences"],"Скажи, что ты делаешь сейчас, и что ищешь.","Je travaille sur un projet. Je cherche une idée.","Я работаю над проектом. Я ищу идею."],
["Моя мысль",["opinion","context"],"Назови своё мнение о фильме или книге.","Je pense que ce film est intéressant.","Я думаю, что этот фильм интересный."],
["Мне кажется",["opinion","inner"],"Скажи, что тебе кажется важным.","Il me semble que la liberté est importante.","Мне кажется, что свобода важна."],
["Связать два предложения",["smallwords","links","opinion"],"Соедини две мысли с «но» или «и».","J’aime le théâtre, mais je préfère le cinéma.","Я люблю театр, но предпочитаю кино."],
["Задать вопрос",["questions","sentences"],"Задай собеседнику один вопрос с est-ce que.","Est-ce que vous aimez le cinéma ?","Вы любите кино?"],
["Первый разговор",["opinion","questions","conversation"],"Скажи вслух своё мнение и задай встречный вопрос.","Je pense que ce projet est important. Qu’est-ce que vous en pensez ?","Я думаю, что этот проект важен. Что вы об этом думаете?"],
["Море и горы",["landscape","space"],"Опиши то, что видишь: море, горы, лес или дорогу.","Je regarde la mer. Au loin, je vois les montagnes.","Я смотрю на море. Вдалеке я вижу горы."],
["День и ночь",["daylight","landscape"],"Опиши свет, погоду и время суток.","Le soleil se lève. La mer est calme.","Солнце восходит. Море спокойно."],
["Где происходит действие",["space","landscape"],"Скажи, где находится дом или где происходит сцена.","La maison est près de la mer.","Дом находится рядом с морем."],
["Образы без перевода",["landscape","daylight","space","poetry"],"Посмотри вокруг и назови по-французски три видимых предмета.","Une fenêtre, une porte, un livre.","Окно, дверь, книга."],
["Почему и как",["questions","cause"],"Спроси «почему» и ответь с parce que.","Pourquoi est-ce que tu aimes la mer ? Parce que le paysage est beau.","Почему ты любишь море? Потому что пейзаж красивый."],
["Причины и аргументы",["cause","links","opinion"],"Объясни, почему тебе важна одна идея.","Ce qui est important, c’est que le projet parle de la mémoire.","Важно то, что проект говорит о памяти."],
["Описание сцены",["landscape","daylight","space","cinema"],"Опиши место, свет и одно действие, не переводя дословно.","La scène se passe au bord de la mer. Elle regarde au loin.","Сцена происходит на берегу моря. Она смотрит вдаль."],
["Любовь и чувства",["love","inner"],"Скажи, что для тебя значит любовь.","Pour moi, l’amour est une force.","Для меня любовь — это сила."],
["Память и воспоминания",["memory","love"],"Назови одно воспоминание и то, с чем оно связано.","Cette image évoque un souvenir.","Этот образ вызывает воспоминание."],
["Свобода и одиночество",["inner","opinion"],"Скажи, что для тебя значит свобода или одиночество.","Je pense que la solitude ne signifie pas la tristesse.","Я думаю, что одиночество не означает грусть."],
["Поэзия и образ",["poetry","memory"],"Опиши, что выражает взгляд, голос или молчание.","Le regard remplace les mots. Le silence dit beaucoup.","Взгляд заменяет слова. Молчание говорит о многом."],
["Чувства персонажа",["love","inner","cinema"],"Расскажи двумя фразами о чувствах персонажа.","Elle aime sans condition. Elle cherche sa liberté.","Она любит без условий. Она ищет свободу."],
["Противоречие",["links","poetry","inner"],"Вырази две противоположные мысли.","D’un côté, elle cherche la liberté. De l’autre, elle a peur.","С одной стороны, она ищет свободу. С другой — боится."],
["Разговор о чувствах",["love","memory","opinion","questions"],"Объясни своё отношение к любви или памяти и задай вопрос.","Je pense que les souvenirs changent notre regard. Qu’est-ce que vous en pensez ?","Я думаю, что воспоминания меняют наше восприятие. Что вы об этом думаете?"],
["Искусство и кино",["cinema","museum","poetry"],"Расскажи, какое искусство тебя интересует.","Je cherche une forme entre le théâtre et le cinéma.","Я ищу форму между театром и кино."],
["Исследование и идеи",["research","context","opinion"],"Назови тему своего исследования.","Je m’intéresse à la culture, à la mémoire et aux images.","Меня интересуют культура, память и образы."],
["Мой проект",["project","conversation"],"Представь идею своего творческого проекта.","Je souhaite vous présenter un projet. Je travaille sur l’univers de Cocteau.","Я хочу представить вам проект. Я работаю над миром Кокто."],
["Персонажи и актриса",["cinema","poetry","conversation"],"Расскажи, как устроена идея с двумя персонажами.","Une actrice incarne deux personnages. Le projet repose sur ces deux personnages.","Одна актриса воплощает двух персонажей. Проект строится на этих двух персонажах."],
["Почему это важно",["cause","opinion","conversation"],"Объясни, почему этот проект интересует тебя.","Ce qui m’intéresse, c’est la mémoire et les émotions.","Меня интересуют память и эмоции."],
["Диалог и встреча",["project","questions","conversation"],"Предложи встречу и спроси мнение собеседника.","Je propose une rencontre. Qu’est-ce que vous pensez de cette idée ?","Я предлагаю встречу. Что вы думаете об этой идее?"],
["Если не хватает слов",["conversation","questions","smallwords"],"Попроси говорить медленнее и вырази то, что поняла.","Je comprends l’idée. Est-ce que vous pouvez parler plus lentement ?","Я понимаю идею. Вы можете говорить медленнее?"],
["Репетиция разговора",["conversation","project","opinion","questions"],"Представь проект, назови его тему и задай вопрос. Попробуй без подсказки.","Je travaille sur l’univers de Cocteau. Ce qui m’intéresse, c’est la mémoire. Est-ce que ce projet vous intéresse ?","Я работаю над миром Кокто. Меня интересует память. Вас интересует этот проект?"],
["Мой французский монолог",["conversation","love","memory","landscape","opinion","project"],"Расскажи о себе и проекте 45–60 секунд: кто ты, что тебя волнует, где происходит действие и чего ты хочешь. Затем задай вопрос.","Je travaille sur un projet entre le théâtre et le cinéma. Le projet parle de l’amour et de la mémoire. La scène se passe au bord de la mer. Je souhaite connaître votre avis.","Я работаю над проектом между театром и кино. Проект о любви и памяти. Сцена происходит на берегу моря. Я хочу узнать ваше мнение."]
];
const DAILY_PRON=[
"жэ травай даⁿ лэ домэн дэ ля кюльтюр жэм лэ синэма",
"жэ травай сюр эⁿ прожэ жэ шэрш юн иде",
"жэ паⁿс кэ сэ фильм эт эⁿтэрэсаⁿ",
"иль мэ саⁿбль кэ ля либэртэ эт эⁿпортаⁿт",
"жэм лэ тэатр мэ жэ прэфэр лэ синэма",
"эс кэ вуз эмэ лэ синэма",
"жэ паⁿс кэ сэ прожэ эт эⁿпортаⁿ кэс кэ вуз аⁿ паⁿсэ",
"жэ рэгард ля мэр о луэⁿ жэ вуа ле моⁿтань",
"лэ солэй сэ лэв ля мэр э кальм",
"ля мэзоⁿ э прэ дэ ля мэр",
"юн фэнэтр юн порт эⁿ ливр",
"пуркуа эс кэ тю эм ля мэр парс кэ лэ пэизаж э бо",
"сэ ки эт эⁿпортаⁿ сэ кэ лэ прожэ парль дэ ля мэмуар",
"ля сэн сэ пас о бор дэ ля мэр эль рэгард о луэⁿ",
"пур муа ламур эт юн форс",
"сэт имаж эвок эⁿ сувэнир",
"жэ паⁿс кэ ля солитюд нэ синьифи па ля тристэс",
"лэ рэгар раⁿплас ле мо лэ силаⁿс ди боку",
"эль эм саⁿ коⁿдисьоⁿ эль шэрш са либэртэ",
"дэⁿ котэ эль шэрш ля либэртэ дэ лотр эль а пёр",
"жэ паⁿс кэ ле сувэнир шаⁿж нотр рэгар кэс кэ вуз аⁿ паⁿсэ",
"жэ шэрш юн форм аⁿтр лэ тэатр э лэ синэма",
"жэ мэⁿтэрэс а ля кюльтюр а ля мэмуар э о зимаж",
"жэ суэт ву прэзаⁿтэ эⁿ прожэ жэ травай сюр люнивэр дэ кокто",
"юн актрис эⁿкарн дё пэрсонаж лэ прожэ рэпоз сюр сэ дё пэрсонаж",
"сэ ки мэⁿтэрэс сэ ля мэмуар э ле зэмосьоⁿ",
"жэ пропоз юн раⁿкоⁿтр кэс кэ ву паⁿсэ дэ сэт иде",
"жэ коⁿпраⁿ лидэ эс кэ ву пувэ парлэ плю лаⁿтэмаⁿ",
"жэ травай сюр люнивэр дэ кокто сэ ки мэⁿтэрэс сэ ля мэмуар эс кэ сэ прожэ вуз эⁿтэрэс",
"жэ травай сюр эⁿ прожэ аⁿтр лэ тэатр э лэ синэма лэ прожэ парль дэ ламур э дэ ля мэмуар ля сэн сэ пас о бор дэ ля мэр жэ суэт конэтр вотр ави"
];
