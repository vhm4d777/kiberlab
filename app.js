const $=s=>document.querySelector(s)
const icons={
learn:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
chart:'M4 20v-7m7 7V5m7 15V9',menu:'M3 6h18M3 12h18M3 18h18',
panel:'M3 3h18v18H3zM10 3v18',down:'M5 9l7 7 7-7',x:'M6 6l12 12M6 18L18 6',
fish:'M18 7v7a7 7 0 0 1-14 0v-4l4 4M15 4a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
key:'M10 11a6 6 0 1 1 4 4l-6 6H3v-5zM16 8h.1',
bug:'M7 12a5 5 0 0 1 10 0v4a5 5 0 0 1-10 0zM9 8V5h6v3M8 3l2 2m6-2-2 2M7 14H3m14 0h4M4 8l3 3m10 0 3-3M4 20l3-3m10 0 3 3M12 15v5',
finger:'M3 11a9 9 0 0 1 18 0v3M4 17l2-6a6 6 0 0 1 12 0l-1 8M7 20l2-9a3 3 0 0 1 6 0l-2 10m-3 0 2-9',
lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
help:'M12 2a10 10 0 1 0 .01 0M9 9a3 3 0 1 1 4 3l-1 2m0 3h.01',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
play:'M6 4v16l13-8z',circle:'M12 3a9 9 0 1 0 .01 0',check:'M4 12l5 5L20 6',
mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m-5 0 5-5',sound:'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)))
const second=new URLSearchParams(location.search).get('topic')==='2'
const topic=second?'Пароли':'Фишинг'
if(second){
 document.title='Безопасность паролей и защита аккаунтов · CyberLab'
 $('meta[name=description]').content='Пароли, двухфакторная защита и ключи доступа. Видеоурок и тест.'
 document.body.classList.add('keys')
 const first=$('[data-action=first]'),next=$('[data-action=second]')
 first.classList.remove('active');first.removeAttribute('aria-current')
 next.classList.add('active');next.setAttribute('aria-current','true')
 $('.meta .lesson').innerHTML='<span class="slashes" aria-hidden="true"></span>Тема 02'
 $('#title').innerHTML='Безопасность паролей<br>и защита аккаунтов'
 $('.hero p').textContent='Помогите Максу защитить игровой профиль и почту. Посмотрите урок и ответьте на 10 вопросов.'
}
const quiz=second?passwords:[
['Что такое фишинг?','Зачем незнакомец выдавал себя за друга Макса?',['Чтобы проверить скорость сети','Чтобы обманом получить личные данные','Чтобы обновить приложение'],1,'При фишинге злоумышленник выдаёт себя за того, кому вы доверяете, и пытается выманить данные.'],
['Письмо от банка','В письме грозят заблокировать карту через 10 минут. Как безопасно проверить информацию?',['Нажать на кнопку из письма','Открыть приложение банка самостоятельно','Ответить на письмо и попросить подробности'],1,'Срочность мешает спокойно оценить ситуацию. Проверьте уведомления в приложении банка или позвоните по номеру на карте.'],
['Отправитель','Что помогло Максу заметить подделку в письме с логотипом банка?',['Полный адрес отправителя','Качество логотипа','Обращение по имени'],0,'Имя и логотип легко скопировать. Чужой адрес отправителя стал поводом насторожиться.'],
['Проверка ссылки','Какой адрес Макс нашёл в своей закладке школьного дневника?',['school-login.example','school.example.info','school.example'],2,'В закладке Макса был адрес school.example. Сравнивайте адрес целиком. Знакомое слово в начале ещё не означает, что вы на сайте школы.'],
['Значок замка','Что на самом деле означает замок у адреса сайта?',['Сайт проверен банком','Вложения безопасны','Соединение зашифровано'],2,'Шифрование защищает связь. Мошеннический сайт тоже может использовать защищённое соединение.'],
['Код из СМС','По телефону «служба поддержки» просит назвать код входа из СМС. Что делать?',['Завершить звонок и открыть поддержку в приложении','Назвать код, если собеседник знает вашу фамилию','Назвать только последние цифры кода'],0,'Код входа может дать доступ к аккаунту. Не передавайте его другим людям, даже если они представляются сотрудниками поддержки.'],
['Странный файл','В чате от друга пришло неожиданное вложение «Видео». Как поступил Макс?',['Открыл файл на телефоне','Позвонил другу по знакомому номеру, не открывая файл','Переслал файл в классный чат'],1,'Уточните у отправителя по другому каналу, действительно ли он присылал файл.'],
['Утечка пароля','Вы ввели пароль на поддельной странице. Что сделать в первую очередь?',['Очистить историю браузера','Сразу сменить пароль через официальный сайт или приложение','Дождаться уведомления о чужом входе'],1,'Задайте уникальный пароль, завершите чужие сеансы и включите двухфакторную защиту. Замените этот пароль и в других сервисах, где вы его использовали.'],
['Один пароль','Пароль от взломанного аккаунта подошёл бы и к почте. Что нужно сделать?',['Заменить его везде, где он повторялся, на разные пароли','Изменить только имя почтового ящика','Удалить подозрительное письмо'],0,'Для каждого сервиса нужен отдельный уникальный пароль. Иначе одна утечка угрожает сразу нескольким аккаунтам.'],
['Второй фактор','Что изменилось после включения двухфакторной защиты?',['Можно использовать один пароль везде','Все подозрительные письма исчезли','Для входа нужно дополнительное подтверждение'],2,'Помимо пароля потребуется второй фактор, например код из приложения. Отклоняйте запросы на вход, которые вы не инициировали.']]
let state={answers:{},name:'Ученик',sound:false}
try{Object.assign(state,JSON.parse(localStorage.cyberLabFilm10));if(second)state.answers=JSON.parse(localStorage.cyberKeys||"{}")}catch{}
const modal=$('dialog'),count=()=>Object.keys(state.answers).length,correct=i=>state.answers[i]===quiz[i][3],pending=()=>quiz.findIndex((q,i)=>!(i in state.answers))
let current=0,audio
function render(){
 try{if(second)localStorage.cyberKeys=JSON.stringify(state.answers)
 localStorage.cyberLabFilm10=JSON.stringify({...state,answers:second?JSON.parse(localStorage.cyberLabFilm10||'{}').answers||{}:state.answers})}catch{}
 $('#username').textContent=state.name
 $('#sound').innerHTML=icon(state.sound?'sound':'mute')
 $('#sound').title=state.sound?'Выключить звук':'Включить звук'
 $('#sound').setAttribute('aria-pressed',state.sound)
 $('#completion').innerHTML='Пройдено <strong>'+count()+' из 10</strong>'
 document.querySelectorAll('.meter i').forEach((e,i)=>e.classList.toggle('done',i<count()))
 $('#start').innerHTML=icon(count()===10?'chart':'learn')+(count()===10?'Результат':count()?'Продолжить':'Начать тест')
 $('#cards').innerHTML=quiz.map((q,i)=>{
 const answered=i in state.answers,ok=correct(i),art=[0,2,0,1,3,2,0,3,1,3][i]
 return '<button class="card" data-question="'+i+'" style="--pos:'+(art%2*100)+'% '+(art>1?100:0)+'%;--accent:'+['#bc90ff','#66c6ff','#ff85cd','#57e8cf'][art]+'"><span class="art"></span><span class="info"><span class="mono">Вопрос '+String(i+1).padStart(2,'0')+'</span><strong>'+q[0]+'</strong><span class="status '+(!answered?'':ok?'good':'bad')+'">'+icon(!answered?'circle':ok?'check':'x')+(!answered?'Не пройден':ok?'Верно':'Ошибка')+'</span></span></button>'
 }).join('')
}
function beep(ok){
 if(!state.sound||!window.AudioContext)return
 audio??=new AudioContext()
 const o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=ok?660:240;g.gain.value=.05;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.2)
 o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.21)
}
function btn(action,label){return '<button class="primary" data-action="'+action+'">'+label+'</button>'}
function show(tag,title,body){
 if(!body.includes('<video'))modal.classList.remove('cinema')
 modal.querySelector('video')?.pause()
 modal.innerHTML='<button class="square" aria-label="Закрыть" data-action="close">'+icon('x')+'</button><div class="mono lesson">'+tag+'</div><h2 id="dialog-title" tabindex="-1">'+title+'</h2>'+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('#dialog-title').focus({preventScroll:true})
}
function question(i){
 current=i
 const q=quiz[i],answered=i in state.answers
 show('Вопрос '+(i+1)+' из 10',q[1],q[2].map((a,n)=>{
 const result=!answered?'':q[3]===n?'good':state.answers[i]===n?'bad':''
 return '<button class="choice '+result+'" data-answer="'+n+'" '+(answered?'disabled':'')+'>'+a+(result?icon(result==='good'?'check':'x'):'')+'</button>'
 }).join('')+(answered?'<p role="status"><strong class="'+(correct(i)?'good">Верно!':'bad">Неверно.')+'</strong> '+q[4]+'</p><button class="replay" data-scene="'+i+'">'+icon('play')+'Повторить сцену · '+stamp(i)+'</button>'+btn('start',count()===10?'Посмотреть результат':'Следующий вопрос'):''))
 if(answered)modal.scrollTop=modal.scrollHeight
}
function progress(){
 show(topic,count()===10?'Тест завершён':'Мой прогресс','<p>Пройдено '+count()+' из 10. Верных ответов — '+quiz.filter((q,i)=>correct(i)).length+'.</p>'+quiz.map((q,i)=>'<button class="choice" data-question="'+i+'">'+q[0]+icon(!(i in state.answers)?'circle':correct(i)?'check':'x')+'</button>').join('')+(count()===10?btn('restart','Пройти заново'):btn('start',count()?'Продолжить':'Начать тест')))
}
function menu(open){
 $('#panel').classList.toggle('open',open);$('#shade').hidden=!open
 $('.brand-wrap button').setAttribute('aria-expanded',open)
 if(open){document.body.classList.remove('compact');$('.panel-label .mobile').focus()}
}
function stamp(i){return Math.floor(i*18/60)+':'+String(i*18%60).padStart(2,'0')}
function film(i){
 const single=Number.isInteger(i)
 modal.classList.add('cinema')
 show(single?'Сцена '+(i+1)+' из 10':'Видеоурок · 03:00',single?quiz[i][0]:second?'Защита игрового профиля':'Ночная ловушка','<video controls playsinline preload="metadata" poster="assets/'+(second?'keys':'poster')+'.jpg" src="assets/'+(second?'keys-voice':'lesson-artyom')+'.mp4"></video><div class="film-footer"><span>'+(single?'Сцена с '+stamp(i):'10 сцен по 18 секунд')+'</span>'+btn(single?'back':'start',single?'К разбору':$('#start').textContent)+'</div>')
 const v=$('video')
 if(single){v.currentTime=i*18;v.ontimeupdate=()=>{if(v.currentTime>=(i+1)*18&&!v.paused){v.pause();v.ontimeupdate=null}}}
 v.play().catch(()=>{})
}
modal.addEventListener('close',()=>{modal.classList.remove('cinema');modal.querySelector('video')?.pause()})
const actions={
 first:()=>location.search='',second:()=>location.search='?topic=2',
 film:()=>film(),back:()=>question(current),
 menu:()=>menu($('#shade').hidden),close:()=>modal.close(),home:()=>{modal.close();scrollTo(0,0)},
 collapse:()=>{const c=document.body.classList.toggle('compact');const b=$('.desktop');b.title=c?'Развернуть меню':'Свернуть меню';b.setAttribute('aria-label',b.title)},
 sound:()=>{state.sound=!state.sound;render();beep(true)},progress,
 start:()=>pending()<0?progress():question(pending()),
 restart:()=>show(topic,'Начать заново?','<p>Новая попытка заменит текущие ответы.</p>'+btn('reset','Начать заново')+btn('progress','Отмена')),
 reset:()=>{state.answers={};render();question(0)},
 user:()=>{show('Профиль','Имя ученика','<form><input aria-label="Имя ученика" maxlength="16" required><button class="primary">Сохранить</button></form>');$('input').value=state.name;$('form').onsubmit=e=>{e.preventDefault();state.name=$('input').value.trim()||'Ученик';render();modal.close()}},
 help:()=>show('Помощь','Как пройти тест','<p>Посмотрите трёхминутный урок. Каждая сцена соответствует одному вопросу. Выберите любую карточку или нажмите «Начать тест». Нажмите на один из трёх ответов, чтобы увидеть разбор.</p><p>Ответы сохраняются в этом браузере. Чтобы повторить тест после десятого вопроса, откройте «Мой прогресс» и нажмите «Пройти заново».</p>'+btn('close','Понятно')),
 theory:()=>second?show('Тема 02','Безопасность паролей и защита аккаунтов',quiz.map(([title,,,,body],i)=>'<p><b>'+(i+1)+'. '+title+'</b><br>'+body+'</p>').join('')+'<small><a target="_blank" rel="noopener" href="https://haveibeenpwned.com/">Проверить почту</a> · <a target="_blank" rel="noopener" href="https://fidoalliance.org/passkeys/">Passkeys</a> · <a target="_blank" rel="noopener" href="https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account">Восстановление аккаунта</a></small>'+btn('start',$('#start').textContent)):show('Теория','Что такое фишинг?','<p>Мошенники выдают себя за знакомого человека или организацию, чтобы выманить пароль, код входа или данные карты.</p><p><b>Возьмите паузу.</b> Угроза блокировки или обещание приза часто заставляют действовать в спешке.</p><p><b>Проверьте адрес.</b> Откройте сервис из своей закладки или приложения. Логотип в письме легко скопировать.</p><p><b>Берегите коды.</b> Никому не пересылайте одноразовые коды входа. Если раскрыли пароль, сразу смените его на настоящем сайте.</p><small>Подробнее · <a href="https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams" target="_blank" rel="noopener">Фишинг</a> · <a href="https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it" target="_blank" rel="noopener">Коды входа</a> (FTC, на английском)</small>'+btn('start',$('#start').textContent))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-action]');if(!b)return
 const d=b.dataset
 if(d.action!=='menu'&&!$('#shade').hidden)menu(false)
 if(d.scene!=null)film(+d.scene)
 else if(d.action)actions[d.action]()
 else if(d.question!=null)question(+d.question)
 else if(d.answer!=null&&!(current in state.answers)){state.answers[current]=+d.answer;render();question(current);beep(correct(current))}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
render()
