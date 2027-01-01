"use strict";
const app=document.querySelector("#app"), KEY="parlons-v1";
const defaults=()=>({xp:0,correct:0,total:0,lessons:0,streak:0,last:"",items:{},favorites:[],silent:false,installDismissed:false,direction:"active",dailyDone:[],dailyScores:{},activeTotal:0,activeCorrect:0,reinforced:{}});
let state=defaults();try{let stored=JSON.parse(localStorage.getItem(KEY));if(stored)state={...state,...stored}}catch{}
let screen="home",session=null,filter="all",query="",installEvent=null,talkIndex=0,talkModel=false,talkHint=false,modeTopic="all",modeKind="mixed",dailyDay=null,dailyModel=false;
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
const needsReview=id=>saved(id).wrong>0&&saved(id).wrong>=saved(id).right||((state.reinforced[id]?.wrong||0)>(state.reinforced[id]?.right||0));
const learned=id=>saved(id).right>=2&&saved(id).right>=saved(id).wrong;
const day=()=>{let d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}el("#xp").textContent=state.xp;el("#streak").textContent=state.streak}
function touchDay(){let today=day();if(state.last!==today){let d=new Date();d.setDate(d.getDate()-1);let yesterday=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");state.streak=state.last===yesterday?state.streak+1:1;state.last=today}}
let toastTimer;
function toast(message){let e=el("#toast");e.textContent=message;e.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove("show"),3000)}
function speak(text,slow=false){if(!("speechSynthesis" in window)){toast("В этом браузере озвучка недоступна.");return}let voices=speechSynthesis.getVoices(),fr=voices.find(v=>v.lang==="fr-FR")||voices.find(v=>v.lang.toLowerCase().startsWith("fr"));if(voices.length&&!fr){toast("Добавьте французский голос в настройках устройства.");return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text.replace(/…/g,""));u.lang="fr-FR";if(fr)u.voice=fr;u.rate=slow?.68:.88;u.onerror=()=>toast("Не удалось воспроизвести французский голос.");speechSynthesis.speak(u)}
function navigate(to){screen=to;session=null;document.body.classList.remove("lesson-body");document.querySelectorAll("[data-nav]").forEach(b=>b.classList.toggle("active",b.dataset.nav===to));render();window.scrollTo(0,0)}
function render(){if(screen==="home")home();else if(screen==="question"||screen==="sentence")grammarMenu(screen);else if(screen==="talk")talkPage();else if(screen==="smalltalk")smalltalkMenu();else if(screen==="modes")modePage();else if(screen==="daily")dailyPage();else if(screen==="words")words();else if(screen==="review")review();else if(screen==="stats")stats()}
function home(){let total=ITEMS.filter(i=>learned(i.id)).length;app.innerHTML=`<section class="intro"><h1>Bonjour ! 🇫🇷</h1><p>Учимся говорить по-французски — мысль за мыслью.</p></section>${dailyHero()}<button class="secondary wide free-training" data-mode-topic="all">Свободная тренировка</button>${installCard()}<button class="talk-feature metro-feature" data-go="smalltalk"><span class="talk-monogram">↔</span><span><b>Le petit dialogue</b><strong>Разговор в метро</strong><small>4 связанные реплики + закрепление · без голоса</small></span><span class="talk-entry">›</span></button><button class="talk-feature" data-go="talk"><span class="talk-monogram">F.</span><span><b>Le dialogue</b><strong>Разговор об искусстве и чувствах</strong><small>10 вопросов для устной практики · français</small></span><span class="talk-entry">›</span></button><div class="section-title"><h2>Грамматика на практике</h2><small>Présent</small></div><div class="grammar-grid"><button class="grammar-card" data-go="question"><span>❔</span><div><h3>Как задавать вопросы</h3><p>4 коротких правила + практика</p></div></button><button class="grammar-card" data-go="sentence"><span>🧩</span><div><h3>Собираем фразы</h3><p>Порядок слов, глаголы и отрицание</p></div></button></div><div class="section-title"><h2>Твои уроки</h2><small>${total} / ${ITEMS.length} освоено</small></div><div class="topic-grid">${TOPICS.map(t=>{let words=ITEMS.filter(i=>i.topic===t.id),n=words.filter(i=>learned(i.id)).length;return `<button class="topic-card" style="--tc:${t.color}" data-mode-topic="${t.id}"><span class="topic-icon">${t.icon}</span><h3>${t.name}</h3><p>${t.desc}</p><span class="fr">${t.fr}</span><div class="mini-track"><i style="width:${100*n/words.length}%"></i></div><span class="count">${n} из ${words.length} освоено</span></button>`}).join("")}</div>`}
function words(){app.innerHTML=`<section class="intro"><h1>Словарь</h1><p>${ITEMS.length} слов и конструкций с произношением.</p></section><input type="search" id="search" placeholder="Поиск по-французски или по-русски" value="${escape(query)}" aria-label="Поиск в словаре"><div class="filters">${[["all","Все"],["favorite","★ Избранное"],...TOPICS.map(t=>[t.id,t.name])].map(([id,name])=>`<button class="filter ${filter===id?"active":""}" data-filter="${id}">${name}</button>`).join("")}</div><div class="info"><b>Произношение:</b> э в je, que, le — приблизительно [ə] с округлёнными губами. ⁿ — носовая гласная; отдельно «н» не произносим.</div><div id="wordlist" class="wordlist"></div>`;renderWords()}
function renderWords(){let q=query.toLowerCase().trim();let items=ITEMS.filter(i=>(filter==="all"||filter==="favorite"&&state.favorites.includes(i.id)||i.topic===filter)&&(!q||[i.fr,i.ru,i.pron].some(s=>s.toLowerCase().includes(q))));el("#wordlist").innerHTML=items.map(i=>`<article class="word"><div><b lang="fr">${escape(i.fr)}</b><p class="pron">${escape(i.pron)}</p><p>${escape(i.ru)}</p></div><div class="word-actions"><button class="sound" data-speak="${i.id}" aria-label="Прослушать ${escape(i.fr)}">🔊</button><button class="star" data-fav="${i.id}" aria-label="Избранное" aria-pressed="${state.favorites.includes(i.id)}">${state.favorites.includes(i.id)?"★":"☆"}</button></div></article>`).join("")||'<div class="empty">Ничего не найдено</div>'}
function review(){let wrong=ITEMS.filter(i=>needsReview(i.id)),fav=ITEMS.filter(i=>state.favorites.includes(i.id));app.innerHTML=`<section class="intro"><h1>Повторение</h1><p>Возвращайся к тому, что сложнее запомнить.</p></section><section class="hero"><span class="eyebrow">РАБОТА НАД ОШИБКАМИ</span><h2>${wrong.length?wrong.length+" фраз для повторения":"Пока нет ошибок"}</h2><p>${wrong.length?"Повтори фразы, в которых ошибалась.":"Ошибки появятся здесь после уроков."}</p><button class="primary" data-start="${wrong.length?"mistakes":"all"}">${wrong.length?"Повторить ошибки":"Начать смешанный урок"}</button></section><div class="empty"><div class="big">⭐</div><h2>Избранное</h2><p>${fav.length} фраз отмечено в словаре.</p><button class="secondary wide" ${fav.length?"data-start='favorites'":"data-go='words'"}>${fav.length?"Тренировать избранное":"Открыть словарь"}</button></div>`}
function stats(){let n=ITEMS.filter(i=>learned(i.id)).length;app.innerHTML=`<section class="intro"><h1>Твой прогресс</h1><p>Сохраняется на этом устройстве.</p></section><div class="metrics"><div class="metric"><b>⚡ ${state.xp}</b><small>Очки опыта</small></div><div class="metric"><b>🔥 ${state.streak}</b><small>Дней подряд</small></div><div class="metric"><b>${state.lessons}</b><small>Уроков завершено</small></div><div class="metric"><b>${state.total?Math.round(state.correct/state.total*100):0}%</b><small>Правильные ответы</small></div></div><div class="empty"><h2>${n} из ${ITEMS.length} освоено</h2><p>Фраза считается освоенной после двух правильных ответов, если их не меньше, чем ошибок.</p><div class="mini-track" style="--tc:#168777"><i style="width:${100*n/ITEMS.length}%"></i></div></div><section class="info"><h3>Активный французский</h3><p>${state.activeTotal?state.activeCorrect+" из "+state.activeTotal+" ответов верно с версии 8.":"Начни тренировку русский → французский, чтобы увидеть статистику активного вспоминания."}</p></section>${installCard(true)}`}



const DIRECTIONS=[
{id:"active",title:"Русский → французский",desc:"Вспоминаю слова и строю фразы",icon:"🇫🇷"},
{id:"passive",title:"Французский → русский",desc:"Понимаю прочитанное и услышанное",icon:"🇷🇺"},
{id:"visual",title:"Образ → французский",desc:"Называю то, что вижу, без русского",icon:"▧"}
];
const MODES=[
{id:"mixed",title:"Смешанная",desc:"Слова, фразы и сборка предложений",icon:"✦",directions:["active","passive"]},
{id:"words",title:"Отдельные слова",desc:"Вспоминай короткие словарные сочетания",icon:"Aa",directions:["active","passive"]},
{id:"phrases",title:"Фразы и конструкции",desc:"Выбирай перевод целой фразы",icon:"💬",directions:["active","passive"]},
{id:"build-fr",title:"Собрать по-французски",desc:"Составляй фразу из слов",icon:"FR",directions:["active"]},
{id:"build-ru",title:"Собрать по-русски",desc:"Собирай русский перевод",icon:"RU",directions:["passive"]},
{id:"write",title:"Вспомнить без вариантов",desc:"Введи французское слово по памяти",icon:"✎",directions:["active"]},
{id:"listen",title:"Аудирование",desc:"Слушай или используй транскрипцию",icon:"♫",directions:["passive"]},
{id:"visual",title:"Фото и слова",desc:"Выбирай французское название изображения",icon:"▧",directions:["visual"]},
{id:"visual-write",title:"Назвать самостоятельно",desc:"Вспоминай и вводи французское название",icon:"✎",directions:["visual"]}
];
const isLexical=i=>!i.grammar&&(!/[.…?!]$/.test(i.fr.trim())||/^[^ ]+\s*\?$/.test(i.fr.trim()));
const isSentence=i=>!isLexical(i)&&!i.fr.includes("…")&&/[.!?]$/.test(i.fr.trim())&&i.fr.trim().split(/\s+/).length>=3&&i.ru.trim().split(/\s+/).length>=3;
const canWrite=i=>isLexical(i)&&!i.fr.includes("/")&&!i.fr.includes("…");
function poolFor(topic,kind){
 let list=topic==="all"?ITEMS:ITEMS.filter(i=>i.topic===topic);
 if(kind==="words")return list.filter(isLexical);
 if(kind==="phrases")return list.filter(i=>!isLexical(i));
 if(kind==="build-fr"||kind==="build-ru")return list.filter(isSentence);
 if(kind==="write")return list.filter(canWrite);
 if(kind==="visual"||kind==="visual-write")return list.filter(i=>VISUALS.has(i.id));
 return list;
}
function modePage(){
 const dir=DIRECTIONS.some(d=>d.id===state.direction)?state.direction:"active";
 const modes=MODES.filter(m=>m.directions.includes(dir));
 const topics=dir==="visual"?TOPICS.filter(t=>poolFor(t.id,"visual").length):TOPICS;
 if(modeTopic!=="all"&&!topics.some(t=>t.id===modeTopic))modeTopic="all";
 app.innerHTML=`<section class="intro mode-intro"><button class="secondary back-btn" data-go="home">К урокам</button><h1>Тренировка</h1></section><h2 class="direction-label">Направление</h2><div class="direction-grid">${DIRECTIONS.map(d=>`<button class="direction-card ${dir===d.id?"active":""}" data-direction="${d.id}" aria-pressed="${dir===d.id}"><span class="direction-icon">${d.icon}</span><span><b>${d.title}</b><small>${d.desc}</small></span><span class="direction-check" aria-hidden="true">${dir===d.id?"✓":""}</span></button>`).join("")}</div><div class="mode-topic"><label for="mode-topic">Тема урока</label><select id="mode-topic">${[["all","Все темы"],...topics.map(t=>[t.id,t.name])].map(([id,title])=>`<option value="${id}" ${modeTopic===id?"selected":""}>${escape(title)}</option>`).join("")}</select></div><h2 class="direction-label">Как тренируемся?</h2>${dir==="active"?'<button class="secondary wide metro-launch" data-go="smalltalk">↔ Связанный разговор · тихий режим</button>':""}<div class="mode-grid">${modes.map(m=>{let count=poolFor(modeTopic,m.id).length;return `<button class="mode-card mode-launch" data-mode="${m.id}" ${count?"":"disabled"}><span class="mode-icon">${m.icon}</span><div><h3>${m.title}</h3><p>${m.desc}</p><small>${count} позиций</small></div><span class="mode-start">${count?"Начать · "+Math.min(count,5)*2:"Нет заданий"}</span></button>`}).join("")}</div>`;
}
function photoFor(item){
 let n=VISUALS.get(item.id);
 return n===undefined?"":`<div class="visual-photo" role="img" aria-label="Изображение для задания" style="--photo-x:${n%4*100/3}%;--photo-y:${Math.floor(n/4)*100/3}%"></div>`;
}
function dailyIndex(){let n=DAILY.findIndex((_,n)=>!state.dailyDone.includes(n+1));return n===-1?DAILY.length:n}
function dailyHero(){
 let n=dailyIndex(),done=n===DAILY.length;
 return `<section class="hero daily-hero"><span class="eyebrow">ЕЖЕДНЕВНАЯ ПРАКТИКА · ${state.dailyDone.length}/30</span><h2>Пять минут французского</h2><p>${done?"30 занятий пройдено. Повторяй и продолжай говорить.":"День "+(n+1)+" · "+DAILY[n][0]}</p><div class="daily-progress" aria-label="Прогресс курса"><span style="width:${state.dailyDone.length/30*100}%"></span></div><button class="primary" data-daily-start="${done?29:n}">${done?"Повторить финал":"Начать пятиминутку"}</button><button class="daily-plan-link" data-go="daily">План на 30 дней</button></section>`;
}
function dailyPage(){
 let n=dailyIndex(),weeks=[["1–7","Начинаю говорить"],["8–14","Место, пейзаж и причины"],["15–21","Чувства, память и мысли"],["22–30","Искусство и разговор о проекте"]];
 app.innerHTML=`<section class="intro"><button class="secondary back-btn" data-go="home">К урокам</button><h1>30 дней французского</h1><p>Цель — научиться говорить простыми фразами о себе, искусстве и проекте. Это ориентир, а не гарантия свободного владения языком. Только настоящее время.</p></section><section class="rule-card daily-overview"><h2>${state.dailyDone.length} из 30 занятий</h2><div class="daily-progress"><span style="width:${state.dailyDone.length/30*100}%"></span></div><p>Каждый день: 5 слов и фраз, затем 5 заданий на закрепление и одна короткая реплика с подсказками. Желательно одно занятие в день, но можно повторять пройденное.</p></section>${weeks.map(([range,title],w)=>{let from=[0,7,14,21][w],to=[7,14,21,30][w];return `<section class="daily-week"><h2>${title}</h2><p>Дни ${range}</p><div class="daily-list">${DAILY.slice(from,to).map((d,j)=>{let ix=from+j,done=state.dailyDone.includes(ix+1),open=ix<=n;return `<button class="daily-row ${ix===n?"current":""}" data-daily-start="${ix}" ${open?"":"disabled"}><span class="daily-num">${done?"✓":ix+1}</span><b>${escape(d[0])}</b><span>${done?"Повторить":ix===n?"Начать":"🔒"}</span></button>`}).join("")}</div></section>`}).join("")}`;
}
function dailyPool(n){
 let topics=DAILY[n][1],own=ITEMS.filter(i=>topics.includes(i.topic)),older=[n-1,n-3,n-7].filter(v=>v>=0).flatMap(v=>state.dailyScores[v+1]?.ids||[]);
 let prior=older.map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);
 let priority=i=>saved(i.id).wrong>saved(i.id).right?-2:learned(i.id)?1:0;
 const choose=a=>shuffle(a).sort((a,b)=>priority(a)-priority(b));
 let selected=[],seen=new Set();const add=(a,count)=>{for(const i of a){if(count<=0)break;if(seen.has(i.id))continue;selected.push(i);seen.add(i.id);count--}};
 // Alternate short retrieval and complete utterances; keep earlier items for spaced repetition.
 if(n===10)add(choose(own.filter(i=>VISUALS.has(i.id))),2);
 add(choose(own.filter(isSentence)),n===10?1:2);
 add(choose(own.filter(isLexical)),n===10?1:2);
 add(choose(prior),1);
 add(choose(own),5-selected.length);
 return shuffle(selected);
}
function startDaily(n){
 n=Number(n);if(!Number.isInteger(n)||n<0||n>=DAILY.length||n>dailyIndex())return;
 dailyDay=n;dailyModel=false;
 let selected=dailyPool(n);
 session={topic:"daily",group:null,mode:null,daily:n,qs:[...twoRounds(selected,(i,k)=>makeQuestion(i,k,false,n===10&&VISUALS.has(i.id)?"visual":"mixed","active")),dailyFinal(n)],index:0,correct:0,earned:0};
 document.body.classList.add("lesson-body");drawQuestion();window.scrollTo(0,0);
}
function completeDaily(){
 if(!session||session.daily===undefined||session.completed)return;session.completed=true;let n=session.daily;
 if(!state.dailyDone.includes(n+1)){state.dailyDone.push(n+1);state.dailyDone.sort((a,b)=>a-b)}
 state.dailyScores[n+1]={correct:session.correct,total:session.qs.length,ids:session.qs.filter(q=>q.round===1).map(q=>q.item.id)};
 state.lessons++;persist();finish();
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
function unitIntro(id){let g=GRAMMAR.find(g=>g.id===id);if(!g)return;app.innerHTML=`<section class="intro"><button class="secondary back-btn" data-go="${g.group}">К грамматике</button><h1>${escape(g.title)}</h1></section><article class="rule-card"><h2>Как это работает</h2><p>${escape(g.rule)}</p><div class="formula">${escape(g.formula)}</div><h3>Примеры</h3>${g.models.map(([fr,ru])=>`<div class="model"><b lang="fr">${escape(fr)}</b><p>${escape(ru)}</p></div>`).join("")}</article><button class="primary wide" data-start="${g.id}">Тренироваться · два круга</button>`;}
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
function makeQuestion(item,idx,forced=false,kind="mixed",dir=state.direction){
 let direction=forced||kind==="build-fr"?"fr":kind==="build-ru"||dir==="passive"?"ru":"fr";
 let type=direction==="fr"?"ru2fr":"fr2ru";
 if(forced||kind==="build-fr"||kind==="build-ru")type="build";
 else if(kind==="listen")type="listen";
 else if(kind==="write")type="write";
 else if(kind==="visual"||kind==="visual-write")type=kind==="visual"?"visual":"visual-write";
 else if(kind==="mixed"){
  if(direction==="fr"){if(isSentence(item)&&idx%3!==1)type="build";}
  else if(idx%4===2&&isSentence(item))type="build";else if(idx%4===3)type="listen";
 }
 let target=direction==="ru"?item.ru:item.fr,expectedTokens=tokenize(target),tokens=[...expectedTokens],gap=forced&&idx%2===1?gapFor(item):null;
 if(gap)type="gap";
 if(type==="build"&&(!forced&&!isSentence(item)||expectedTokens.length<2))type=direction==="fr"?"ru2fr":"fr2ru";
 let q={item,type,direction,tokens,expectedTokens,answer:[],chosen:null,checked:false,correct:false,showPron:false,revealFr:false,typed:""};
 if(type==="gap"){q.prompt=gap.prompt;q.correctChoice="gap-"+gap.choices.indexOf(gap.answer);q.options=shuffle(gap.choices.map((v,n)=>({id:"gap-"+n,label:v})))}
 else if(type==="build"){
  // A few unrelated alternatives encourage both lexical recall and word order.
  if(!forced){
    let distractorPool=shuffle(ITEMS.filter(i=>i.id!==item.id&&isLexical(i))).flatMap(i=>tokenize(direction==="ru"?i.ru:i.fr));
    let blocked=new Set(expectedTokens.map(normalized));
    for(let t of distractorPool){if(t.length<3||t.includes("/")||blocked.has(normalized(t)))continue;tokens.push(t);blocked.add(normalized(t));if(tokens.length>=expectedTokens.length+3)break}
  }
  q.bank=shuffle(tokens.map((t,i)=>({t,i})));if(q.bank.every((v,i)=>v.i===i))q.bank.reverse();
 }else if(type!=="write"&&type!=="visual-write"){
 let key=(type==="ru2fr"||type==="visual")?"fr":"ru",pool=shuffle(ITEMS.filter(i=>i.id!==item.id&&i[key]!==item[key]&&i.topic===item.topic&&((kind==="words")?isLexical(i):kind==="phrases"?!isLexical(i):true)));
 let fallback=shuffle(ITEMS.filter(i=>type==="visual"?VISUALS.has(i.id):kind==="words"?isLexical(i):kind==="phrases"?!isLexical(i):true)),unique=[item];if(type==="visual")pool=shuffle(ITEMS.filter(i=>i.id!==item.id&&VISUALS.has(i.id)));
 for(let i of [...pool,...fallback]){if(unique.length===4)break;if(!unique.some(x=>x[key]===i[key]||x.fr===i.fr||x.ru===i.ru))unique.push(i)}q.options=shuffle(unique)
 }
 return q
}
function start(topic,kind=null){
 let unit=GRAMMAR.find(g=>g.id===topic),mix=topic==="question-mix"||topic==="sentence-mix",forced=!!unit||mix;
 let pool=kind?poolFor(topic,kind):unit?ITEMS.filter(i=>i.grammar===unit.id):mix?ITEMS.filter(i=>GRAMMAR.some(g=>g.id===i.grammar&&g.group===(topic==="question-mix"?"question":"sentence"))):topic==="all"?ITEMS:topic==="mistakes"?ITEMS.filter(i=>needsReview(i.id)):topic==="favorites"?ITEMS.filter(i=>state.favorites.includes(i.id)):ITEMS.filter(i=>i.topic===topic);
 if(!pool.length){toast("Нет фраз для тренировки");return}
 let selected=shuffle(pool).sort((a,b)=>{let rank=i=>saved(i.id).wrong>saved(i.id).right?-1:learned(i.id)?1:0;return rank(a)-rank(b)}).slice(0,5);
 session={topic,group:unit?.group||(mix?topic.split("-")[0]:null),mode:kind,qs:twoRounds(selected,(i,n)=>makeQuestion(i,n,forced,kind||"mixed",kind==="build-ru"||kind==="listen"?"passive":kind==="visual"||kind==="visual-write"?"visual":kind==="build-fr"||kind==="write"?"active":state.direction==="passive"?"passive":"active")),index:0,correct:0,earned:0};document.body.classList.add("lesson-body");drawQuestion();window.scrollTo(0,0)}
function smalltalkMenu(){
 app.innerHTML=`<section class="intro"><button class="secondary back-btn" data-go="home">К урокам</button><h1>Le petit dialogue</h1><p>Собирай ответы из слов и веди короткий разговор. Никакого микрофона и клавиатуры. Перевод вопроса можно открыть в любой момент.</p></section><div class="smalltalk-list">${SMALLTALK.map(d=>`<button class="mode-card metro-dialog" data-smalltalk="${d.id}"><span class="mode-icon">↔</span><div><h3>${escape(d.title)}</h3><p>${escape(d.desc)}</p></div><span class="mode-start">8 заданий</span></button>`).join("")}</div>`;
}
function startSmalltalk(id){
 const d=SMALLTALK.find(x=>x.id===id);if(!d)return;
 const items=d.turns.map((t,n)=>({id:"dialog-"+d.id+"-"+n,topic:d.topic,fr:t[3],ru:t[2],pron:t[4]}));
 const first=items.map((i,n)=>({...makeQuestion(i,n,false,"build-fr","active"),round:1,partner:d.turns[n],dialogIndex:n}));
 session={topic:"smalltalk",group:null,mode:null,dialog:d,qs:[...first,...first.map(reinforceQuestion)],index:0,correct:0,earned:0};
 document.body.classList.add("lesson-body");drawQuestion();window.scrollTo(0,0);
}
function dialoguePanel(q){
 if(!session.dialog||!q.partner)return "";
 const turns=session.dialog.turns;
 const history=turns.slice(0,q.dialogIndex);
 return `<section class="dialog-panel">${history.length?`<details class="dialog-history"><summary>Предыдущие реплики · ${history.length}</summary>${history.map(t=>`<p class="dialog-other" lang="fr">${escape(t[0])}</p><p class="dialog-you" lang="fr">${escape(t[3])}</p>`).join("")}</details>`:""}<p class="dialog-speaker">СОБЕСЕДНИК</p><p class="dialog-other" lang="fr">${escape(q.partner[0])}</p><details class="dialog-translation"><summary>Перевод вопроса</summary><p>${escape(q.partner[1])}</p></details></section>`;
}
function dialogueReview(){
 if(!session.dialog)return "";
 return `<section class="dialog-panel dialog-review"><h2>Твой разговор целиком</h2>${session.dialog.turns.map(t=>`<p class="dialog-other" lang="fr">${escape(t[0])}</p><p class="dialog-you" lang="fr">${escape(t[3])}<small>${escape(t[2])}</small></p>`).join("")}</section>`;
}
function questionInfo(q){
 const i=q.item,context=q.context||exactContext(i)||{fr:i.fr,ru:i.ru,pron:i.pron};
 const focus=q.focus||(EXAMPLES.has(i.id)?lexicalFocus(i,context):sentenceFocus(i));
 return {context,focus,verb:focus.verb};
}
function recallOptions(q,answer,distractors){
 let vals=[answer];for(let value of distractors){if(value&&value.trim()&&!vals.some(v=>foldFR(v)===foldFR(value)))vals.push(value);if(vals.length>=4)break}
 q.correctChoice="recall-0";q.options=shuffle(vals.map((label,n)=>({label,id:"recall-"+n})));q.answerLabel=answer;return q;
}
function reinforceQuestion(base){
 const i=base.item,info=questionInfo(base),{context,focus,verb}=info,lexical=EXAMPLES.has(i.id),passive=base.direction==="ru"||base.type==="listen";
 const q={item:i,context,focus,round:2,type:"recall",direction:passive?"ru":"fr",checked:false,correct:false,chosen:null,showPron:false};
 if(passive){
  if(verb){q.prompt=lexical?verb.je:focus.text;q.heading="Что означает эта форма?";let answer=lexical?verb.jeru:verb.ru;return recallOptions(q,answer,shuffle([...VERBS.values()].filter(v=>v.inf!==verb.inf)).map(v=>lexical?v.jeru:v.ru))}
  if(focus.lex){q.prompt=focus.text;q.heading="Вспомни значение слова";return recallOptions(q,focus.lex.ru,shuffle(ITEMS.filter(x=>EXAMPLES.has(x.id))).map(x=>x.ru))}
  q.prompt=i.fr;q.heading="Вспомни перевод";return recallOptions(q,i.ru,shuffle(ITEMS.filter(x=>x.topic===i.topic&&x.id!==i.id)).map(x=>x.ru).concat(shuffle(ITEMS).map(x=>x.ru)));
 }
 if(lexical&&VERBS.has(i.fr)){
  q.heading="Теперь скажи от первого лица";q.promptRu=verb.jeru;q.pronFr=verb.je;q.pronText=verb.pron;
  return recallOptions(q,verb.je,(verb.inf==="trouver"||verb.inf==="chercher"?[VERBS.get(verb.inf==="trouver"?"chercher":"trouver").je]:[]).concat(shuffle([...VERBS.values()].filter(v=>v.inf!==verb.inf)).map(v=>v.je)));
 }
 q.heading=base.isFinal?"Заверши реплику":"Вставь ключевое слово";
 q.promptRu=context.ru;q.prompt=context.fr.slice(0,focus.start)+"___"+context.fr.slice(focus.end);
 let pool=shuffle(ITEMS.filter(x=>EXAMPLES.has(x.id)&&x.topic===i.topic&&x.id!==i.id)).concat(shuffle(ITEMS.filter(x=>EXAMPLES.has(x.id)&&x.id!==i.id)));
 const trimArt=x=>x.replace(/^(?:le |la |les |un |une |l[’'])/i,"");
 let distractors=verb?shuffle([...verb.forms,...[...VERBS.values()].filter(v=>v.inf!==verb.inf).slice(0,25).map(v=>v.forms[0])]):pool.map(x=>/^(le |la |les |un |une |l[’'])/i.test(focus.text)?x.fr:trimArt(x.fr));
 return recallOptions(q,focus.text,distractors);
}
function twoRounds(items,make){
 const first=items.map((i,n)=>({...make(i,n),round:1}));
 return [...first,...first.map(reinforceQuestion)];
}
function dailyFinal(n){
 let d=DAILY[n],i={id:"daily-final-"+n,topic:d[1][0],fr:d[3].match(/^.*?[.!?](?=\s|$)/)?.[0]||d[3],ru:d[4].match(/^.*?[.!?](?=\s|$)/)?.[0]||d[4],pron:DAILY_PRON[n].split(/(?<=[.!?])\s/)[0]};
 let q=reinforceQuestion({item:i,direction:"fr",isFinal:true});
 q.round=3;q.isFinal=true;q.heading="Заверши реплику";return q;
}
function drawQuestion(){
 const q=session.qs[session.index],i=q.item,build=q.type==="build",gap=q.type==="gap",recall=q.type==="recall",special=gap||recall,grammar=GRAMMAR.find(g=>g.id===i.grammar),buildRu=build&&q.direction==="ru",visual=q.type==="visual"||q.type==="visual-write",writing=q.type==="write"||q.type==="visual-write",isListening=q.type==="listen",active=q.direction==="fr"&&!isListening,info=questionInfo(q);
 let heading=q.partner?"Твоя реплика":recall?q.heading:({fr2ru:"Выбери перевод",ru2fr:"Как сказать по-французски?",build:buildRu?"Собери перевод по-русски":"Собери фразу по-французски",gap:"Вставь пропущенную часть",listen:state.silent?"Прочитай транскрипцию":"Послушай и выбери перевод",visual:"Что на фотографии?",write:"Вспомни по-французски","visual-write":"Назови по-французски"})[q.type];
 let prompt=recall?q.promptRu||q.prompt:isListening?q.revealFr?i.fr:state.silent?"Как это звучит?":"Фраза скрыта":q.type==="fr2ru"||buildRu?i.fr:i.ru;
 const audio=(kind,label)=>state.silent?"":`<button class="sound compact-audio" data-session-audio="${kind}">${label}</button>`;
 const hintPron=()=>pronunciationBox(q.pronFr||i.fr,q.pronText||i.pron);
 let canAnswer=writing?q.typed.trim():build?q.answer.length:q.chosen;
 let feedback="";
 if(q.checked){
  const {context,verb,focus}=info,showContext=EXAMPLES.has(i.id)||recall||i.fr!==context.fr;
  const distinction=(verb?.inf==="trouver"||verb?.inf==="chercher")?' <p class="contrast"><b>chercher</b> — искать (процесс); <b>trouver</b> — найти / находить (результат).</p>':"";
  feedback=`<section class="feedback ${q.correct?"":"bad"}"><b>${q.correct?"Bien joué ! Правильно!":"Не совсем. Запомни:"}</b><div class="feedback-pair"><strong lang="fr">${escape(recall?q.answerLabel:i.fr)}</strong><p>${escape(recall&&q.direction==="ru"?q.prompt:i.ru)}</p></div>${verb?`<div class="recall-form"><small>ГЛАГОЛ · НАСТОЯЩЕЕ ВРЕМЯ</small><p><b lang="fr">${escape(verb.inf)}</b> — ${escape(verb.ru)}</p><p><b lang="fr">${escape(verb.je)}</b> — ${escape(verb.jeru)}</p><span class="pron">${escape(verb.pron)}</span> ${audio("form","🔊")}</div>${distinction}`:""}${showContext?`<div class="context-example"><small>В ЖИВОЙ ФРАЗЕ</small><p lang="fr"><b>${escape(context.fr)}</b></p><p>${escape(context.ru)}</p>${audio("context","🔊 Фраза")}</div>`:""}${!showContext?audio("word","🔊 Слушать"):""} <button class="sound hint-button" data-pron>${q.showPron?"Скрыть звучание":"Как звучит?"}</button>${q.showPron?hintPron()+(context.pron&&context.fr!==i.fr?pronunciationBox(context.fr,context.pron):""):""}</section>`;
 }
 app.innerHTML=`<div class="lesson"><div class="lesson-head"><button class="iconbtn" data-exit aria-label="Выйти из урока">×</button><div class="track" role="progressbar" aria-valuenow="${session.index+(q.checked?1:0)}" aria-valuemin="0" aria-valuemax="${session.qs.length}"><div style="width:${100*(session.index+(q.checked?1:0))/session.qs.length}%"></div></div><span class="counter">${session.index+1}/${session.qs.length}</span><button class="silent-toggle ${state.silent?"active":""}" data-silent aria-pressed="${state.silent}">${state.silent?"🔇 Без звука":"🔈 Звук"}</button></div><div class="round-label">${q.isFinal?"ФИНАЛЬНАЯ РЕПЛИКА":q.round===2?"КРУГ 2 · ЗАКРЕПЛЕНИЕ":"КРУГ 1 · ЗНАКОМСТВО"}</div><h1>${heading}</h1>${dialoguePanel(q)}${q.checked?feedback:`<section class="exercise"><div class="topic-label"><span class="topic-kicker">Тема урока:</span><span class="topic-name">${escape(session.dialog?.title||TOPICS.find(t=>t.id===i.topic)?.name||"Реплика")}</span></div>${visual?photoFor(i):`<h2>${escape(prompt||"")}</h2>`}${gap||recall&&q.promptRu&&q.prompt?`<div class="gap-prompt" lang="fr">${escape(q.prompt)}</div>`:""}<div class="exercise-tools">${!active&&!recall?audio("word","🔊 Слушать")+audio("slow","Медленно"):""}${recall&&!active?audio("focus","🔊 Слушать"):""}${isListening?`<button class="sound hint-button" data-reveal-fr>${q.revealFr?"Скрыть текст":"Показать текст"}</button>`:""}<button class="sound hint-button" data-pron aria-pressed="${q.showPron}">${q.showPron?"Скрыть звучание":"Как звучит?"}</button></div>${q.showPron||isListening&&state.silent?hintPron():""}</section>${grammar?`<details class="quick-rule"><summary>Короткое правило</summary><p>${escape(grammar.rule)}</p><div class="formula-mini">${escape(grammar.formula)}</div></details>`:""}${writing?`<div class="write-box"><label for="write-answer">Французский ответ</label><input id="write-answer" autocomplete="off" autocapitalize="off" spellcheck="false" lang="fr" value="${escape(q.typed)}" placeholder="Напиши по памяти…"><p>Акценты не обязательны.</p></div>`:build?`<div class="answer" aria-label="Твой ответ">${q.answer.length?q.answer.map(n=>`<button class="tile selected" data-remove="${n}">${escape(q.tokens[n])}</button>`).join(""):'<p>Нажимай на нужные слова ниже</p>'}</div><div class="bank">${q.bank.map(b=>`<button class="tile ${q.answer.includes(b.i)?"used":""}" data-tile="${b.i}" ${q.answer.includes(b.i)?"disabled":""}>${escape(b.t)}</button>`).join("")}</div>`:`<div class="options">${q.options.map(o=>`<button class="choice ${q.chosen===o.id?"selected":""}" data-choice="${o.id}">${escape(special?o.label:q.type==="ru2fr"||q.type==="visual"?o.fr:o.ru)}${q.chosen===o.id?'<span class="choice-confirm">✓</span>':""}</button>`).join("")}</div>`}`}<div class="bottom-actions"><button class="primary wide" ${q.checked?"data-next":"data-check"} ${!q.checked&&!canAnswer?"disabled":""}>${q.checked?(session.index===session.qs.length-1?"Завершить":"Продолжить"):"Проверить"}</button></div></div>`;
}

function normalizeWritten(v){return v.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’‘`]/g,"'").replace(/[.!?…;,]/g,"").replace(/\s*'\s*/g,"'").replace(/\s+/g," ").trim()}
function check(){let q=session.qs[session.index];if(!q||q.checked)return;const writing=q.type==="write"||q.type==="visual-write";if(writing&&!q.typed.trim())return;q.correct=writing?normalizeWritten(q.typed)===normalizeWritten(q.item.fr):q.type==="build"?normalized(q.answer.map(n=>q.tokens[n]).join(" "))===normalized(q.expectedTokens.join(" ")):(["gap","recall"].includes(q.type)?q.chosen===q.correctChoice:q.chosen===q.item.id);q.checked=true;q.showPron=false;state.total++;if(["ru2fr","write","visual","visual-write"].includes(q.type)||["build","recall","gap"].includes(q.type)&&q.direction==="fr"){state.activeTotal++;if(q.correct)state.activeCorrect++}let bucket=q.round===2?state.reinforced:state.items;let s=(q.isFinal||session.dialog)?{right:0,wrong:0}:bucket[q.item.id]||(bucket[q.item.id]={right:0,wrong:0});if(q.correct){s.right++;state.correct++;state.xp+=10;session.correct++;session.earned+=10}else s.wrong++;touchDay();persist();drawQuestion();window.scrollTo(0,0)}
function next(){if(!session.qs[session.index]?.checked)return;if(++session.index>=session.qs.length){if(session.daily!==undefined){completeDaily();return}state.lessons++;persist();finish()}else{drawQuestion();window.scrollTo(0,0)}}
function finish(){app.innerHTML=`<div class="lesson finish"><div class="big">🎉</div><h1>Bravo !</h1><p>${session.daily!==undefined?"Пятиминутка "+(session.daily+1)+" завершена.":session.dialog?"Разговор завершён.":"Урок завершён."}</p><div class="metrics"><div class="metric"><b>+${session.earned}</b><small>XP</small></div><div class="metric"><b>${session.correct}/${session.qs.length}</b><small>Верных ответов</small></div></div>${dialogueReview()}<button class="primary wide" data-go="${session.dialog?"smalltalk":session.daily!==undefined?"home":session.group||(session.mode?"modes":"home")}">${session.dialog?"К диалогам":session.daily!==undefined?"К пятиминуткам":session.group?"К грамматике":session.mode?"К режимам":"К урокам"}</button><button class="secondary wide" data-go="review">Повторить ошибки</button></div>`}
document.addEventListener("click",e=>{let b=e.target.closest("button");if(!b||b.disabled)return;let d=b.dataset;
if(d.nav)navigate(d.nav);else if(d.go)navigate(d.go);else if(d.modeTopic){modeTopic=d.modeTopic;modeKind="mixed";navigate("modes")}else if(d.direction){state.direction=d.direction;persist();modePage()}else if(d.mode){modeKind=d.mode;start(modeTopic,modeKind)}else if(d.dailyStart!==undefined)startDaily(d.dailyStart);else if(d.smalltalk)startSmalltalk(d.smalltalk);else if(d.unit)unitIntro(d.unit);else if(d.start)start(d.start);else if(d.talkSpeak){speak(TALK[talkIndex][d.talkSpeak][0])}else if(d.talkHint!==undefined){talkHint=!talkHint;talkPage()}else if(d.talkModel!==undefined){talkModel=!talkModel;talkPage()}else if(d.talkNext!==undefined||d.talkPrev!==undefined){talkIndex=d.talkNext!==undefined?(talkIndex+1)%TALK.length:Math.max(0,talkIndex-1);talkModel=false;talkHint=false;talkPage();window.scrollTo(0,0)}else if(d.sessionAudio&&session){let q=session.qs[session.index],info=questionInfo(q);let value=d.sessionAudio==="context"?info.context.fr:d.sessionAudio==="form"?info.verb?.je:d.sessionAudio==="focus"?q.prompt:q.item.fr;if(value)speak(value,d.sessionAudio==="slow")}else if(d.speak||d.slow){let i=ITEMS.find(i=>i.id===(d.speak||d.slow));if(i)speak(i.fr,!!d.slow)}
else if(d.filter){filter=d.filter;words()}else if(d.fav){if(state.favorites.includes(d.fav))state.favorites=state.favorites.filter(x=>x!==d.fav);else state.favorites.push(d.fav);persist();renderWords()}
else if(d.exit!==undefined){if(confirm("Выйти из урока? Проверенные ответы сохранятся."))navigate(session?.dialog?"smalltalk":session?.daily!==undefined?"daily":session?.group||(session?.mode?"modes":"home"))}
else if(d.silent!==undefined&&session){state.silent=!state.silent;if(state.silent&&"speechSynthesis" in window)speechSynthesis.cancel();persist();drawQuestion()}
else if(d.revealFr!==undefined&&session){let q=session.qs[session.index];q.revealFr=!q.revealFr;drawQuestion()}
else if(d.pron!==undefined&&session){let q=session.qs[session.index];q.showPron=!q.showPron;drawQuestion()}
else if(d.choice&&session){session.qs[session.index].chosen=d.choice;drawQuestion()}
else if(d.tile!==undefined&&session){session.qs[session.index].answer.push(Number(d.tile));drawQuestion()}
else if(d.remove!==undefined&&session){let q=session.qs[session.index];q.answer=q.answer.filter(n=>n!==Number(d.remove));drawQuestion()}
else if(d.check!==undefined)check();else if(d.next!==undefined)next();else if(d.installDismiss!==undefined){state.installDismissed=true;installHelp=false;persist();refreshInstallUI()}else if(d.install!==undefined)requestInstall()});
document.addEventListener("change",e=>{if(e.target.id==="mode-topic"){modeTopic=e.target.value;if(!poolFor(modeTopic,modeKind).length)modeKind="mixed";modePage()}});
document.addEventListener("input",e=>{if(e.target.id==="search"){query=e.target.value;renderWords()}else if(e.target.id==="write-answer"&&session){let q=session.qs[session.index];if(q&&!q.checked){q.typed=e.target.value;let check=el("[data-check]");if(check)check.disabled=!q.typed.trim()}}});
document.addEventListener("keydown",e=>{if(e.target.id==="write-answer"&&e.key==="Enter"&&session){e.preventDefault();check()}});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;refreshInstallUI()});
window.addEventListener("appinstalled",()=>{installedThisSession=true;installEvent=null;installHelp=false;state.installDismissed=true;persist();refreshInstallUI()});
standaloneQuery?.addEventListener?.("change",refreshInstallUI);
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
persist();home();
