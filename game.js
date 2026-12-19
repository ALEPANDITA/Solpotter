const cv=document.getElementById('c'),g=cv.getContext('2d'),W=960,H=540;cv.width=W;cv.height=H;g.imageSmoothingEnabled=false;
const SP={sol:{idle:'sol_idle',walk:'sol_walk',cry:'sol_cry'},ale:{idle:'ale_idle',wave:'ale_wave',spell:'ale_spell',party:'ale_party'},drg:{idle:'drg'},prof:{idle:'prof'},jimin:{idle:'jimin'},jungkook:{idle:'jungkook'},suga:{idle:'suga'}};
const IM={};let M='load',si=0,qi=0,T=0,fade=0,shake=0,G=null,txt='',ty=0,cur=null,fx=[],down=false,msg='',msgT=0,gone={},INV=[],paused=false,muted=false,sub='',curTrack='';function got(k){if(INV.includes(k))return;INV.push(k);burst(W-60,30,'#ffd66b',30);tone(880,.4,.08);say('Obtuviste: '+ITEMS[k][1].split('.')[0])}
const L=(k,s)=>new Promise(r=>{const i=new Image();i.onload=r;i.src=s;IM[k]=i});
Promise.all([...Object.keys(A).map(k=>L(k,'assets/spr_'+k+'.png')),...[1,2,3,4,5,6].map(i=>L('bg'+i,'assets/bg'+i+'.jpg'))]).then(()=>{M='title';requestAnimationFrame(loop)});
// ---- audio (pon tus canciones en /audio: theme.mp3, s1.mp3 ... s8.mp3; si no existen suena una melodía suave)
let ac,au,synth=0;const N=[440,523,587,659,784,880];
function track(n){curTrack=n;if(au){au.pause();au=null}if(muted)return;const a=new Audio('audio/'+n+'.mp3');a.loop=true;a.volume=.6;a.onerror=()=>{synth=1};a.play().then(()=>{au=a;synth=0}).catch(()=>{synth=1})}
function tone(f,d=.25,v=.05){if(!ac||muted)return;const o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f;o.type='triangle';e.gain.value=v;e.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(e);e.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
setInterval(()=>{if(synth&&!muted)tone(N[Math.random()*6|0]/(Math.random()<.3?2:1),.9,.025)},520);
// ---- helpers
const burst=(x,y,c,n=24)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,s=60+Math.random()*220;fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,l:1,c,s:3+Math.random()*5})}};
const say=m=>{msg=m;msgT=2.2};
function spr(n,x,yb,h,ox=0){const[cw,ch]=A[n],f=(T*8|0)%16,k=h/ch;g.drawImage(IM[n],(f%4)*cw,(f>>2)*ch,cw,ch,x-cw*k/2+ox,yb-h,cw*k,h)}
function wrap(s,w){const o=[];let l='';for(const t of s.split(' ')){if(g.measureText(l+t).width>w){o.push(l);l=''}l+=t+' '}o.push(l);return o}
function scene(i){si=i;qi=0;fade=1;M='seq';gone={};try{localStorage.setItem('sa',i)}catch(e){}track('s'+(i+1));next()}
function go(i){INV=[];for(let j=0;j<i;j++)STORY[j].seq.forEach(o=>{if(Array.isArray(o)&&(o[2]||'').startsWith('item:'))INV.push(o[2].slice(5))});scene(i)}
function mute(){muted=!muted;track(curTrack)}
function save(){try{const v=parseInt(localStorage.getItem('sa'));return isNaN(v)?-1:v}catch(e){return -1}}
function next(){const S=STORY[si];if(qi>=S.seq.length){si+1<STORY.length?scene(si+1):(M='end',track('theme'));return}
 cur=S.seq[qi++];if(Array.isArray(cur)){M='seq';txt=cur[1];ty=0;if(cur[2]=='shake')shake=.8;if((cur[2]||'').startsWith('item:'))got(cur[2].slice(5))}else{M='game';G={...cur,t:0,n:0,v:0,it:[],lane:1,k:0,r:0,fails:0,p:0};if(G.mode=='static')G.pos.forEach((p,i)=>G.it.push({x:p[0],y:p[1],vx:0,vy:0,e:G.em[i%G.em.length]}));if(G.mode=='drift')for(let i=0;i<G.need+1;i++)spawn();if(G.txt)say(G.txt)}}
function spawn(){const m=G.mode,E=[].concat(G.em),e=E[Math.random()*E.length|0];G.it.push(m=='fall'?{x:120+Math.random()*720,y:-30,vx:0,vy:150,e}:m=='star'?{x:W+20,y:40+Math.random()*160,vx:-300,vy:150,e}:{x:80+Math.random()*800,y:140+Math.random()*200,vx:(Math.random()-.5)*70,vy:(Math.random()-.5)*50,e})}
function win(){if(!G)return;burst(W/2,260,'#ffd66b',60);tone(784,.5,.08);tone(1046,.7,.06);G=null;setTimeout(next,700)}
// ---- input
function pos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]}
addEventListener('pointerdown',e=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)()}ac.resume&&ac.resume();const[x,y]=pos(e);down=true;
 if(M=='title'||paused){if(M=='title'&&curTrack!='theme')track('theme');const b=btns().find(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h);if(b){tone(600,.1);b.f()}return}
 if((M=='seq'||M=='game')&&x<50&&y<36){paused=true;return}
 if(INV.length&&y<44&&x>W-20-INV.length*46&&M!='end'){const i=Math.floor((W-x-10)/46);if(M=='game'&&G&&G.type=='U'){if(INV[i]&&INV[i]==G.item)win();else say('Eso no abre la caja');return}if(INV[i]){say(ITEMS[INV[i]][1]);tone(700,.15)}return}
 if(M=='end'){M='title';sub='';track('theme')}
 else if(M=='seq'){const full=ty>=txt.length;if(full){tone(660,.1);next()}else ty=txt.length}
 else if(M=='game'&&G)tap(x,y)});
addEventListener('pointerup',()=>{down=false;if(M=='game'&&G&&G.type=='H'&&G.v>0)release()});
function tap(x,y){const t=G.type;if(t=='B'){G.p++;tone(500,.1);if(G.p>=G.pages.length)win()}
 if(t=='T'){for(const o of G.it)if(!o.d&&Math.hypot(o.x-x,o.y-y)<75){o.d=1;G.n++;burst(o.x,o.y,'#fff3a0',14);tone(520+G.n*90,.2,.07);if(G.n>=G.need)win();break}}
 if(t=='D'){G.lane=Math.max(0,Math.min(2,G.lane+(x<W/2?-1:1)));tone(330,.1)}
 if(t=='S'){const r=G.r;if(r>8&&r<50){G.n++;burst(430,300,'#7dff9b',30);tone(660,.3,.08);if(G.n>=G.need)win()}else say('¡Casi! Espera a que llegue al centro')}
 if(t=='M'){G.v=Math.min(1,G.v+.055);burst(300+Math.random()*260,260,Math.random()<.5?'#7dff9b':'#ffd66b',3);tone(300+G.v*500,.08,.04);shake=.15;if(G.v>=1){burst(480,250,'#7dff9b',80);burst(480,250,'#ffd66b',60);win()}}}
function release(){const v=G.v;G.v=0;if(G.blow){say('¡Sigue soplando hasta llenar la barra!');return}const z=G.zone,w=G.fails*.05;
 if(v>=z[0]-w&&v<=z[1]+w){burst(300,230,G.glow,40);win()}else{G.fails++;say(v>z[1]?'¡Te pasaste! Inténtalo otra vez':'¡Más fuerza! Inténtalo otra vez')}}
// ---- update/draw
let last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;T+=dt;try{upd(dt);draw()}catch(e){g.setTransform(1,0,0,1,0,0);console.error(e)}requestAnimationFrame(loop)}
function upd(dt){if(paused)return;shake=Math.max(0,shake-dt);fade=Math.max(0,fade-dt);msgT-=dt;if(M=='seq')ty+=dt*38;fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;p.l-=dt*.9});fx=fx.filter(p=>p.l>0);
 if(M!='game'||!G)return;G.t+=dt;const t=G.type;
 if(t=='T'){if(G.mode=='fall'||G.mode=='star'){G.k+=dt;if(G.k>1.1&&G.it.filter(o=>!o.d).length<2){G.k=0;spawn()}}
  G.it.forEach(o=>{o.x+=o.vx*dt;o.y+=o.vy*dt;if(G.mode=='drift'){if(o.x<60||o.x>900)o.vx*=-1;if(o.y<120||o.y>380)o.vy*=-1}});G.it=G.it.filter(o=>!o.d&&o.y<H&&o.x>-60)}
 if(t=='H'&&down){G.v=Math.min(1,G.v+dt*(G.blow?.35:.6));if(G.blow&&G.v>=1){G.v=0;burst(480,240,'#ffd66b',90);burst(480,240,'#fff',50);win()}}
 if(t=='D'){G.k+=dt;if(G.k>.8){G.k=0;G.it.push({l:Math.random()*3|0,y:-30})}G.it.forEach(o=>{o.y+=290*dt;if(o.y>380&&o.y<470&&o.l==G.lane&&!o.d){o.d=1;shake=.3;G.t=Math.max(0,G.t-2.5);say('¡La magia de la amistad te protege!');burst(LN[G.lane],420,'#ff9b3d',30)}});G.it=G.it.filter(o=>o.y<H);if(G.t>=G.time)win()}
 if(t=='S'){G.r=125*(1-(G.t%1.5)/1.5)}
 if(t=='M'){G.v=Math.max(0,G.v-dt*.12)}}
const LN=[300,480,660];
function draw(){g.save();g.clearRect(0,0,W,H);if(M=='load'){g.fillStyle='#0b0724';g.fillRect(0,0,W,H);g.fillStyle='#ffd66b';g.font='bold 26px monospace';g.textAlign='center';g.fillText('Cargando magia...',W/2,H/2);g.restore();return}
 if(shake>0)g.translate((Math.random()-.5)*14*shake,(Math.random()-.5)*14*shake);
 const S=STORY[Math.min(si,STORY.length-1)];g.drawImage(IM['bg'+(M=='title'||M=='end'?(M=='end'?6:1):S.bg)],0,0,W,H);
 g.fillStyle='rgba(255,214,107,.5)';for(let i=0;i<28;i++){g.fillRect((i*137+T*14*(1+i%3))%W,(i*91+Math.sin(T+i)*30+T*(6+i%5)*-1+H*3)%H,3,3)}
 if(M=='title'){spr('sol_idle',140,480,340);spr('ale_idle',830,480,280);title()}
 else if(M=='end'){spr('sol_cry',320,500,320);spr('ale_party',640,500,290);endScr()}
 else{const D=G&&G.type=='D',drgAfter=S.after&&S.seq.findIndex(o=>Array.isArray(o)&&o[1].startsWith(S.after))<qi;
  S.ch.forEach(([id,an,x,h,sh])=>{if(id=='drg'&&drgAfter)return;if(sh){const k=S.seq.findIndex(o=>Array.isArray(o)&&o[1].startsWith(sh));if(!(k>=0&&k<qi))return}let X=x*W;if(D&&id=='sol')X=LN[G.lane];if(id=='drg'&&G&&G.type=='M')X+=Math.sin(T*30)*5;spr(SP[id][an],X,id=='drg'?480:495,h)});
  if(G)game();dlg()}
 fx.forEach(p=>{g.globalAlpha=Math.max(0,p.l);g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s,p.s)});g.globalAlpha=1;
 if(M!='title'&&M!='end'){g.fillStyle='rgba(10,6,30,.6)';g.fillRect(0,0,W,34);g.fillStyle='#ffd66b';g.font='bold 16px monospace';g.textAlign='left';g.fillText('❚❚',10,23);g.fillText('✦ '+(si+1)+'/'+STORY.length+'  '+S.t,56,23);g.font='26px serif';g.textAlign='right';INV.forEach((k,i)=>g.fillText(ITEMS[k][0],W-14-i*46,27));if(M=='seq'&&msgT>0){g.fillStyle='rgba(10,6,30,.88)';g.fillRect(140,60,680,48);g.fillStyle='#fff';g.font='bold 18px monospace';g.textAlign='center';g.fillText(msg,W/2,90)}}
 if(paused){g.fillStyle='rgba(5,3,15,.82)';g.fillRect(0,0,W,H);g.fillStyle='#ffd66b';g.font='bold 40px monospace';g.textAlign='center';g.fillText('PAUSA',W/2,105);drawBtns()}if(fade>0){g.fillStyle='rgba(5,3,15,'+fade+')';g.fillRect(0,0,W,H)}g.restore()}
function title(){g.textAlign='center';if(sub=='chap'){g.fillStyle='rgba(8,4,28,.9)';g.fillRect(0,0,W,H);g.fillStyle='#ffd66b';g.font='bold 34px monospace';g.fillText('Capítulos',W/2,62);drawBtns();return}
g.fillStyle='rgba(8,4,28,.55)';g.fillRect(180,22,600,150);g.fillStyle='#ffd66b';g.font='bold 54px monospace';g.fillText('SOL & ALEPANDA',W/2,88);g.fillStyle='#fff';g.font='22px monospace';g.fillText('El cumpleaños de una estrella',W/2,128);drawBtns()}
function endScr(){if(Math.random()<.5)fx.push({x:Math.random()*W,y:-10,vx:(Math.random()-.5)*40,vy:80,l:3,c:['#ffd66b','#c77dff','#7dff9b','#ff7da8'][Math.random()*4|0],s:6});g.textAlign='center';g.fillStyle='rgba(8,4,28,.7)';g.fillRect(120,50,720,190);g.fillStyle='#ffd66b';g.font='bold 34px monospace';g.fillText(END_TEXT[0],W/2,105);g.fillStyle='#fff';g.font='20px monospace';let y=150;for(const l of END_TEXT.slice(1))for(const w of wrap(l,640)){g.fillText(w,W/2,y);y+=28}g.font='14px monospace';g.fillStyle='#aaa';g.fillText('toca para volver al inicio',W/2,H-14)}
function dlg(){if(M!='seq')return;const sp=cur[0];g.fillStyle='rgba(10,6,30,.88)';g.fillRect(40,400,880,120);g.strokeStyle='#ffd66b';g.lineWidth=3;g.strokeRect(40,400,880,120);
 if(sp){g.fillStyle={SOL:'#ffd66b',ALEPANDA:'#7dff9b',JIMIN:'#ffe6a7',JUNGKOOK:'#ff9b3d',SUGA:'#9aa8ff'}[sp]||'#c77dff';g.fillRect(56,386,sp.length*16+24,28);g.fillStyle='#0b0724';g.font='bold 18px monospace';g.textAlign='left';g.fillText(sp,68,406)}
 g.fillStyle='#fff';g.font=(sp?'':'italic ')+'21px monospace';g.textAlign='left';wrap(txt.slice(0,ty|0),810).slice(0,3).forEach((l,i)=>g.fillText(l,62,438+i*30));if(ty>=txt.length&&(T*2|0)%2){g.fillStyle='#ffd66b';g.fillText('▼',890,505)}}
function bar(v,z){g.fillStyle='rgba(10,6,30,.85)';g.fillRect(280,360,400,26);if(z){g.fillStyle='#ffd66b';g.fillRect(280+z[0]*400,360,(z[1]-z[0])*400,26)}g.fillStyle='rgba(125,255,155,.85)';g.fillRect(282,364,396*v,18);g.strokeStyle='#fff';g.strokeRect(280,360,400,26)}
function game(){const t=G.type;
 if(t=='T')G.it.forEach(o=>{if(G.mode=='static'){g.fillStyle='rgba(255,214,107,'+(.25+.15*Math.sin(T*5))+')';g.beginPath();g.arc(o.x,o.y,46+(G.t>10?14*Math.abs(Math.sin(T*3)):0),0,6.28);g.fill()}g.font='54px serif';g.textAlign='center';g.globalAlpha=G.mode=='static'?.75+.25*Math.sin(T*5):1;g.fillText(o.e,o.x,o.y+18);g.globalAlpha=1});
 if(t=='H'){bar(G.v,G.zone);if(G.v>0){g.fillStyle=G.glow||'#fff3a0';g.globalAlpha=.8;g.beginPath();g.arc(300,230,10+G.v*45,0,6.28);g.fill();g.globalAlpha=1}}
 if(t=='D')G.it.forEach(o=>{g.fillStyle='#ff6a1a';g.beginPath();g.arc(LN[o.l],o.y,22,0,6.28);g.fill();g.fillStyle='#ffd66b';g.beginPath();g.arc(LN[o.l],o.y,12,0,6.28);g.fill()}),(g.fillStyle='#7dff9b',g.fillRect(280,48,400*G.t/G.time,10));
 if(t=='S'){g.strokeStyle='#7dff9b';g.lineWidth=5;g.beginPath();g.arc(430,300,G.r,0,6.28);g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(430,300,30,0,6.28);g.stroke();g.fillStyle='#fff';g.font='18px monospace';g.textAlign='center';g.fillText(G.n+'/'+G.need,430,300)}
 if(t=='U'){g.font='110px serif';g.textAlign='center';g.globalAlpha=.8+.2*Math.sin(T*4);g.fillText('🎁',480,330);g.globalAlpha=1}
 if(t=='B'){const p=G.pages[Math.min(G.p,G.pages.length-1)];g.fillStyle='rgba(10,6,30,.92)';g.fillRect(100,44,760,350);g.strokeStyle='#ffd66b';g.lineWidth=4;g.strokeRect(100,44,760,350);g.save();g.beginPath();g.rect(116,60,728,260);g.clip();g.drawImage(IM['bg'+p[0]],116,60,728,260);p[1].forEach(([id,an,x,h])=>spr(SP[id][an],x,312,h));g.restore();g.fillStyle='#fff';g.font='italic 19px monospace';g.textAlign='center';wrap(p[2],700).forEach((l,i)=>g.fillText(l,480,348+i*24));g.fillStyle='#ffd66b';g.font='12px monospace';g.fillText('toca para pasar la página ▶  '+(Math.min(G.p,G.pages.length-1)+1)+'/'+G.pages.length,480,384)}
 if(t=='M'){bar(G.v);g.fillStyle='#7dff9b';g.globalAlpha=.6;g.beginPath();g.arc(560,250,12+G.v*60,0,6.28);g.fill();g.globalAlpha=1}
 {const m=msgT>0?msg:G.txt;if(m&&t!='B'){g.fillStyle='rgba(10,6,30,.85)';g.fillRect(90,70,780,44);g.fillStyle='#fff';g.font='bold 19px monospace';g.textAlign='center';g.fillText(m,W/2,98)}}}

function btns(){
 if(M=='title'&&sub=='chap')return STORY.map((o,i)=>({x:50+(i%2)*430,y:88+(i>>1)*70,w:400,h:56,t:(i+1)+'. '+o.t,f:()=>go(i)})).concat([{x:330,y:H-58,w:300,h:44,t:'« Volver',f:()=>{sub=''}}]);
 if(M=='title'){const b=[{t:'▶ Comenzar',f:()=>go(0)}];if(save()>0)b.push({t:'⏩ Continuar',f:()=>go(save())});b.push({t:'📖 Capítulos',f:()=>{sub='chap'}},{t:'🎵 Música: '+(muted?'no':'sí'),f:mute});return b.map((o,i)=>({x:300,y:200+i*64,w:360,h:52,...o}))}
 if(paused)return[{t:'▶ Continuar',f:()=>{paused=false}},{t:'↻ Reiniciar capítulo',f:()=>{paused=false;go(si)}},{t:'🎵 Música: '+(muted?'no':'sí'),f:mute},{t:'⌂ Menú principal',f:()=>{paused=false;M='title';sub='';G=null;track('theme')}}].map((o,i)=>({x:300,y:140+i*76,w:360,h:56,...o}));
 return[]}
function drawBtns(){btns().forEach(b=>{g.fillStyle='rgba(20,10,60,.92)';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle='#ffd66b';g.lineWidth=3;g.strokeRect(b.x,b.y,b.w,b.h);g.fillStyle='#fff';g.font='bold 21px monospace';g.textAlign='center';g.fillText(b.t,b.x+b.w/2,b.y+b.h/2+7)})}
