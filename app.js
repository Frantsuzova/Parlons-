"use strict";
const app=document.querySelector("#app"), KEY="parlons-v1";
const defaults=()=>({xp:0,correct:0,total:0,lessons:0,streak:0,last:"",items:{},favorites:[],silent:false,installDismissed:false});
let state=defaults();try{let stored=JSON.parse(localStorage.getItem(KEY));if(stored)state={...state,...stored}}catch{}
let screen="home",session=null,filter="all",query="",installEvent=null,talkIndex=0,talkModel=false,talkHint=false,modeTopic="all",modeKind="mixed";
let installHelp=false,installBusy=false,installedThisSession=false;
const standaloneQuery=window.matchMedia?.("(display-mode: standalone)");
function isInstalled(){return installedThisSession||!!standaloneQuery?.matches||navigator.standalone===true}
function isIOS(){return /iPhone|iPad|iPod/i.test(navigator.userAgent||"")||(/Mac/i.test(navigator.platform||"")&&navigator.maxTouchPoints>1)}
function installableOrigin(){return location.protocol==="https:"||(location.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(location.hostname))}
function installInstructions(){
 if(isIOS())return '<ol><li>Открой Parlons! в Safari.</li><li>Нажми «Поделиться» (квадрат со стрелкой вверх).</li><li>Выбери «На экран Домой».</li><li>Если есть переключатель «Открывать как веб-приложение», включи его и нажми «Добавить».</li></ol>';
 if(/Android/i.test(navigator.userAgent||""))return '<ol><li>Открой сайт в Chrome.</li><li>Нажми меню ⋮.</li><li>Выбери «Установить приложение» или «Добавить на главный экран» и подтверди.</li></ol>';
 return '<ol><li>Открой сайт в Chrome или Edge.</li><li>Нажми значок установки в адресной строке или найди установку приложения в меню браузера.</li><li>Подтверди установку. Иконка появится в списке приложений или на рабочем столе.</li></ol><p>На Mac в Safari также можно выбрать «Файл» → «Добавить в Dock».</p>';
}
function installCard(inStats=false){
 if(isInstalled())return inStats?'<section class="info install-status"><h3>Parlons! установлено</h3><p>Ты можешь открывать приложение с иконки на устройстве.</p></section>':"";
 if(!installableOrigin())return inStats?'<section class="info install-status"><h3>Установка приложения</h3><p>Открой опубликованную версию Parlons! по HTTPS, чтобы добавить иконку на устройство.</p></section>':"";
 if(!inStats&&state.installDismissed)return "";
 const canPrompt=!!installEvent&&!isIOS();
 return `<section class="install-card" aria-label="Установка Parlons!"><div class="install-card-heading"><img src="./icon-192.png" width="54" height="54" alt=""><div><h2>Установи Parlons!</h2><p>Открывай французский тренажёр с иконки на устройстве.</p></div></div><div class="install-actions"><button class="primary" data-install ${installBusy?"disabled":""} aria-expanded="${installHelp}">${installBusy?"Открываем установку…":canPrompt?"Установить приложение":installHelp?"Скрыть инструкцию":"Как установить?"}</button>${!inStats?'<button class="install-later" data-install-dismiss>Не сейчас</button>':""}</div>${installHelp?`<div class="install-instructions"><h3>Как добавить иконку</h3>${installInstructions()}</div>`:""}</section>`;
}
function refreshInstallUI(){if(!session&&(screen==="home"||screen==="stats"))render()}
async function requestInstall(){
 if(installBusy||isInstalled()||!installableOrigin())return;
 if(isIOS()||!installEvent){installHelp=!installHelp;refreshInstallUI();return}
 const event=installEvent;installEvent=null;installBusy=true;refreshInstallUI();
 try{await event.prompt();const choice=await event.userChoice;if(choice?.outcome==="accepted"||choice?.outcome==="dismissed"){state.installDismissed=true;installHelp=false;persist()}else installHelp=true}
 catch{installHelp=true}
 finally{installBusy=false;refreshInstallUI()}
}
const el=(s)=>document.querySelector(s), escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const saved=id=>state.items[id]||{right:0,wrong:0};
const learned=id=>saved(id).right>=2&&saved(id).right>=saved(id).wrong;
const day=()=>{let d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}el("#xp").textContent=state.xp;el("#streak").textContent=state.streak}
function touchDay(){let today=day();if(state.last!==today){let d=new Date();d.setDate(d.getDate()-1);let yesterday=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");state.streak=state.last===yesterday?state.streak+1:1;state.last=today}}
let toastTimer;
function toast(message){let e=el("#toast");e.textContent=message;e.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove("show"),3000)}
function speak(text,slow=false){if(!("speechSynthesis" in window)){toast("В этом браузере озвучка недоступна.");return}let voices=speechSynthesis.getVoices(),fr=voices.find(v=>v.lang==="fr-FR")||voices.find(v=>v.lang.toLowerCase().startsWith("fr"));if(voices.length&&!fr){toast("Добавьте французский голос в настройках устройства.");return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text.replace(/…/g,""));u.lang="fr-FR";if(fr)u.voice=fr;u.rate=slow?.68:.88;u.onerror=()=>toast("Не удалось воспроизвести французский голос.");speechSynthesis.speak(u)}
function navigate(to){screen=to;session=null;document.body.classList.remove("lesson-body");document.querySelectorAll("[data-nav]").forEach(b=>b.classList.toggle("active",b.dataset.nav===to));render();window.scrollTo(0,0)}
function render(){if(screen==="home")home();else if(screen==="question"||screen==="sentence")grammarMenu(screen);else if(screen==="talk")talkPage();else if(screen==="modes")modePage();else if(screen==="words")words();else if(screen==="review")review();else if(screen==="stats")stats()}
function home(){let total=ITEMS.filter(i=>learned(i.id)).length;app.innerHTML=`<section class="intro"><h1>Bonjour ! 🇫🇷</h1><p>Учимся говорить по-французски — мысль за мыслью.</p></section><section class="hero"><span class="eyebrow">ЕЖЕДНЕВНАЯ ПРАКТИКА</span><h2>Пять минут французского</h2><p>Смешанный урок из 10 заданий.</p><button class="primary" data-mode-topic="all">Выбрать тренировку</button></section>${installCard()}<button class="talk-feature" data-go="talk"><span class="talk-monogram">F.</span><span><b>Le dialogue</b><strong>Разговор об искусстве и чувствах</strong><small>10 вопросов для устной практики · français</small></span><span class="talk-entry">›</span></button><div class="section-title"><h2>Грамматика на практике</h2><small>Présent</small></div><div class="grammar-grid"><button class="grammar-card" data-go="question"><span>❔</span><div><h3>Как задавать вопросы</h3><p>4 коротких правила + практика</p></div></button><button class="grammar-card" data-go="sentence"><span>🧩</span><div><h3>Собираем фразы</h3><p>Порядок слов, глаголы и отрицание</p></div></button></div><div class="section-title"><h2>Твои уроки</h2><small>${total} / ${ITEMS.length} освоено</small></div><div class="topic-grid">${TOPICS.map(t=>{let words=ITEMS.filter(i=>i.topic===t.id),n=words.filter(i=>learned(i.id)).length;return `<button class="topic-card" style="--tc:${t.color}" data-mode-topic="${t.id}"><span class="topic-icon">${t.icon}</span><h3>${t.name}</h3><p>${t.desc}</p><span class="fr">${t.fr}</span><div class="mini-track"><i style="width:${100*n/words.length}%"></i></div><span class="count">${n} из ${words.length} освоено</span></button>`}).join("")}</div>`}
function words(){app.innerHTML=`<section class="intro"><h1>Словарь</h1><p>${ITEMS.length} слов и конструкций с произношением.</p></section><input type="search" id="search" placeholder="Поиск по-французски или по-русски" value="${escape(query)}" aria-label="Поиск в словаре"><div class="filters">${[["all","Все"],["favorite","★ Избранное"],...TOPICS.map(t=>[t.id,t.name])].map(([id,name])=>`<button class="filter ${filter===id?"active":""}" data-filter="${id}">${name}</button>`).join("")}</div><div class="info"><b>Произношение:</b> э в je, que, le — приблизительно [ə] с округлёнными губами. ⁿ — носовая гласная; отдельно «н» не произносим.</div><div id="wordlist" class="wordlist"></div>`;renderWords()}
function renderWords(){let q=query.toLowerCase().trim();let items=ITEMS.filter(i=>(filter==="all"||filter==="favorite"&&state.favorites.includes(i.id)||i.topic===filter)&&(!q||[i.fr,i.ru,i.pron].some(s=>s.toLowerCase().includes(q))));el("#wordlist").innerHTML=items.map(i=>`<article class="word"><div><b lang="fr">${escape(i.fr)}</b><p class="pron">${escape(i.pron)}</p><p>${escape(i.ru)}</p></div><div class="word-actions"><button class="sound" data-speak="${i.id}" aria-label="Прослушать ${escape(i.fr)}">🔊</button><button class="star" data-fav="${i.id}" aria-label="Избранное" aria-pressed="${state.favorites.includes(i.id)}">${state.favorites.includes(i.id)?"★":"☆"}</button></div></article>`).join("")||'<div class="empty">Ничего не найдено</div>'}
function review(){let wrong=ITEMS.filter(i=>saved(i.id).wrong>0&&saved(i.id).wrong>=saved(i.id).right),fav=ITEMS.filter(i=>state.favorites.includes(i.id));app.innerHTML=`<section class="intro"><h1>Повторение</h1><p>Возвращайся к тому, что сложнее запомнить.</p></section><section class="hero"><span class="eyebrow">РАБОТА НАД ОШИБКАМИ</span><h2>${wrong.length?wrong.length+" фраз для повторения":"Пока нет ошибок"}</h2><p>${wrong.length?"Повтори фразы, в которых ошибалась.":"Ошибки появятся здесь после уроков."}</p><button class="primary" data-start="${wrong.length?"mistakes":"all"}">${wrong.length?"Повторить ошибки":"Начать смешанный урок"}</button></section><div class="empty"><div class="big">⭐</div><h2>Избранное</h2><p>${fav.length} фраз отмечено в словаре.</p><button class="secondary wide" ${fav.length?"data-start='favorites'":"data-go='words'"}>${fav.length?"Тренировать избранное":"Открыть словарь"}</button></div>`}
function stats(){let n=ITEMS.filter(i=>learned(i.id)).length;app.innerHTML=`<section class="intro"><h1>Твой прогресс</h1><p>Сохраняется на этом устройстве.</p></section><div class="metrics"><div class="metric"><b>⚡ ${state.xp}</b><small>Очки опыта</small></div><div class="metric"><b>🔥 ${state.streak}</b><small>Дней подряд</small></div><div class="metric"><b>${state.lessons}</b><small>Уроков завершено</small></div><div class="metric"><b>${state.total?Math.round(state.correct/state.total*100):0}%</b><small>Правильные ответы</small></div></div><div class="empty"><h2>${n} из ${ITEMS.length} освоено</h2><p>Фраза считается освоенной после двух правильных ответов, если их не меньше, чем ошибок.</p><div class="mini-track" style="--tc:#168777"><i style="width:${100*n/ITEMS.length}%"></i></div></div>${installCard(true)}`}



const MODES=[
{id:"mixed",title:"Смешанная",desc:"Слова, фразы и разные типы заданий",icon:"✦"},
{id:"words",title:"Отдельные слова",desc:"Лексика и короткие словарные сочетания в обе стороны",icon:"Aa"},
{id:"phrases",title:"Фразы и конструкции",desc:"Выбирай перевод целой фразы",icon:"💬"},
{id:"build-fr",title:"Собрать по-французски",desc:"Русская фраза → французские слова",icon:"FR"},
{id:"build-ru",title:"Собрать по-русски",desc:"Французская фраза → русские слова",icon:"RU"},
{id:"listen",title:"Аудирование",desc:"Слушай или используй транскрипцию",icon:"♫"}
];
const isLexical=i=>!i.grammar&&(!/[.…?!]$/.test(i.fr.trim())||/^[^ ]+\s*\?$/.test(i.fr.trim()));
const isSentence=i=>!isLexical(i)&&!i.fr.includes("…")&&/[.!?]$/.test(i.fr.trim())&&i.fr.trim().split(/\s+/).length>=3&&i.ru.trim().split(/\s+/).length>=3;
function poolFor(topic,kind){
 let list=topic==="all"?ITEMS:ITEMS.filter(i=>i.topic===topic);
 if(kind==="words")return list.filter(isLexical);
 if(kind==="phrases")return list.filter(i=>!isLexical(i));
 if(kind==="build-fr"||kind==="build-ru")return list.filter(isSentence);
 return list;
}
function modePage(){
 let n=poolFor(modeTopic,modeKind).length;
 app.innerHTML=`<section class="intro"><button class="secondary back-btn" data-go="home">К урокам</button><h1>Тренировка</h1><p>Выбери навыки, которые хочешь практиковать.</p></section><div class="mode-topic"><label for="mode-topic">Тема урока</label><select id="mode-topic">${[["all","Все темы"],...TOPICS.map(t=>[t.id,t.name])].map(([id,title])=>`<option value="${id}" ${modeTopic===id?"selected":""}>${escape(title)}</option>`).join("")}</select></div><div class="mode-grid">${MODES.map(m=>{let count=poolFor(modeTopic,m.id).length;return `<button class="mode-card ${modeKind===m.id?"active":""}" data-mode="${m.id}" aria-pressed="${modeKind===m.id}" ${count?"":"disabled"}><span class="mode-icon">${m.icon}</span><div><h3>${m.title}</h3><p>${m.desc}</p><small>${count} позиций</small></div></button>`}).join("")}</div><button class="primary wide all-build" data-run-mode ${n?"":"disabled"}>Начать · ${Math.min(n,10)} заданий</button>`;
}


function pronunciationPairs(fr,pron){
 const pieces=str=>str.replace(/[.…?!,;:]/g,"").trim().split(/\s+/);
 const f=pieces(fr),p=pieces(pron);
 if(fr.startsWith("Il y a "))p.splice(0,2,"иль","и","а");
 if(fr==="un non-dit")p.splice(1,2,"ноⁿ ди");
 if(f.length!==p.length)return "";
 return `<div class="word-pron-grid">${f.map((word,n)=>`<div class="word-pron"><b lang="fr">${escape(word)}</b><span>${escape(p[n])}</span></div>`).join("")}</div>`;
}
function pronunciationBox(fr,pron){
 return `<div class="pronunciation" aria-live="polite"><small>КАК ЗВУЧИТ · ПО СЛОВАМ</small>${pronunciationPairs(fr,pron)}<div class="whole-pron"><small>В СВЯЗНОЙ РЕЧИ</small><p>${escape(pron)}</p></div><span>ⁿ — носовая гласная, «н» отдельно не читаем. Звуки на стыках слов могут меняться.</span></div>`;
}

function talkPage(){
 let t=TALK[talkIndex],q=t.q,a=t.a;
 app.innerHTML=`<section class="intro"><button class="secondary back-btn" data-go="home">К урокам</button><h1>Le dialogue</h1><p>Репетиция разговора о проекте. Это учебные вопросы и примеры ответов, а не реальные реплики Фанни Ардан.</p></section><div class="lesson-head"><div class="track" role="progressbar" aria-valuenow="${talkIndex+1}" aria-valuemin="0" aria-valuemax="${TALK.length}"><div style="width:${100*(talkIndex+1)/TALK.length}%"></div></div><span class="counter">${talkIndex+1}/${TALK.length}</span></div><article class="rule-card talk-question"><span class="tag">Вопрос собеседника</span><h2 lang="fr">${escape(q[0])}</h2><p>${escape(q[2])}</p><div class="exercise-tools">${state.silent?"":'<button class="sound" data-talk-speak="q">🔊 Слушать</button>'}<button class="sound hint-button" data-talk-hint>${talkHint?"Скрыть звучание":"Как звучит?"}</button></div>${talkHint||state.silent?pronunciationBox(q[0],q[1]):""}</article><article class="rule-card"><h2>Твоя реплика</h2><p>Ответь вслух своими словами. Если сложно — посмотри пример. Оценивание голоса не используется.</p>${talkModel?`<div class="model"><b lang="fr">${escape(a[0])}</b><p>${escape(a[2])}</p>${pronunciationBox(a[0],a[1])}${state.silent?"":'<button class="sound" data-talk-speak="a">🔊 Слушать ответ</button>'}</div>`:""}<button class="secondary wide all-build" data-talk-model>${talkModel?"Скрыть пример":"Показать пример ответа"}</button></article><div class="talk-actions"><button class="secondary" data-talk-prev ${talkIndex===0?"disabled":""}>Назад</button><button class="primary" data-talk-next>${talkIndex===TALK.length-1?"Начать заново":"Следующий вопрос"}</button></div><details class="quick-rule"><summary>Почему именно эти темы?</summary><p>Темы подобраны по интервью Ардан о любви, времени, памяти, свободе и отношении к персонажам. Фразы написаны для тренировки, не являются её цитатами.</p><ul><li><a href="https://archives.lausannecites.ch/node/178533" target="_blank" rel="noopener">Lausanne Cités · 2022</a></li><li><a href="https://www.lorientlejour.com/article/1158635/fanny-ardant-les-masques-la-politique.html" target="_blank" rel="noopener">L’Orient-Le Jour · 2019</a></li><li><a href="https://catalogue.ina.fr/doc/TV-RADIO/RD_5847287.001/fanny-ardant?rang=66" target="_blank" rel="noopener">INA · интервью о Дюрас и Трюффо</a></li></ul></details>`;
}

function grammarMenu(group){
 let units=GRAMMAR.filter(g=>g.group===group);
 app.innerHTML=`<section class="intro"><button class="secondary back-btn" data-go="home">К урокам</button><h1>${group==="question"?"Задаём вопросы":"Собираем фразы"}</h1><p>Одно короткое правило, пример и сразу практика. Только настоящее время.</p></section><div class="grammar-list">${units.map(g=>{let words=ITEMS.filter(i=>i.grammar===g.id),n=words.filter(i=>learned(i.id)).length;return `<button class="unit-card" data-unit="${g.id}"><span class="unit-badge">${escape(g.level)}</span><h3>${escape(g.title)}</h3><p class="formula-mini">${escape(g.formula)}</p><span class="count">${n} / ${words.length} освоено</span><div class="mini-track" style="--tc:#168777"><i style="width:${100*n/words.length}%"></i></div></button>`}).join("")}</div><button class="secondary wide all-build" data-start="${group==="question"?"question-mix":"sentence-mix"}">Смешанная практика</button>`;
}
function unitIntro(id){let g=GRAMMAR.find(g=>g.id===id);if(!g)return;app.innerHTML=`<section class="intro"><button class="secondary back-btn" data-go="${g.group}">К грамматике</button><h1>${escape(g.title)}</h1></section><article class="rule-card"><h2>Как это работает</h2><p>${escape(g.rule)}</p><div class="formula">${escape(g.formula)}</div><h3>Примеры</h3>${g.models.map(([fr,ru])=>`<div class="model"><b lang="fr">${escape(fr)}</b><p>${escape(ru)}</p></div>`).join("")}</article><button class="primary wide" data-start="${g.id}">Тренироваться · 6 заданий</button>`;}
function gapFor(item){
 let fr=item.fr,g=item.grammar,match,choices,answer;
 if(g==="q-yes"){match=fr.match(/^Est-ce que/);choices=["Est-ce que","Pourquoi est-ce que","Où est-ce que"]}
 else if(g==="q-wh"){match=fr.match(/^(Pourquoi|Où|Comment|Quand|Combien)/);choices=["Pourquoi","Où","Comment","Quand","Combien"]}
 else if(g==="q-elision"){match=fr.match(/est-ce qu’/i);choices=["est-ce que","est-ce qu’"];if(match&&match[0][0]==="E")choices=choices.map(x=>x[0].toUpperCase()+x.slice(1))}
 else if(g==="q-what"){match=fr.match(/^(Qu’est-ce qu(?:e|’)|Qui est-ce que|Qui)/);choices=["Qu’est-ce que","Qu’est-ce qu’","Qui est-ce que","Qui"]}
 else if(g==="s-present"){
  const verbs={"ai":["ai","as","a","avons","avez","ont"],"sommes":["suis","es","est","sommes","êtes","sont"],"est":["suis","es","est","sommes","êtes","sont"],"fais":["fais","fait","faisons","faites","font"],"avez":["ai","as","a","avons","avez","ont"],"allons":["vais","vas","va","allons","allez","vont"]};
  match=fr.match(/(?:^J’|\s)(ai|sommes|est|fais|avez|allons)(?=\s|[.!?])/);
  if(match){let verb=match[1];answer=verb;choices=verbs[verb];return {prompt:fr.slice(0,match.index)+match[0].slice(0,-verb.length)+"___"+fr.slice(match.index+match[0].length),choices,answer}}
 }
 else if(g==="s-neg"){match=fr.match(/(?<=\s)(ne|n’)/);choices=["ne","n’","pas"]}
 if(!match)return null;answer=match[0];
 return {prompt:fr.slice(0,match.index)+"___"+fr.slice(match.index+answer.length),choices,answer};
}


const tokenize=text=>text.replace(/[.…?!,;:]/g,"").trim().split(/\s+/);
const normalized=text=>text.toLocaleLowerCase().replace(/ё/g,"е");
function makeQuestion(item,idx,forced=false,kind="mixed"){
 let types=["fr2ru","ru2fr","build","listen"],direction=kind==="build-ru"?"ru":"fr",type=forced?"build":types[idx%4];
 if(kind==="words"||kind==="phrases")type=idx%2===0?"fr2ru":"ru2fr";
 if(kind==="listen")type="listen";
 if(kind==="build-fr"||kind==="build-ru")type="build";
 if(kind==="mixed"&&!forced&&type==="build")direction=idx%8===6?"ru":"fr";
 let target=direction==="ru"?item.ru:item.fr,expectedTokens=tokenize(target),tokens=[...expectedTokens],gap=forced&&idx%2===1?gapFor(item):null;
 if(gap)type="gap";
 if(type==="build"&&(!forced&&!isSentence(item)||expectedTokens.length<2))type="ru2fr";
 let q={item,type,direction,tokens,expectedTokens,answer:[],chosen:null,checked:false,correct:false,showPron:false,revealFr:false};
 if(type==="gap"){q.prompt=gap.prompt;q.correctChoice="gap-"+gap.choices.indexOf(gap.answer);q.options=shuffle(gap.choices.map((v,n)=>({id:"gap-"+n,label:v})))}
 else if(type==="build"){
  // A few unrelated alternatives encourage both lexical recall and word order.
  if(!forced){
    let distractorPool=shuffle(ITEMS.filter(i=>i.id!==item.id&&isLexical(i))).flatMap(i=>tokenize(direction==="ru"?i.ru:i.fr));
    let blocked=new Set(expectedTokens.map(normalized));
    for(let t of distractorPool){if(t.length<3||t.includes("/")||blocked.has(normalized(t)))continue;tokens.push(t);blocked.add(normalized(t));if(tokens.length>=expectedTokens.length+3)break}
  }
  q.bank=shuffle(tokens.map((t,i)=>({t,i})));if(q.bank.every((v,i)=>v.i===i))q.bank.reverse();
 }else{
 let key=type==="ru2fr"?"fr":"ru",pool=shuffle(ITEMS.filter(i=>i.id!==item.id&&i[key]!==item[key]&&i.topic===item.topic&&((kind==="words")?isLexical(i):kind==="phrases"?!isLexical(i):true)));
 let fallback=shuffle(ITEMS.filter(i=>kind==="words"?isLexical(i):kind==="phrases"?!isLexical(i):true)),unique=[item];
 for(let i of [...pool,...fallback]){if(unique.length===4)break;if(!unique.some(x=>x[key]===i[key]||x.fr===i.fr||x.ru===i.ru))unique.push(i)}q.options=shuffle(unique)
 }
 return q
}
function start(topic,kind=null){
 let unit=GRAMMAR.find(g=>g.id===topic),mix=topic==="question-mix"||topic==="sentence-mix",forced=!!unit||mix;
 let pool=kind?poolFor(topic,kind):unit?ITEMS.filter(i=>i.grammar===unit.id):mix?ITEMS.filter(i=>GRAMMAR.some(g=>g.id===i.grammar&&g.group===(topic==="question-mix"?"question":"sentence"))):topic==="all"?ITEMS:topic==="mistakes"?ITEMS.filter(i=>saved(i.id).wrong>0&&saved(i.id).wrong>=saved(i.id).right):topic==="favorites"?ITEMS.filter(i=>state.favorites.includes(i.id)):ITEMS.filter(i=>i.topic===topic);
 if(!pool.length){toast("Нет фраз для тренировки");return}
 let selected=shuffle(pool).sort((a,b)=>{let rank=i=>saved(i.id).wrong>saved(i.id).right?-1:learned(i.id)?1:0;return rank(a)-rank(b)}).slice(0,10);
 session={topic,group:unit?.group||(mix?topic.split("-")[0]:null),mode:kind,qs:selected.map((i,n)=>makeQuestion(i,n,forced,kind||"mixed")),index:0,correct:0,earned:0};document.body.classList.add("lesson-body");drawQuestion();window.scrollTo(0,0)}
function drawQuestion(){let q=session.qs[session.index],i=q.item,build=q.type==="build",gap=q.type==="gap",grammar=GRAMMAR.find(g=>g.id===i.grammar),buildRu=build&&q.direction==="ru";let labels={fr2ru:"Выбери перевод",ru2fr:"Как сказать по-французски?",build:"Собери фразу",gap:"Вставь пропущенную часть",listen:"Послушай и выбери перевод"};if(buildRu)labels.build="Собери перевод по-русски";else if(build)labels.build="Собери фразу по-французски";let isListening=q.type==="listen",showPron=q.checked||q.showPron||state.silent; if(isListening&&state.silent)labels.listen="Прочитай транскрипцию и выбери перевод";
app.innerHTML=`<div class="lesson"><div class="lesson-head"><button class="iconbtn" data-exit aria-label="Выйти из урока">×</button><div class="track" role="progressbar" aria-valuenow="${session.index}" aria-valuemin="0" aria-valuemax="${session.qs.length}"><div style="width:${100*session.index/session.qs.length}%"></div></div><span class="counter">${session.index+1}/${session.qs.length}</span><button class="silent-toggle ${state.silent?"active":""}" data-silent aria-pressed="${state.silent}">${state.silent?"🔇 Без звука":"🔈 Звук"}</button></div><h1>${labels[q.type]}</h1><section class="exercise"><div class="topic-label"><span class="topic-kicker">Тема урока:</span><span class="topic-name">${escape(TOPICS.find(t=>t.id===i.topic).name)}</span></div><h2 lang="${q.type==="fr2ru"||buildRu||isListening&&(q.checked||q.revealFr)?"fr":"ru"}">${escape(isListening?(q.checked||q.revealFr?i.fr:state.silent?"Как это звучит?":"Фраза скрыта"):q.type==="fr2ru"||buildRu?i.fr:i.ru)}</h2>${isListening&&!q.checked&&!q.revealFr?`<p class="listen-note">Французский текст откроется после проверки. Можно показать его вместо аудио.</p>`:""}${gap?`<div class="gap-prompt" lang="fr">${escape(q.prompt)}</div>`:""}<div class="exercise-tools">${(!state.silent&&(q.type==="fr2ru"||buildRu||isListening||q.checked))?`<button class="sound" data-speak="${i.id}">🔊 Слушать</button><button class="sound" data-slow="${i.id}">Медленно</button>`:""}${isListening&&!q.checked?`<button class="sound hint-button" data-reveal-fr>${q.revealFr?"Скрыть текст":"Показать текст"}</button>`:""}${!q.checked&&!state.silent?`<button class="sound hint-button" data-pron aria-pressed="${q.showPron}">${q.showPron?"Скрыть звучание":"Как звучит?"}</button>`:""}</div>${showPron?pronunciationBox(i.fr,i.pron):""}</section>${grammar?`<details class="quick-rule"><summary>Короткое правило</summary><p>${escape(grammar.rule)}</p><div class="formula-mini">${escape(grammar.formula)}</div></details>`:""}${build?`<div class="answer" aria-label="Твой ответ">${q.answer.length?q.answer.map(n=>`<button class="tile selected" data-remove="${n}" ${q.checked?"disabled":""}>${escape(q.tokens[n])}</button>`).join(""):'<p>Нажимай на нужные слова ниже</p>'}</div><div class="bank">${q.bank.map(b=>`<button class="tile ${q.answer.includes(b.i)?"used":""}" data-tile="${b.i}" ${q.checked||q.answer.includes(b.i)?"disabled":""}>${escape(b.t)}</button>`).join("")}</div>`:`<div class="options">${q.options.map(o=>`<button class="choice ${q.chosen===o.id?"selected":""} ${q.checked?(o.id===(gap?q.correctChoice:i.id)?"correct":q.chosen===o.id?"wrong":""):""}" data-choice="${o.id}" ${q.checked?"disabled":""}>${escape(gap?o.label:q.type==="ru2fr"?o.fr:o.ru)}</button>`).join("")}</div>`}${q.checked?`<div class="feedback ${q.correct?"":"bad"}"><b>${q.correct?"Bien joué ! Правильно!":"Не совсем. Правильный ответ:"}</b><div class="feedback-pair"><strong lang="fr">${escape(i.fr)}</strong><p>${escape(i.ru)}</p></div></div>`:""}<div class="bottom-actions"><button class="primary wide" ${q.checked?"data-next":"data-check"} ${!q.checked&&!(build?q.answer.length:q.chosen)?"disabled":""}>${q.checked?(session.index===session.qs.length-1?"Завершить":"Продолжить"):"Проверить"}</button></div></div>`}
function check(){let q=session.qs[session.index];if(q.checked)return;q.correct=q.type==="build"?normalized(q.answer.map(n=>q.tokens[n]).join(" "))===normalized(q.expectedTokens.join(" ")):(q.type==="gap"?q.chosen===q.correctChoice:q.chosen===q.item.id);q.checked=true;state.total++;let s=state.items[q.item.id]||(state.items[q.item.id]={right:0,wrong:0});if(q.correct){s.right++;state.correct++;state.xp+=10;session.correct++;session.earned+=10}else s.wrong++;touchDay();persist();drawQuestion()}
function next(){if(!session.qs[session.index].checked)return;if(++session.index>=session.qs.length){state.lessons++;persist();finish()}else{drawQuestion();window.scrollTo(0,0)}}
function finish(){app.innerHTML=`<div class="lesson finish"><div class="big">🎉</div><h1>Bravo !</h1><p>Урок завершён.</p><div class="metrics"><div class="metric"><b>+${session.earned}</b><small>XP</small></div><div class="metric"><b>${session.correct}/${session.qs.length}</b><small>Верных ответов</small></div></div><button class="primary wide" data-go="${session.group||(session.mode?"modes":"home")}">${session.group?"К грамматике":session.mode?"К режимам":"К урокам"}</button><button class="secondary wide" data-go="review">Повторить ошибки</button></div>`}
document.addEventListener("click",e=>{let b=e.target.closest("button");if(!b||b.disabled)return;let d=b.dataset;
if(d.nav)navigate(d.nav);else if(d.go)navigate(d.go);else if(d.modeTopic){modeTopic=d.modeTopic;modeKind="mixed";navigate("modes")}else if(d.mode){modeKind=d.mode;modePage()}else if(d.runMode!==undefined)start(modeTopic,modeKind);else if(d.unit)unitIntro(d.unit);else if(d.start)start(d.start);else if(d.talkSpeak){speak(TALK[talkIndex][d.talkSpeak][0])}else if(d.talkHint!==undefined){talkHint=!talkHint;talkPage()}else if(d.talkModel!==undefined){talkModel=!talkModel;talkPage()}else if(d.talkNext!==undefined||d.talkPrev!==undefined){talkIndex=d.talkNext!==undefined?(talkIndex+1)%TALK.length:Math.max(0,talkIndex-1);talkModel=false;talkHint=false;talkPage();window.scrollTo(0,0)}else if(d.speak||d.slow){let i=ITEMS.find(i=>i.id===(d.speak||d.slow));if(i)speak(i.fr,!!d.slow)}
else if(d.filter){filter=d.filter;words()}else if(d.fav){if(state.favorites.includes(d.fav))state.favorites=state.favorites.filter(x=>x!==d.fav);else state.favorites.push(d.fav);persist();renderWords()}
else if(d.exit!==undefined){if(confirm("Выйти из урока? Проверенные ответы сохранятся."))navigate(session?.group||(session?.mode?"modes":"home"))}
else if(d.silent!==undefined&&session){state.silent=!state.silent;if(state.silent&&"speechSynthesis" in window)speechSynthesis.cancel();persist();drawQuestion()}
else if(d.revealFr!==undefined&&session){let q=session.qs[session.index];q.revealFr=!q.revealFr;drawQuestion()}
else if(d.pron!==undefined&&session){let q=session.qs[session.index];q.showPron=!q.showPron;drawQuestion()}
else if(d.choice&&session){session.qs[session.index].chosen=d.choice;drawQuestion()}
else if(d.tile!==undefined&&session){session.qs[session.index].answer.push(Number(d.tile));drawQuestion()}
else if(d.remove!==undefined&&session){let q=session.qs[session.index];q.answer=q.answer.filter(n=>n!==Number(d.remove));drawQuestion()}
else if(d.check!==undefined)check();else if(d.next!==undefined)next();else if(d.installDismiss!==undefined){state.installDismissed=true;installHelp=false;persist();refreshInstallUI()}else if(d.install!==undefined)requestInstall()});
document.addEventListener("change",e=>{if(e.target.id==="mode-topic"){modeTopic=e.target.value;if(!poolFor(modeTopic,modeKind).length)modeKind="mixed";modePage()}});
document.addEventListener("input",e=>{if(e.target.id==="search"){query=e.target.value;renderWords()}});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;refreshInstallUI()});
window.addEventListener("appinstalled",()=>{installedThisSession=true;installEvent=null;installHelp=false;state.installDismissed=true;persist();refreshInstallUI()});
standaloneQuery?.addEventListener?.("change",refreshInstallUI);
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
persist();home();
