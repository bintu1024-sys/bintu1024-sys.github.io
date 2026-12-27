'use strict'
const $ = s=>document.querySelector(s)
const icons={
 search:'M20.8 20.8l-5.1-5.1 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
 stars:'M4 16a8 8 0 0 0 15-1A9 9 0 0 1 9 4a8 8 0 0 0-5 12ZM17 3v6m-3-3h6M21 9v3m-1.5-1.5h3',
 moon:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19L19 5',
 shuffle:'M3 6h2c5 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m5-6q2-3 4-3h3m-3-3 3 3-3 3',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 work:'M2 8l10-5 10 5-10 5zM6 10v6q6 5 12 0v-6M22 8v7',
 books:'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 listen:'M3 15v-3a9 9 0 1 1 18 0v3M3 14q0-2 2-2h2v8H5q-2 0-2-2zM21 14q0-2-2-2h-2v8h2q2 0 2-2z',
 music:'M9 17V6l11-3v12M9 17a3.5 2.8 0 1 1-7 1 3.5 2.8 0 1 1 7-1ZM20 15a3.5 2.8 0 1 1-7 1 3.5 2.8 0 1 1 7-1Z',
 life:'M4 19Q0 6 12 6q7 0 9-3Q23 21 6 19M3 22l12-12',
 mind:'M12 21L4 13C-3 5 7-1 12 6 17-1 27 5 20 13Z',
 career:'M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M12 13v2',
 save:'M6 3h12v18l-6-4-6 4z',out:'M6 18 18 6M7 6h11v11',
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
}
function icon(key,solid=false){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(solid?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[key]+'"/></svg>'}
const cats={all:'全部',work:'工作学习',books:'读书',listen:'听书',music:'音乐',life:'人生思考',mind:'积极心理学',career:'职场'}
const sites=[
 ['Maggie Appleton','maggieappleton.com','MaggieAppleton/maggieappleton.com-V2','插画与数字花园','留意她怎样用插画解释抽象概念，以及一条想法怎样从萌芽长成文章。',true],
 ['Anthony Fu','antfu.me','antfu/antfu.me','个人风格','手写签名、留白与背景的微小变化，让技术文章和个人作品放在一起也很自然。'],
 ['Tania Rascia','www.taniarascia.com','taniarascia/taniarascia.com','长期归档','从一篇旧教程出发，试试能否沿着分类和索引找到下一篇。'],
 ['Dan Abramov','overreacted.io','gaearon/overreacted.io','极简写作','看看只靠标题和正文的节奏，怎样把一个技术问题讲成一段对话。'],
 ['Josh W. Comeau','www.joshwcomeau.com','joshwcomeau/blog','互动文章','边读边拖动示例。读者能亲手验证的地方，往往也最容易记住。',true],
 ['Brittany Chiang','v4.brittanychiang.com','bchiang7/v4','作品集','从首屏一路往下，观察项目介绍怎样把背景、选择和结果排在一起。']
]
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const outside=(url,label)=>`<a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(label)} ${icon('out')}</a>`
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('shanhai:'+k))??d}catch{return d}}
function put(k,v){try{localStorage.setItem('shanhai:'+k,JSON.stringify(v))}catch{}}
const favorites = new Set(notes.filter(n=>[].concat(get('saved',[])).includes(n.id)).map(n=>n.id))
let view=get('view','grid')==='list'?'list':'grid',count=9,category='all'
const main=$('#main'),dialog=$('#finder'),input=$('#query')
const theme=$('[data-do="theme"]')
const choices = {light:'sun',dark:'moon',darkblue:'stars'}
function applyTheme(key){
 if(!Object.hasOwn(choices,key))key='light'
 const root=document.documentElement
 root.classList.toggle('dark',key!=='light')
 root.classList.toggle('darkblue',key==='darkblue')
 root.dataset.theme=key
 theme.innerHTML=icon(choices[key])
 for(const item of document.querySelectorAll('#themes button')){
  const chosen=item.dataset.theme===key
  item.setAttribute('aria-pressed',chosen)
  if(chosen)theme.title='切换主题 · '+item.textContent
 }
}
function themeMenu(open){
 $('#themes').hidden=!open
 theme.setAttribute('aria-expanded',open)
}
applyTheme(get('theme',get('dark',false)?'dark':'darkblue'))
for(const name of ['search','menu','close'])$('[data-do="'+name+'"]').innerHTML=icon(name)
$('.find label').innerHTML=icon('search')
function saveButton(n){
 const on=favorites.has(n.id)
 return `<button data-do="save" data-id="${n.id}" aria-pressed="${on}" aria-label="${on?'取消收藏':'收藏文章'}" title="${on?'取消收藏':'收藏文章'}">${icon('save',on)}</button>`
}
const detail=n=>n.lesson?'第 '+String(n.lesson).padStart(2,'0')+' 讲':'播客精读'
const meta=n=>`<span class="meta ${n.cat}"><b>${cats[n.cat]}</b><span>·</span>${detail(n)}</span>`
const link=n=>'#/read/'+n.id
const feature=notes.find(n=>n.id==='near')
const picks=['taste','bridge','conversation','codex']
const homeNotes=[...picks.map(id=>notes.find(n=>n.id===id)),...notes.filter(n=>n!==feature&&!picks.includes(n.id))]
function card(n){
 return `<article class="tile"><a href="${link(n)}"><div class="copy"><span class="meta ${n.cat}"><b>${n.lesson?cats.mind:detail(n)}</b><span>/</span>${esc(n.lesson?detail(n):n.source.split(" · ").at(-1))}</span><h2>${esc(n.title)}</h2><p>${esc(n.preview)}</p><div class="readline"><span>${n.lesson?"PSY 1504":esc(n.source.split(" · ")[0])}</span>${icon("arrow")}</div></div></a>${saveButton(n)}</article>`
}
function row(n){
 return `<a class="row" href="${link(n)}"><small>${n.lesson?detail(n):'播客精读'}</small><strong>${esc(n.title)}</strong>${icon('arrow')}</a>`
}
function opening(){
 if(category!=='all'){
  return `<div class="wrap channel"><h1>${cats[category]}</h1><a href="#/">全部文章 ${icon('arrow')}</a></div>`
 }
 const short=feature.title.split('，')[0]
 const [lead,point]=short.split('：')
 return `<section class="hero"><div class="wrap">
 <div class="featureText">
 <div class="kicker"><b>本期精选</b> <span>/</span> ${esc(feature.source)}</div>
 <h1><a href="${link(feature)}">${esc(lead)}：<br><span>${esc(point)}</span></a></h1>
 <p>${esc(feature.preview)}</p>
 <div class="actions"><a href="${link(feature)}" class="action">阅读全文 ${icon('arrow')}</a><button data-do="random">${icon('shuffle')}随机读一篇</button></div>
 </div></div></section>`
}
function home(){
 main.innerHTML=`${opening()}
 <section class="wrap library" aria-label="文章"><div class="bar"><div class="filters" aria-label="分类">${Object.entries(cats).map(([id,label])=>`<a href="#/${id==='all'?'':'category/'+id}" ${category===id?'aria-current="true"':''}>${icon(id)}${label}</a>`).join('')}</div><div class="views">${['grid','list'].map(v=>`<button data-do="${v}" aria-label="${v==='grid'?'网格视图':'列表视图'}">${icon(v,v==='grid')}</button>`).join('')}</div></div><div id="feed"></div></section>`
 feed()
 const active=$('.filters [aria-current]')
 $('.filters').scrollLeft=active.offsetLeft-24
}
function feed(){
 const items=category==='all'?homeNotes:notes.filter(n=>n.cat===category)
 for(const v of ['grid','list'])$('[data-do="'+v+'"]').setAttribute('aria-pressed',v===view)
 $('#feed').innerHTML=items.length?`<div class="${view}">${items.slice(0,count).map(card).join('')}</div>`+(items.length>count?`<button data-do="more" class="more">加载更多 <span>${count} / ${items.length}</span></button>`:''):`<div class="empty">${icon(category)}<h2>${cats[category]}还没有文章</h2><a href="#/">浏览全部文章 →</a></div>`
}
function archive(saved){
 const list=notes.filter(n=>!saved||favorites.has(n.id))
 return `<div class="wrap narrow sub"><h1>文章归档</h1><div class="tabs"><a href="#/archive" aria-current="${!saved}">全部文章 · ${notes.length}</a><a href="#/saved" aria-current="${saved}">我的收藏 · ${favorites.size}</a></div>
 ${saved?'<p>收藏仅保存在当前浏览器中。</p>':''}
 ${['work','mind'].map(id=>{
 let items=list.filter(n=>n.cat===id)
 return items.length?`<section><h2>${cats[id]} <small>${items.length}</small></h2>${items.map(row).join('')}</section>`:''
 }).join('')||'<div class="empty">还没有收藏。点击文章旁的书签即可保留。<p><a href="#/">浏览文章 →</a></p></div>'}</div>`
}
// The archive only uses headings, lists, quotations and inline emphasis.
// Escape source text before formatting. No author-supplied HTML runs.
function formatLines(text){
 const inline=line=>esc(line).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>')
 const blocks=[]
 let group=''
 function close(){
  if(group)blocks.push('</'+group+'>')
  group=''
 }
 for(const raw of text.split(/\r?\n/)){
  const line=raw.trim()
  const type=/^>/.test(line)?'blockquote':/^[-*] /.test(line)?'ul':''
  if(type!==group){close();if(type)blocks.push('<'+type+'>');group=type}
  if(!line)continue
  if(type==='blockquote'){if(line!=='>' )blocks.push('<p>'+inline(line.replace(/^> ?/,''))+'</p>');continue}
  if(type==='ul'){blocks.push('<li>'+inline(line.slice(2))+'</li>');continue}
  if(line==='---'){blocks.push('<hr>');continue}
  const heading=line.match(/^(#{2,3}) (.+)/)
  const tag=heading?'h'+heading[1].length:'p'
  blocks.push('<'+tag+'>'+inline(heading?heading[2]:line)+'</'+tag+'>')
 }
 close()
 return blocks.join('')
}
function original(n){
 const raw=n.body.replace(/^# .+$/m,'').trim()
 const split=raw.search(/^## /m)
 const extra=raw.slice(0,split).trim().replace(/---$/,'').trim()
 return (extra?'<details><summary>原稿标题与备选标题</summary>'+formatLines(extra)+'</details>':'')+formatLines(raw.slice(split))
}
function contents(n){
 const titles=Array.from(n.body.matchAll(/^## (.+)$/gm),m=>m[1].replaceAll('**',''))
 if(!titles.length)return ''
 return '<details class="contents"><summary>文章目录 · '+titles.length+' 节</summary>'+titles.map((title,i)=>'<button data-do="jump" data-section="'+i+'">'+esc(title)+'</button>').join('')+'</details>'
}
function read(n){
 const items=notes.filter(t=>t.cat===n.cat),i=items.indexOf(n)
 return `<article class="wrap narrow sub reading"><a class="return" href="#/category/${n.cat}">${icon('back')} ${cats[n.cat]}</a>
 <div class="line">${meta(n)} ${saveButton(n)}</div>
 <h1>${esc(n.title)}</h1><p class="byline">${esc(n.source)}${n.date?' · '+n.date:''}</p>
 ${n===feature?'<img class="inside" src="assets/builder.webp" alt="Builder 键">':''}
 ${n.lesson?'<p class="notice">课程学习笔记 · 研究案例为课程当时的讲述，不作为医疗或心理治疗建议。'+([3,6,9,12,16,17].includes(n.lesson)?' 请勿依据课程内容自行调整或停止用药。'+outside('https://www.nimh.nih.gov/health/topics/mental-health-medications','用药说明（NIMH）'):'')+'</p>':''}
 ${contents(n)}
 <div class="original">${original(n)}</div>
 <div class="credit">${n.lesson?esc(n.source):outside(n.url,'查看原始来源')}</div>
 <div class="turn">${[items[i-1],items[i+1]].map((t,j)=>t?`<a href="${link(t)}"><small>${j?'下一篇 →':'← 上一篇'}</small>${esc(t.title)}</a>`:'<span></span>').join('')}</div></article>`
}
function friends(){
 return `<section class="wrap sub"><h1>友情链接</h1><p>六座值得慢慢逛的个人网站。打开主页看内容，也可以到 GitHub 看看它们是怎么做的。</p><div class="friends">${sites.map(([who,site,repo,kind,tip,old],i)=>`<article><small>0${i+1}　/　${kind}</small><h2>${outside('https://'+site,who)}</h2><p>${tip}</p>${outside('https://github.com/'+repo,old?'GitHub · 旧版源码':'GitHub · 源码')}</article>`).join('')}</div></section>`
}
function about(){
 return `<section class="wrap narrow sub prose"><h1>关于山海手记</h1><p class="lead">播客精读与积极心理学课程笔记。</p><p>从<a href="#/category/work">工作学习</a>出发，读一读产品、设计与协作的具体难题。也可以从<a href="#/category/mind">积极心理学</a>第一讲开始，带一个小练习回到日常生活。</p><h2>关于内容</h2><p>本站收录播客精读文章与课程学习笔记，保留原稿内容。笔记和插画使用 AI 辅助制作。文中人物观点和研究案例请结合原始出处与时间阅读。课程笔记仅供学习，不提供诊疗建议。</p><h2>关于隐私</h2><p>无需注册。站内搜索在本地完成，收藏和显示偏好只保存在当前浏览器。本站未接入第三方统计。访问外部链接时，目标网站将按其自身规则处理访问请求。</p><a href="#/">← 回到首页</a></section>`
}
function menu(open){
 const btn=$('[data-do="menu"]')
 $('#nav').classList.toggle('open',open)
 btn.setAttribute('aria-expanded',open)
 btn.setAttribute('aria-label',open?'收起导航':'展开导航')
 btn.innerHTML=icon(open?'close':'menu')
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
function rememberPosition(){
 try{history.replaceState({count,y:scrollY},'')}catch{}
}
function route(){
 const [,page,id]=location.hash.split('/')
 category=page==='category'&&Object.hasOwn(cats,id)?id:'all'
 const article=page==='read'&&notes.find(n=>n.id===id)
 const sub=['archive','saved','about','links'].includes(page)
 const navId=page==='saved'?'archive':sub?page:''
 for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',a.hash==='#/'+navId?'page':'false')
 menu(false);themeMenu(false);dialog.close()
 if(article)main.innerHTML=read(article)
 else if(sub)main.innerHTML=page==='links'?friends():page==='about'?about():archive(page==='saved')
 else {count=history.state?.count||9;home()}
 document.title=(article||sub?$('h1').textContent+' · ':category!=='all'?cats[category]+' · ':'')+'山海手记'
 window.scrollTo(0,history.state?.y||0)
}
function search(){
 const q=input.value.trim().toLowerCase()
 let items=q?notes.filter(n=>[n.title,n.source,cats[n.cat],detail(n),n.body].join(' ').toLowerCase().includes(q)):notes.slice(0,5)
 $('#results').innerHTML=`<small aria-live="polite">${q?'找到 '+items.length+' 篇文章':'从这几篇开始'}</small>`+(items.map(row).join('')||'<p>没有匹配的文章，试试「设计」或「习惯」。</p>')
}
function openSearch(){menu(false);themeMenu(false);input.value='';search();dialog.showModal();input.focus()}
input.oninput=search
input.onkeydown=e=>{if(e.key==='Enter')$('#results a')?.click()}
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a'))dialog.close()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){menu(false);if(!$('#themes').hidden){themeMenu(false);theme.focus()}}
 if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey){e.preventDefault();openSearch()}
})
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-do]'),action=btn?.dataset.do
 if(action!=='menu')menu(false)
 if(action!=='theme')themeMenu(false)
 if(e.target.closest('a[href^="#"]')||action==='random')rememberPosition()
 if(!btn)return
 switch(action){
 case 'menu':menu(!$('#nav').classList.contains('open'));break
 case 'theme':themeMenu($('#themes').hidden);break
 case 'pick':applyTheme(btn.dataset.theme);put('theme',btn.dataset.theme);theme.focus();break
 case 'search':openSearch();break
 case 'close':dialog.close();break
 case 'list':case 'grid':view=action;put('view',view);feed();break
 case 'more':count+=9;feed();break
 case 'jump':{
 const h=document.querySelectorAll('.original h2')[Number(btn.dataset.section)]
 if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'start'})}
 break
 }
 case 'up':scrollTo({top:0,behavior:'smooth'});break
 case 'random':location.hash=link(notes[Math.floor(Math.random()*notes.length)]);break
 case 'save':{
 const id=btn.dataset.id
 if(favorites.has(id))favorites.delete(id);else favorites.add(id)
 put('saved',[...favorites]);btn.outerHTML=saveButton({id});break
 }
 }
})
window.addEventListener('hashchange',route)
route()
