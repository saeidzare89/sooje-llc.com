// www.sooje-llc.com: the folding header, sections fading in, the philosophy run, the apps slider
// (with icon dots and the app's colour), the progress line, copy buttons, and a short fade between
// pages for older browsers.
{
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$=s=>[...document.querySelectorAll(s)];

// the header is open at the top of the page and folds into a capsule once you scroll
const top=document.querySelector('.top');
const onTop=()=>top&&top.classList.toggle('scrolled',scrollY>40);
addEventListener('scroll',onTop,{passive:true});onTop();

// sections fade in as they arrive
if(root.classList.contains('anim')){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 $$('.rv').forEach(el=>io.observe(el));
}

// copy an address
$$('[data-copy]').forEach(btn=>{const label=btn.textContent;btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(btn.dataset.copy);btn.textContent='Copied'}catch(e){btn.textContent='Select and copy'}setTimeout(()=>{btn.textContent=label},2000)})});

// philosophy run: one line weaves through every gate; Suji rides it, staying a little below the middle
// of the screen as you scroll, leaning into each turn. The track behind is solid, the way ahead dotted.
// The run lives in a rounded box a little shorter than the screen. When the box arrives it holds still
// and scrolling moves the run inside it instead of the page, one or two standards at a time, with the
// sleigh kept near the middle of the box; at the end of the run the page carries on.
// Just before the box settles, big Suji jumps from beside the heading into the waiting sleigh, and stays
// aboard from then on, even when scrolling back up.
// Scrolling down, the sleigh heads downhill; scrolling back up, it U-turns and climbs, showing Suji's back.
$$('.slope').forEach(sl=>{
 const svg=sl.querySelector('.sl-line'),trail=svg.querySelector('.trail'),done=svg.querySelector('.done');
 const sk=sl.querySelector('.skier'),face=sk.querySelector('.sj-face'),lamp=sk.querySelector('.sj-lampg'),gates=[...sl.querySelectorAll('.gate')];
 const live=!reduce&&root.classList.contains('anim');
 const bigArt=document.querySelector('.suji-big .sjb-art'),bigFig=bigArt&&bigArt.closest('.suji-big');
 let fly=null,boarded=false,pin=null,view=null,vh=innerHeight,D=1,s0=40,e0=0,boxH=0,stick=0;
 if(live){pin=document.createElement('div');pin.className='sl-pin';view=document.createElement('div');view.className='sl-view';
  const clip=document.createElement('div');clip.className='sl-clip';
  sl.before(pin);pin.appendChild(view);view.appendChild(clip);clip.appendChild(sl);
  // the jump: big Suji by the heading hops into the sleigh as the run slides into place
  if(bigArt){fly=document.createElement('div');fly.className='sj-fly';fly.setAttribute('aria-hidden','true');fly.innerHTML=bigArt.innerHTML.replace(/id="sjb-/g,'id="sjf-').replace(/#sjb-/g,'#sjf-');document.body.appendChild(fly);sk.classList.add('empty')}}
 let H=0,len=0,ys=[],lastX=0,lastY=null,up=false,still=0,tick=false,yaw=-30,want=-30,spinning=false;
 // turn the sleigh in 3D: yaw -90 faces the viewer head-on, -30 heads right, -150 heads left;
 // add 180 to head back up. Suji's face slides toward the heading and hides when facing away.
 // Each panel is lit by how much it faces a light up front and to the left; insides are darker.
 const R=Math.PI/180,lit=(nx,nz)=>{const out=nz>=0;if(!out){nx=-nx;nz=-nz}const b=.62+.55*Math.max(0,nx*-.6+nz*.8);return (out?b:b*.74).toFixed(3)};
 const pose=()=>{const s=Math.sin(yaw*R),c=Math.cos(yaw*R),st=sk.style;
  st.setProperty('--yaw',yaw.toFixed(2)+'deg');
  st.setProperty('--b1',lit(s,c));st.setProperty('--b2',lit(-s,-c));st.setProperty('--bf',lit(c,-s));st.setProperty('--bk',lit(-c,s));
  st.setProperty('--shw',Math.min(1,.5+.55*Math.abs(c)+.3*Math.abs(s)).toFixed(3));
  const f=c,v=-s;
  if(face){face.setAttribute('transform',`translate(${(24+f*5.6).toFixed(2)} 0) scale(${(1-.26*Math.abs(f)).toFixed(3)} 1) translate(-24 0)`);face.style.opacity=Math.max(0,Math.min(1,(v+.12)/.2)).toFixed(2)}
  if(lamp)lamp.setAttribute('transform',`translate(${(-f*2.4).toFixed(2)} 0)`)};
 const spin=()=>{yaw+=(want-yaw)*.16;if(Math.abs(want-yaw)<.15)yaw=want;pose();if(yaw!==want)requestAnimationFrame(spin);else spinning=false};
 const steer=w=>{want=w;if(!spinning){spinning=true;requestAnimationFrame(spin)}};
 const build=()=>{
  vh=innerHeight;
  const r=sl.getBoundingClientRect(),W=r.width;H=r.height;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  ys=[];const pts=[];
  gates.forEach(g=>{const f=g.querySelector('.flag').getBoundingClientRect(),y=f.top-r.top+f.height/2;pts.push([f.left-r.left+f.width/2,y]);ys.push(y)});
  const cap=sl.querySelector('.run-cap');
  s0=Math.max(40,ys[0]-Math.min(150,(ys[1]-ys[0])*1.25));{const sub=sl.querySelector('.run-sub');if(sub&&sub.offsetLeft+sub.offsetWidth>W/2-36)s0=Math.max(s0,sub.offsetTop+sub.offsetHeight+44)} // start below the label when they would meet
  e0=cap&&cap.offsetParent?cap.offsetTop+parseFloat(getComputedStyle(cap).paddingTop)-30:H-(pin?22:40); // the sleigh parks on the box's bottom edge
  pts.unshift([W/2,s0]);pts.push([W/2,e0]);
  if(pin){boxH=view.offsetHeight;stick=parseFloat(getComputedStyle(view).top)||0;D=Math.max(boxH*.8,(e0-s0)*.95);pin.style.height=(boxH+D)+'px'}
  let d=`M${pts[0][0]},${pts[0][1]}`;
  for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],m=(y1-y0)/2;d+=` C${x0},${y0+m} ${x1},${y1-m} ${x1},${y1}`}
  trail.setAttribute('d',d);done.setAttribute('d',d);len=done.getTotalLength();done.style.strokeDasharray=len;frame();
 };
 const at=y=>{let lo=0,hi=len;for(let k=0;k<22;k++){const m=(lo+hi)/2;if(done.getPointAtLength(m).y<y)lo=m;else hi=m}return lo};
 const frame=()=>{tick=false;if(!len)return;
  let y=s0;
  if(pin){const pr=Math.max(0,Math.min(1,(stick-pin.getBoundingClientRect().top)/D));y=s0+pr*(e0-s0);
   sl.style.transform=`translateY(${(-Math.max(0,Math.min(H-boxH,y-boxH*.45))).toFixed(1)}px)`}
  if(lastY!==null&&Math.abs(y-lastY)>.5)up=y<lastY;lastY=y;
  const l=at(y),p=done.getPointAtLength(l),q=done.getPointAtLength(Math.min(len,l+6)),o=done.getPointAtLength(Math.max(0,l-6));
  const dx=q.x-o.x,dy=q.y-o.y||.01,hdg=Math.max(-70,Math.min(70,Math.atan2(dx,dy)/R)),lean=hdg*.16;
  sk.style.transform=`translate(${p.x-sk.offsetWidth/2}px,${p.y-sk.offsetHeight*.92}px) rotate(${lean}deg)`;
  if(live)steer(-90+hdg+(up?180:0));else{yaw=want=-90+hdg;pose()}
  done.style.strokeDashoffset=live?len-l:0;
  if(fly&&!boarded){const pt=pin.getBoundingClientRect().top,j0=stick+vh*.45,jp=Math.max(0,Math.min(1,(j0-pt)/(j0-stick)));
   const inSleigh=jp>=1,atHome=jp<=0;if(inSleigh)boarded=true; // once aboard, Suji stays in the sleigh
   bigFig.classList.toggle('away',!atHome);sk.classList.toggle('empty',!inSleigh);
   if(atHome||inSleigh)fly.style.display='none';
   else{const a=bigArt.getBoundingClientRect(),b=sk.querySelector('.bb').getBoundingClientRect(),e=jp*jp*(3-2*jp),hop=Math.min(140,vh*.16)*Math.sin(Math.PI*e);
    const x=a.left+(b.left-a.left)*e,yy=a.top+(b.top-a.top)*e-hop,w=a.width+(b.width-a.width)*e,hh=a.height+(b.height-a.height)*e;
    fly.style.display='block';fly.style.width=w.toFixed(1)+'px';fly.style.height=hh.toFixed(1)+'px';
    fly.style.transform=`translate(${x.toFixed(1)}px,${yy.toFixed(1)}px) rotate(${(-16*Math.sin(Math.PI*e)).toFixed(1)}deg)`}}
  if(live&&Math.abs(p.x-lastX)>.5){sk.classList.add('moving');clearTimeout(still);still=setTimeout(()=>sk.classList.remove('moving'),180)}lastX=p.x;
  gates.forEach((g,i)=>g.classList.toggle('on',!live||y>=ys[i]-6));
 };
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});
 addEventListener('resize',build);addEventListener('load',build);if(document.fonts)document.fonts.ready.then(build);build();
});

// apps slider: arrows, keys and icon dots go round in a loop, swipe or drag to move; the app in
// front is lit and the section takes on its colour
$$('.sl').forEach(sl=>{
 const sec=sl.closest('section'),track=sl.querySelector('.sl-track'),slides=[...track.children];
 const dots=[...sec.querySelectorAll('.sl-dots button')];let cur=0;
 const show=i=>{cur=i;slides.forEach((s,k)=>s.classList.toggle('on',k===i));
  dots.forEach((d,k)=>{d.classList.toggle('on',k===i);if(k===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')});
  if(slides[i].dataset.c)sec.style.setProperty('--ac',slides[i].dataset.c)};
 const left=s=>s.offsetLeft-slides[0].offsetLeft+(slides[0].offsetLeft-track.offsetLeft)-(track.clientWidth-s.offsetWidth)/2;
 let lock=0,timer=0;
 const unlock=()=>{clearTimeout(timer);timer=setTimeout(()=>{lock=0},120)};
 // the arrows know where they are going; going past either end fades round to the other end
 const go=(i,jump)=>{const n=slides.length,k=(i%n+n)%n,wrap=jump||i<0||i>=n;show(k);lock=1;clearTimeout(timer);
  if(wrap&&!reduce&&Math.abs(left(slides[k])-track.scrollLeft)>track.clientWidth*1.5){track.classList.add('fade');setTimeout(()=>{track.scrollTo({left:left(slides[k]),behavior:'instant'});track.classList.remove('fade');unlock()},260)}
  else{track.scrollTo({left:left(slides[k]),behavior:reduce?'instant':'smooth'});timer=setTimeout(()=>{lock=0},900)}};
 const mark=()=>{if(lock)return;const mid=track.scrollLeft+track.clientWidth/2;let best=0,d=1e9;slides.forEach((s,i)=>{const e=Math.abs(left(s)+track.clientWidth/2-mid);if(e<d){d=e;best=i}});if(best!==cur)show(best)};
 let raf=0;track.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(mark)},{passive:true});
 track.addEventListener('scrollend',()=>{if(lock&&!track.classList.contains('fade'))unlock()});
 sec.querySelectorAll('.sl-btn').forEach(b=>b.addEventListener('click',()=>go(cur+ +b.dataset.dir)));
 dots.forEach((d,k)=>d.addEventListener('click',()=>{if(k!==cur)go(k,true)}));
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(cur+(e.key==='ArrowRight'?1:-1))}});
 // a mouse can drag the row too; a drag never counts as a click on the card
 let x0=0,s0=0,i0=0,moved=false,down=false;
 track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;x0=e.clientX;s0=track.scrollLeft;i0=cur});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-x0;if(!moved&&Math.abs(dx)>6){moved=true;track.classList.add('drag')}if(moved)track.scrollLeft=s0-dx});
 addEventListener('pointerup',()=>{if(!down)return;down=false;if(!moved)return;track.classList.remove('drag');
  const dx=track.scrollLeft-s0;let t=cur;if(t===i0&&Math.abs(dx)>60)t+=Math.sign(dx);go(Math.max(0,Math.min(slides.length-1,t)))});
 track.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
 addEventListener('resize',()=>{track.scrollTo({left:left(slides[cur]),behavior:'instant'})});
});

// the progress line fills with scroll; each stage lights once the fill reaches it
$$('.st-track').forEach(tr=>{
 const stns=[...tr.querySelectorAll('.stn')];let tick=false;
 const set=()=>{tick=false;const r=tr.getBoundingClientRect(),vh=innerHeight;
  const p=reduce||!root.classList.contains('anim')?1:Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));
  tr.style.setProperty('--p',p.toFixed(3));stns.forEach(s=>s.classList.toggle('lit',p>=+s.dataset.at))};
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(set)}},{passive:true});addEventListener('resize',set);set();
});

// Noir only: in the heading, "apps" blends through each app's colour as you scroll, one colour
// melting into the next; in Sooje teal it stays the heading colour
{const aw=document.querySelector('.aw');
 if(aw){const cs=aw.dataset.cs.split(' ').map(h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)));let tick=false;
  const paint=()=>{tick=false;if(root.dataset.theme!=='noir'){aw.style.color='';return}
   const t=Math.max(0,scrollY)/(innerHeight*.06),n=cs.length,i=Math.floor(t)%n,j=(i+1)%n,f=t-Math.floor(t),e=f*f*(3-2*f);
   aw.style.color='rgb('+cs[i].map((v,k)=>Math.round(v+(cs[j][k]-v)*e)).join(',')+')'};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(paint)}},{passive:true});
  new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['data-theme']});paint()}}

// browsers with cross-page view transitions use the CSS in site.css; the rest fade out and in
if(!('PageRevealEvent' in window)&&!reduce){
 root.classList.add('arrive');
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
  const url=new URL(a.href,location.href);
  if(url.origin!==location.origin)return;
  if(url.pathname===location.pathname&&url.search===location.search)return;
  e.preventDefault();root.classList.remove('arrive');root.classList.add('leaving');
  setTimeout(()=>{location.href=url.href},230);
 });
 addEventListener('pageshow',e=>{if(e.persisted)root.classList.remove('leaving')});
}
}
