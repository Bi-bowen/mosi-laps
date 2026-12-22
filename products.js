const $=s=>document.querySelector(s);
for(const b of document.querySelectorAll('#scan,[data-scan]')) b.onclick=()=>$('#mini').showModal();
for(const b of document.querySelectorAll('[data-contact]')) b.onclick=e=>{e.stopPropagation();$('.service-trigger').click()};
for(const b of document.querySelectorAll('[data-zoom]')) b.onclick=()=>{
 const img=b.querySelector('img');$('#zoom img').src=img.src;$('#zoom img').alt=img.alt;$('#zoom').showModal();
};
for(const d of document.querySelectorAll('dialog')){
 d.querySelector('button').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d&&!d.matches(':hover'))d.close()};
}

const items=[...document.querySelectorAll('.rail article')], controls=[...document.querySelectorAll('[data-i]')];
const mobile=matchMedia('(max-width:850px)'), calm=matchMedia('(prefers-reduced-motion: reduce)');
let active=-1;
function select(i){
 if(i===active)return;
 active=i;
 const item=items[i],title=item.querySelector('button').textContent;
 items.forEach(row=>row.classList.toggle('on',row===item));
 controls.forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.i)===i)));
 $('.shot img').src=item.dataset.src;$('.shot img').alt=title+'界面';$('.shot').setAttribute('aria-label','查看'+title+'大图');
 $('.reading').textContent=item.querySelector('p').textContent;
}
controls.forEach(el=>el.onclick=()=>select(Number(el.dataset.i)));
select(0);
$('.cover').addEventListener('pointermove',e=>{
 if(calm.matches||e.pointerType==='touch')return;
 const rect=e.currentTarget.getBoundingClientRect();const style=$('.rock').style;
 style.setProperty('--x',((e.clientX-rect.left)/rect.width-.5)*65+'px');style.setProperty('--y',((e.clientY-rect.top)/rect.height-.5)*35+'px');
});
// Measure the untransformed cover and the landing slot only on layout changes.
const word=$('.cover h1'),cover=$('.cover'),dock=$('.dock'),rock=$('.rock'),intro=$('.intro');
let frame=0,geometry;
function measure(){
 word.style.transform='none';
 const a=word.getBoundingClientRect(),b=dock.getBoundingClientRect();
 geometry={x:b.left-a.left,y:b.top-a.top,end:b.top+scrollY-36,scale:Math.min(.62,b.height*.76/a.height),top:a.top+scrollY,height:a.height,divider:intro.getBoundingClientRect().top+scrollY};
 renderTitle();
}
function renderTitle(){
 frame=0;
 if(calm.matches){word.style.transform='none';intro.style.visibility=intro.style.opacity=rock.style.opacity='';return}
 const {x,y,end,scale,top}=geometry;
 const t=Math.min(1,Math.max(0,scrollY/end)),u=t*t*(3-2*t);
 const s=1-(1-scale)*u;
 const offset=t===1?y:t*end+(36-top)*(1-(1-t)**3);
 word.style.transform=`translate3d(${x*u}px,${offset}px,0) scale(${s})`;
 rock.style.opacity=.74*(1-u);
 const space=geometry.divider-top-offset-geometry.height*s;
 const opacity=Math.min(1,Math.max(0,1-Math.max(0,offset+geometry.height*(s-1))/Math.max(1,geometry.divider-top-geometry.height)));
 intro.style.opacity=opacity;
 intro.style.visibility=opacity?'visible':'hidden';
}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(renderTitle)},{passive:true});
const sizing=new ResizeObserver(measure);
for(const node of [cover,dock,$('.opening'),$('header')])sizing.observe(node);
calm.addEventListener('change',measure);document.fonts.ready.then(measure);measure();

