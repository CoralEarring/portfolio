(()=>{
const $=q=>document.querySelector(q),offline=window.offline,base='/portfolio/';
function current(){return offline?(location.hash.slice(1)||'ru/'):location.pathname.slice(base.length)||'ru/'}
function start(){
 let [path,query='']=current().split('?'),params=new URLSearchParams(query||(offline?'':location.search))
 if(offline){
  const [title,theme,body]=offline[path]||offline['ru/404/']
  document.title=title;document.documentElement.lang=path.slice(0,2);document.body.className=theme;document.body.innerHTML=body;
  document.querySelectorAll('a[href],img').forEach(el=>{
   const prop=el.tagName=='A'?'href':'src',raw=el.getAttribute(prop)
   if(raw.startsWith(base)){let r=raw.slice(base.length);el.setAttribute(prop,assets[r]||'#'+r)}
   if(raw.startsWith('#'))el.onclick=e=>{e.preventDefault();document.getElementById(raw.slice(1))?.scrollIntoView()}
  })
  window.scrollTo(0,0)
 }
 const toc=$('.toc')
 if(toc&&innerWidth<=800)toc.open=false
 let f=$('#filters')
 if(!f)return
 const els=f.elements
 for(let k of ['q','topic','lang'])if(params.has(k)){els[k].value=params.get(k);if(els[k].selectedIndex===-1)els[k].value=''}
 const norm=x=>x.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9\u4e00-\u9fff]+/gi,' ').trim()
 const rows=Array.from(document.querySelectorAll('.rows .row')).map(r=>[r,norm(r.innerText+' '+(window.lookup?.[r.dataset.k+'-'+r.dataset.lang]||''))])
 const swap=$('.swap'),link=swap.getAttribute('href')
 function apply(){
  let q=norm(els.q.value).split(/\s+/),n=0
  for(let [r,txt] of rows){
   r.hidden=!(r.dataset.lang.includes(els.lang.value)&&(!els.topic.value||r.dataset.tags.split(' ').includes(els.topic.value))&&q.every(w=>txt.includes(w)))
   if(!r.hidden)n++
  }
  $('output').textContent=n;$('#none').hidden=!!n
  let p=new URLSearchParams(new FormData(f))
  for(let k of [...p.keys()])if(!p.get(k))p.delete(k)
  const suffix=p.size?'?'+p.toString():''
  swap.setAttribute('href',link+suffix)
  try{history.replaceState(null,'',(offline?'#'+path:location.pathname)+suffix)}catch{}
 }
 f.addEventListener('input',apply);f.addEventListener('change',apply);f.onsubmit=e=>{e.preventDefault();apply()};f.onreset=()=>setTimeout(apply);apply()
}
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('.menu')?.open){$('.menu').open=false;$('.menu summary').focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('.menu')&&$('.menu'))$('.menu').open=false})
if(offline)window.onhashchange=start
start()
})()
