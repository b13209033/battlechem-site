'use strict';
document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const explorers=[];
const actors=[];
// Sprite bounds are computed from original assets at build time (works on file:// without pixel-read permissions).
const spriteBounds={"acid-attack":{"l":45,"top":35,"r":207,"b":202,"w":256,"h":224},"acid-walk":{"l":68,"top":34,"r":207,"b":201,"w":256,"h":224},"ethanol-walk":{"l":27,"top":39,"r":149,"b":223,"w":256,"h":224},"acetic-attack":{"l":24,"top":29,"r":166,"b":239,"w":192,"h":256},"ethanol-idle":{"l":14,"top":19,"r":74,"b":111,"w":128,"h":112},"silver-idle":{"l":30,"top":22,"r":114,"b":101,"w":141,"h":112},"acid-idle":{"l":45,"top":35,"r":207,"b":202,"w":256,"h":224},"acetic-idle":{"l":12,"top":14,"r":84,"b":120,"w":96,"h":128},"acetic-walk":{"l":26,"top":29,"r":168,"b":239,"w":192,"h":256},"methane-attack":{"l":29,"top":34,"r":126,"b":222,"w":256,"h":224},"base-attack":{"l":16,"top":12,"r":170,"b":246,"w":192,"h":256},"salt-attack":{"l":24,"top":40,"r":166,"b":239,"w":192,"h":256},"silver-walk":{"l":80,"top":42,"r":227,"b":200,"w":282,"h":224},"methane-idle":{"l":15,"top":17,"r":63,"b":111,"w":128,"h":112},"salt-walk":{"l":26,"top":40,"r":168,"b":239,"w":192,"h":256},"salt-idle":{"l":25,"top":40,"r":167,"b":239,"w":192,"h":256},"methane-walk":{"l":29,"top":34,"r":126,"b":222,"w":256,"h":224},"base-walk":{"l":16,"top":13,"r":171,"b":246,"w":192,"h":256},"base-idle":{"l":16,"top":12,"r":171,"b":246,"w":192,"h":256},"silver-attack":{"l":61,"top":43,"r":228,"b":201,"w":282,"h":224},"ethanol-attack":{"l":28,"top":39,"r":148,"b":223,"w":256,"h":224}};
for(const p of document.querySelectorAll('[data-character]')){
 const id=p.dataset.character,art=p.querySelector('.cast-art'),canvas=p.querySelector('canvas'),portrait=p.querySelector('.cast-portrait'),ctx=canvas.getContext('2d');
 const sheets={}; let enabled=false,mode='auto',action='idle',start=0,next=0,frame=-1,serial=0;
 const actions=['walk','attack'];
 function sheet(name){if(!sheets[name]){const im=new Image();const entry={im,bounds:null};sheets[name]=entry;im.onload=()=>{entry.bounds=spriteBounds[`${id}-${name}`]};im.src=`assets/${id}-${name}.webp`;}return sheets[name]}
 function buttons(){p.querySelectorAll('[data-act]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.act===mode)))}
 function rest(t){action='idle';frame=-1;art.classList.remove('is-acting');canvas.dataset.action='idle';next=t+5000+(serial%3)*900;}
 function begin(a,t){action=a;start=t;frame=-1;sheet(a);canvas.dataset.action=a;}
 function choose(a){mode=a;buttons();if(a==='auto'||a==='idle'){rest(performance.now());if(a==='auto')next=performance.now()+3000}else begin(a,performance.now());tick()}
 p.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.act)));
 const size=()=>{const r=art.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);const w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;frame=-1}};new ResizeObserver(size).observe(art);
 actors.push({p,enable(v){if(v===enabled)return;enabled=v;if(v){size();rest(performance.now());sheet('walk');sheet('attack')}else rest(performance.now())},render(t){if(!enabled||reduce.matches){art.classList.remove('is-acting');return}if(action==='idle'){if(mode==='auto'&&t>=next){begin(actions[serial++%2],t)}else return}const e=sheet(action);if(!e.bounds){start=t;return}const f=Math.floor((t-start)/83.333);if(f>=32){if(mode!=='auto'){mode='idle';buttons()}rest(t);return}if(f===frame)return;frame=f;const {l,r,top,b,w,h}=e.bounds;const cw=canvas.width,ch=canvas.height;const scale=Math.min(ch*.80/(b-top),cw*.72/(r-l));const cx=(l+r)/2;const travel=action==='walk'?Math.sin(f/31*Math.PI)*cw*.065:0;ctx.clearRect(0,0,cw,ch);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(e.im,(f%8)*w,Math.floor(f/8)*h,w,h,cw/2-cx*scale+travel,ch*.90-b*scale,w*scale,h*scale);art.classList.add('is-acting');canvas.dataset.frame=String(f);canvas.dataset.action=action},get enabled(){return enabled}});
}
let raf=0;function animate(t){raf=0;actors.forEach(a=>a.render(t));if(actors.some(a=>a.enabled)&&!document.hidden)raf=requestAnimationFrame(animate)}
function tick(){if(!raf&&actors.some(a=>a.enabled)&&!document.hidden)raf=requestAnimationFrame(animate)}
for(const el of document.querySelectorAll('[data-explorer]')){
 const track=el.querySelector('.track'),panels=[...track.querySelectorAll('.panel')],tabs=[...el.querySelectorAll('[data-go]')],prev=el.querySelector('[data-prev]'),next=el.querySelector('[data-next]'),count=el.querySelector('[data-count]');let current=-1,queued=false,visible=false,expanded=false;
 const syncActors=()=>{for(const a of actors)if(panels.includes(a.p))a.enable(visible&&panels[current]===a.p);tick()};
 function set(i){i=Math.max(0,Math.min(panels.length-1,i));if(i===current)return;const direction=i<current?-1:1;current=i;el.dataset.current=String(i);panels.forEach((p,j)=>{p.style.setProperty('--enter',`${direction*30}px`);p.classList.toggle('is-current',j===i);if(!expanded)p.inert=j!==i;else p.inert=false;const v=p.querySelector('video');if(v){if(j===i){if(!v.src&&v.dataset.src)v.src=v.dataset.src}else v.pause()}});tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));if(tabs[i]){const b=tabs[i],bar=b.parentElement;const left=b.offsetLeft-bar.offsetLeft;if(left<bar.scrollLeft||left+b.offsetWidth>bar.scrollLeft+bar.clientWidth)bar.scrollTo({left:Math.max(0,left-16),behavior:reduce.matches?'instant':'smooth'})}prev.disabled=i===0;next.disabled=i===panels.length-1;count.textContent=`${i+1} / ${panels.length}`;syncActors()}
 function go(i){i=Math.max(0,Math.min(panels.length-1,i));if(expanded){panels[i].scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});return}track.scrollTo({left:panels[i].offsetLeft-panels[0].offsetLeft,behavior:reduce.matches?'instant':'smooth'})}
 function sync(){queued=false;if(expanded)return;const left=track.scrollLeft;const i=panels.reduce((b,p,j)=>Math.abs(p.offsetLeft-panels[0].offsetLeft-left)<Math.abs(panels[b].offsetLeft-panels[0].offsetLeft-left)?j:b,0);set(i)}
 track.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(sync)}},{passive:true});
 tabs.forEach((b,i)=>b.addEventListener('click',()=>go(i)));prev.addEventListener('click',()=>go(current-1));next.addEventListener('click',()=>go(current+1));
 track.addEventListener('keydown',e=>{if(e.target!==track||expanded)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(current+(e.key==='ArrowRight'?1:-1))}});
 // Native horizontal scrolling handles touch, trackpads and shift-wheel. Mouse drag on non-interactive areas is optional.
 let drag=null,blockClick=false;
 track.addEventListener('pointerdown',e=>{if(expanded||e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a,video,canvas'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:track.scrollLeft,active:false};blockClick=false});
 track.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x;if(!drag.active&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(e.clientY-drag.y)){drag.active=true;track.setPointerCapture(e.pointerId);track.style.scrollSnapType='none';track.style.scrollBehavior='auto';track.style.cursor='grabbing';blockClick=true}if(drag.active){e.preventDefault();track.scrollLeft=drag.left-dx}});
 const endDrag=e=>{if(!drag||drag.id!==e.pointerId)return;const active=drag.active;drag=null;track.style.scrollSnapType='';track.style.scrollBehavior='';track.style.cursor='';if(active){sync();go(current)}};
 track.addEventListener('pointerup',endDrag);track.addEventListener('pointercancel',endDrag);track.addEventListener('lostpointercapture',endDrag);track.addEventListener('pointerleave',e=>{if(drag&&!drag.active)drag=null});track.addEventListener('dragstart',e=>e.preventDefault());track.addEventListener('click',e=>{if(blockClick){blockClick=false;e.preventDefault();e.stopPropagation()}},true);
 const expand=el.querySelector('[data-expand]');if(expand)expand.addEventListener('click',()=>{expanded=!expanded;el.classList.toggle('expanded',expanded);expand.setAttribute('aria-expanded',String(expanded));expand.textContent=expanded?'收合為左右翻閱 ↑':'全部展開，連續閱讀 ↓';panels.forEach((p,j)=>p.inert=!expanded&&j!==current);if(expanded)track.scrollLeft=0;else{track.scrollLeft=panels[current].offsetLeft-panels[0].offsetLeft;el.scrollIntoView({block:'start',behavior:'instant'})}});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncActors();if(!visible)panels.forEach(p=>p.querySelector('video')?.pause())},{threshold:.10}).observe(el);
 set(0);explorers.push({el,go,sync});
}
let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>explorers.forEach(x=>x.go(Number(x.el.dataset.current))),90)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){document.querySelectorAll('video').forEach(v=>v.pause());if(raf)cancelAnimationFrame(raf);raf=0}else tick()});
const sections=[...document.querySelectorAll('main > section[id]')];let pending=false;function navUpdate(){pending=false;let id=sections[0].id;for(const s of sections){if(s.getBoundingClientRect().top<innerHeight*.38)id=s.id}document.querySelectorAll('.mast nav a').forEach(a=>a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))}addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(navUpdate)}},{passive:true});navUpdate();

// Keep vertical chapters discrete without trapping tall content or horizontal navigation.
const mast=document.querySelector('.mast');
const pageSections=[...document.querySelectorAll('main > section[id]')];
const sectionNames={home:'首頁',trailer:'宣傳影片',gameplay:'玩法',world:'故事',characters:'角色',guide:'新手指南',tactics:'戰術筆記',play:'開始遊戲'};
let lastWheel=0,lockedUntil=0,wheelSum=0,gestureConsumed=false,wheelTimer=0,navRaf=0;
const mastH=()=>mast.getBoundingClientRect().height;
const pageY=()=>window.scrollY;
const maxY=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
const chapterTop=s=>Math.max(0,Math.min(maxY(),s.getBoundingClientRect().top+pageY()-mastH()));
const chapterEnd=s=>Math.max(chapterTop(s),Math.min(maxY(),s.getBoundingClientRect().bottom+pageY()-innerHeight));
function currentChapter(){const y=pageY();let idx=0;for(let i=0;i<pageSections.length;i++)if(chapterTop(pageSections[i])<=y+16)idx=i;return idx}
function goChapter(i){i=Math.max(0,Math.min(pageSections.length-1,i));lockedUntil=performance.now()+480;window.scrollTo({top:chapterTop(pageSections[i]),behavior:reduce.matches?'instant':'smooth'});}
function updateVertical(){navRaf=0;const i=currentChapter();document.querySelector('[data-section-name]').textContent=sectionNames[pageSections[i].id];document.querySelector('[data-section-prev]').disabled=i===0&&pageY()<16;document.querySelector('[data-section-next]').disabled=i===pageSections.length-1;}
new ResizeObserver(()=>document.documentElement.style.setProperty('--mast-h',`${mastH()}px`)).observe(mast);
addEventListener('scroll',()=>{if(!navRaf)navRaf=requestAnimationFrame(updateVertical)},{passive:true});updateVertical();
document.querySelector('[data-section-prev]').addEventListener('click',()=>goChapter(currentChapter()-1));document.querySelector('[data-section-next]').addEventListener('click',()=>goChapter(currentChapter()+1));
// Physical wheel / touchpad bursts: one chapter per vertical gesture, preserving native scroll in tall chapters.
addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||innerWidth<900||document.querySelector('dialog[open]')||e.target.closest('select,textarea,input'))return;
 const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);if(!dy)return;const t=performance.now();if(t-lastWheel>190){gestureConsumed=false;wheelSum=0}lastWheel=t;
 clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>{gestureConsumed=false;wheelSum=0},190);
 if(gestureConsumed||t<lockedUntil){e.preventDefault();return}
 const i=currentChapter(),s=pageSections[i],top=chapterTop(s),end=chapterEnd(s),y=pageY(),dir=Math.sign(dy);
 // Long or expanded chapters stay readable; never jump over unseen text. Clamp only at their edge.
 if(dir>0&&y<end-12){if(y+dy>end){e.preventDefault();window.scrollTo({top:end,behavior:'instant'})}return}
 if(dir<0&&y>top+12){if(y+dy<top){e.preventDefault();window.scrollTo({top,behavior:'instant'})}return}
 if((dir>0&&i===pageSections.length-1)||(dir<0&&i===0))return;
 e.preventDefault();wheelSum+=dy;if(Math.abs(wheelSum)<24)return;gestureConsumed=true;wheelSum=0;
 const target=i+dir;lockedUntil=t+480;
 // Upward entry into an unusually tall chapter begins at its last readable edge.
 window.scrollTo({top:dir<0?chapterEnd(pageSections[target]):chapterTop(pageSections[target]),behavior:reduce.matches?'instant':'smooth'});
},{passive:false});
// Navigation links remain native deep links, avoiding extra wheel-lock state.
for(const a of document.querySelectorAll('.mast a[href^="#"],.hero-strip a[href^="#"],.footer a[href^="#"]'))a.addEventListener('click',e=>{gestureConsumed=false;lockedUntil=performance.now()+420;const target=pageSections.findIndex(s=>'#'+s.id===a.getAttribute('href'));if(target>=0&&innerWidth>=900&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();try{history.replaceState(null,'',a.getAttribute('href'))}catch(_){}goChapter(target)}});
const shot=document.querySelector('.shot-dialog');for(const b of document.querySelectorAll('[data-image]'))b.addEventListener('click',()=>{shot.querySelector('img').src=b.dataset.image;shot.showModal()});shot.querySelector('[data-close-shot]').addEventListener('click',()=>shot.close());shot.addEventListener('click',e=>{if(e.target===shot)shot.close()});
const duo=document.querySelector('.duo');duo.querySelector('[data-ignite]').addEventListener('click',()=>{duo.classList.remove('igniting');void duo.offsetWidth;duo.classList.add('igniting');duo.querySelector('.duo-status').textContent='菲米點火！';setTimeout(()=>{duo.classList.remove('igniting');duo.querySelector('.duo-status').textContent='再試一次，也可以切換其他夥伴。'},900)});
const finalVideo=document.querySelector('#trailer video');new IntersectionObserver(e=>{if(!e[0].isIntersecting)finalVideo.pause()},{threshold:.1}).observe(finalVideo);
