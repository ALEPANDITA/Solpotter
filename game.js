const cv=document.getElementById('c'),g=cv.getContext('2d'),W=960,H=540;cv.width=W;cv.height=H;g.imageSmoothingEnabled=false;
const SP={sol:{idle:'sol_idle',walk:'sol_walk',cry:'sol_cry'},ale:{idle:'ale_idle',wave:'ale_wave',spell:'ale_spell',party:'ale_party'},drg:{idle:'drg'},prof:{idle:'prof'},jimin:{idle:'jimin'},jungkook:{idle:'jungkook'},suga:{idle:'suga'}};
const IM={};let M='load',si=0,qi=0,T=0,fade=0,shake=0,G=null,txt='',ty=0,cur=null,fx=[],down=false,msg='',msgT=0,gone={},AN=[],bx=W-40,by=120,panel=false,drag=null,mpause=false,vol=.6,mi=0,manual=null,pi=0,started=0,INV=[],paused=false,muted=false,sub='',curTrack='';function got(k){if(INV.includes(k))return;INV.push(k);burst(W-60,30,'#ffd66b',30);sfx('ding');say('Obtuviste: '+ITEMS[k][1].split('.')[0])}
const L=(k,s)=>new Promise(r=>{const i=new Image();i.onload=r;i.src=s;IM[k]=i});
Promise.all([...Object.keys(A).map(k=>L(k,'assets/spr_'+k+'.png')),...[1,2,3,4,5,6].map(i=>L('bg'+i,'assets/bg'+i+'.jpg'))]).then(()=>{M='title';requestAnimationFrame(loop)});
// ---- audio (pon tus canciones en /audio: theme.mp3, s1.mp3 ... s8.mp3; si no existen suena una melodía suave)
let ac,au,synth=0;const N=[440,523,587,659,784,880];
const avail=()=>SONGS.filter(o=>o[2]==1);
function src(){const L=avail();return L.length?L[pi%L.length][1]:null}
function play(f){if(au){au.onended=null;au.pause();au=null}if(muted||mpause)return;if(!f){synth=1;return}const a=new Audio(f);a.volume=vol;a.onended=()=>nextSong(1);a.onerror=()=>{const o=SONGS.find(s=>s[1]==f);if(o)o[2]=0;synth=1;setTimeout(()=>{if(avail().length)nextSong(0)},300)};a.play().then(()=>{au=a;synth=0}).catch(()=>{synth=1})}
function nextSong(d){const L=avail();if(!L.length){synth=1;return}pi=((pi+d)%L.length+L.length)%L.length;mpause=false;play(src())}
function track(){if(started)return;started=1;const go=()=>{if(avail().length)play(src());else synth=1};if(SONGS.some(o=>o[2]==null))setTimeout(go,700);else go()}
function tone(f,d=.25,v=.05){if(!ac||muted)return;const o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f;o.type='triangle';e.gain.value=v;e.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(e);e.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
setInterval(()=>{if(synth&&!muted&&!mpause)tone(N[Math.random()*6|0]/(Math.random()<.3?2:1),.9,.025)},520);
// ---- helpers
const burst=(x,y,c,n=24)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,s=60+Math.random()*220;fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,l:1,c,s:3+Math.random()*5})}};
const say=m=>{msg=m;msgT=2.2};
function spr(n,x,yb,h,ox=0,fr){const[cw,ch,sc,oxf]=A[n],f=fr==null?(T*8|0)%16:fr,H2=h*(sc||1),k=H2/ch;g.drawImage(IM[n],(f%4)*cw,(f>>2)*ch,cw,ch,x-cw*k/2+(oxf||0)*cw*k+ox,yb-H2,cw*k,H2)}
function wrap(s,w){const o=[];let l='';for(const t of s.split(' ')){if(g.measureText(l+t).width>w){o.push(l);l=''}l+=t+' '}o.push(l);return o}
function scene(i){si=i;qi=0;fade=1;M='seq';gone={};AN=[];CA={};flash=0;STORY[i].ch.forEach(c=>{if(!c[4])canim(c[0],'slide')});try{localStorage.setItem('sa',i)}catch(e){}track('s'+(i+1));next()}
function go(i){INV=[];for(let j=0;j<i;j++)STORY[j].seq.forEach(o=>{if(Array.isArray(o))(o[2]||'').split('|').filter(f=>f.startsWith('item:')).forEach(f=>INV.push(f.slice(5)))});scene(i)}
function mute(){muted=!muted;if(muted){if(au)au.pause()}else if(!mpause){if(au)au.play().catch(()=>{});else play(src())}}
function save(){try{const v=parseInt(localStorage.getItem('sa'));return isNaN(v)?-1:v}catch(e){return -1}}
function next(){const S=STORY[si];if(qi>=S.seq.length){si+1<STORY.length?scene(si+1):(M='end',track('theme'));return}
 cur=S.seq[qi++];if(Array.isArray(cur)){M='seq';txt=cur[1];ty=0;(cur[2]||'').split('|').forEach(f=>{if(f=='shake')shake=.8;else if(f.startsWith('item:'))got(f.slice(5));else if(f.startsWith('cast:'))cast(f.slice(5));else if(f.startsWith('sfx:'))sfx(f.slice(4));else if(f.startsWith('anim:')){const[,a,b]=f.split(':');canim(a,b)}})}else{M='game';G={...cur,t:0,n:0,v:0,it:[],lane:1,k:0,r:0,fails:0,p:0,ph:0,ty:0,t2:0};if(G.mode=='static')G.pos.forEach((p,i)=>G.it.push({x:p[0],y:p[1],vx:0,vy:0,e:G.em[i%G.em.length]}));if(G.mode=='drift')for(let i=0;i<G.need+1;i++)spawn();if(G.type=='L')track('carta');if(G.txt)say(G.txt)}}
function spawn(){const m=G.mode,E=[].concat(G.em),e=E[Math.random()*E.length|0];G.it.push(m=='fall'?{x:120+Math.random()*720,y:-30,vx:0,vy:150,e}:m=='star'?{x:W+20,y:40+Math.random()*160,vx:-300,vy:150,e}:{x:80+Math.random()*800,y:140+Math.random()*200,vx:(Math.random()-.5)*70,vy:(Math.random()-.5)*50,e})}
function win(){if(!G)return;if(G.cast)cast(G.cast);burst(W/2,260,'#ffd66b',60);tone(784,.5,.08);tone(1046,.7,.06);G=null;setTimeout(next,700)}
// ---- input
function pos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]}
addEventListener('pointerdown',e=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)()}ac.resume&&ac.resume();const[x,y]=pos(e);if(bubbleDown(x,y))return;down=true;
 if(M=='title'||paused){if(M=='title'&&curTrack!='theme')track('theme');const b=btns().find(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h);if(b){tone(600,.1);b.f()}return}
 if((M=='seq'||M=='game')&&x<50&&y<36){paused=true;return}
 if(INV.length&&y<44&&x>W-20-INV.length*46&&M!='end'){const i=Math.floor((W-x-10)/46);if(M=='game'&&G&&G.type=='U'){if(INV[i]&&INV[i]==G.item){sfx('unlock');win()}else say('Eso no abre la caja');return}if(INV[i]){say(ITEMS[INV[i]][1]);tone(700,.15)}return}
 if(M=='end'){M='title';sub='';track('theme')}
 else if(M=='seq'){const full=ty>=txt.length;if(full){tone(660,.1);next()}else ty=txt.length}
 else if(M=='game'&&G)tap(x,y)});
addEventListener('pointerup',()=>{if(drag){if(!drag.moved)panel=!panel;drag=null;return}down=false;if(M=='game'&&G&&G.type=='H'&&G.v>0)release()});
function tap(x,y){const t=G.type;if(t=='B'){G.p++;sfx('page');if(G.p>=G.pages.length)win()}if(t=='L'){sfx('page');if(G.ph==0){sfx('unlock');G.ph=A.sobre?2:1;G.t2=0;G.ty=0;G.p=0}else if(G.ph==1){const pg=LETTER[G.p];if(G.ty<pg.length)G.ty=pg.length;else{G.p++;G.ty=0;if(G.p>=LETTER.length){track('s'+(si+1));win()}}}}
 if(t=='T'){for(const o of G.it)if(!o.d&&(G.any||Math.hypot(o.x-x,o.y-y)<75)){o.d=1;G.n++;if(G.any)(G.lit=G.lit||[]).push({x:o.x,y:o.y});burst(o.x,o.y,'#fff3a0',26);sfx('pop');if(!G.any)AN.push({k:'pop',x:o.x,y:o.y,e:o.e,t:0,d:.5});AN.push({k:'ring',x:o.x,y:o.y,t:0,d:.5,r:50,c:'#ffd66b'});tone(520+G.n*90,.2,.07);if(G.n>=G.need)win();break}}
 if(t=='D'){G.lane=Math.max(0,Math.min(2,G.lane+(x<W/2?-1:1)));tone(330,.1)}
 if(t=='S'){const r=G.r;if(r>8&&r<50){G.n++;burst(430,300,'#7dff9b',30);cast('shield');tone(660,.3,.08);if(G.n>=G.need)win()}else say('¡Casi! Espera a que llegue al centro')}
 if(t=='M'){G.v=Math.min(1,G.v+.055);burst(300+Math.random()*260,260,Math.random()<.5?'#7dff9b':'#ffd66b',3);tone(300+G.v*500,.08,.04);shake=.15;if(G.v>=1){burst(480,250,'#7dff9b',80);burst(480,250,'#ffd66b',60);win()}}}
function release(){const v=G.v;G.v=0;if(G.blow){say('¡Sigue soplando hasta llenar la barra!');return}const z=G.zone,w=G.fails*.05;
 if(v>=z[0]-w&&v<=z[1]+w){burst(300,230,G.glow,40);win()}else{G.fails++;say(v>z[1]?'¡Te pasaste! Inténtalo otra vez':'¡Más fuerza! Inténtalo otra vez')}}
// ---- update/draw
let lastErr='',errT=0,last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;T+=dt;try{upd(dt);draw()}catch(e){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;AN=[];CA={};flash=0;fade=0;lastErr=String(e&&e.message||e).slice(0,70);errT=6;console.error(e)}if(errT>0){errT-=dt;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='rgba(0,0,0,.7)';g.fillRect(0,H-20,W,20);g.fillStyle='#ff8a8a';g.font='12px monospace';g.textAlign='left';g.fillText('⚠ '+lastErr,6,H-6);g.restore()}requestAnimationFrame(loop)}
function upd(dt){if(paused)return;for(const k in CA){CA[k].t+=dt;if(CA[k].t>=CA[k].d)delete CA[k]}flash=Math.max(0,flash-dt*1.2);AN.forEach(a=>a.t+=dt);shake=Math.max(0,shake-dt);fade=Math.max(0,fade-dt);msgT-=dt;if(M=='seq')ty+=dt*38;fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g==null?120:p.g)*dt;p.l-=dt*.9});fx=fx.filter(p=>p.l>0);
 if(M!='game'||!G)return;G.t+=dt;const t=G.type;
 if(t=='T'){if(G.mode=='fall'||G.mode=='star'){G.k+=dt;if(G.k>1.1&&G.it.filter(o=>!o.d).length<2){G.k=0;spawn()}}
  G.it.forEach(o=>{o.x+=o.vx*dt;o.y+=o.vy*dt;if(G.mode=='fall'&&o.y>H-110&&!o.m){o.m=1;sfx('thud');burst(o.x,H-110,'#c9b38a',10)}if(G.mode=='drift'){if(o.x<60||o.x>900)o.vx*=-1;if(o.y<120||o.y>380)o.vy*=-1}});G.it=G.it.filter(o=>!o.d&&o.y<H&&o.x>-60)}
 if(t=='H'&&down){G.v=Math.min(1,G.v+dt*(G.blow?.35:.6));if(G.blow&&G.v>=1){G.v=0;burst(480,240,'#ffd66b',90);burst(480,240,'#fff',50);win()}}
 if(t=='D'){G.k+=dt;if(G.k>.8){G.k=0;G.it.push({l:Math.random()*3|0,y:-30})}G.it.forEach(o=>{o.y+=290*dt;if(o.y>380&&o.y<470&&o.l==G.lane&&!o.d){o.d=1;shake=.3;sfx('boom');flash=.5;G.t=Math.max(0,G.t-2.5);say('¡La magia de la amistad te protege!');burst(LN[G.lane],420,'#ff9b3d',30)}});G.it=G.it.filter(o=>o.y<H);if(G.t>=G.time)win()}
 if(t=='S'){G.r=125*(1-(G.t%1.5)/1.5)}
 if(t=='M'){G.v=Math.max(0,G.v-dt*.12)}if(t=='L'){if(G.ph==1){G.ty+=dt*20;if(Math.random()<.15)fx.push({x:rn(100,860),y:H,vx:0,vy:-45,l:2.5,c:'#ffd66b',s:3,g:0})}if(G.ph==2){G.t2+=dt;if(G.t2*8>=16)G.ph=1}}}
const LN=[300,480,660];
function draw(){g.save();g.clearRect(0,0,W,H);if(M=='load'){g.fillStyle='#0b0724';g.fillRect(0,0,W,H);g.fillStyle='#ffd66b';g.font='bold 26px monospace';g.textAlign='center';g.fillText('Cargando magia...',W/2,H/2);g.restore();return}
 if(shake>0)g.translate((Math.random()-.5)*14*shake,(Math.random()-.5)*14*shake);
 const S=STORY[Math.min(si,STORY.length-1)];g.drawImage(IM['bg'+(M=='title'||M=='end'?(M=='end'?6:1):S.bg)],0,0,W,H);
 g.fillStyle='rgba(255,214,107,.5)';for(let i=0;i<28;i++){g.fillRect((i*137+T*14*(1+i%3))%W,(i*91+Math.sin(T+i)*30+T*(6+i%5)*-1+H*3)%H,3,3)}
 if(M=='title'){spr('sol_idle',140,480,340);spr('ale_idle',830,480,280);title()}
 else if(M=='end'){spr('sol_cry',320,500,320);spr('ale_party',640,500,290);endScr()}
 else{const D=G&&G.type=='D',drgAfter=S.after&&S.seq.findIndex(o=>Array.isArray(o)&&o[1].startsWith(S.after))<qi;
  S.ch.forEach(([id,an,x,h,sh])=>{if(id=='drg'&&drgAfter&&!CA.drg)return;if(sh){const k=S.seq.findIndex(o=>Array.isArray(o)&&o[1].startsWith(sh));if(!(k>=0&&k<qi))return}let X=x*W;if(D&&id=='sol')X=LN[G.lane];if(id=='drg'&&G&&G.type=='M')X+=Math.sin(T*30)*5;{const yb=id=='drg'?480:495,c=CA[id];if(c)charFX(c,SP[id][an],X,yb,h,id);else spr(SP[id][an],X,yb,h)}});
  drawAN();if(G)game();dlg()}
 fx.forEach(p=>{g.globalAlpha=Math.max(0,p.l);g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s,p.s)});g.globalAlpha=1;
 if(M!='title'&&M!='end'){g.fillStyle='rgba(10,6,30,.6)';g.fillRect(0,0,W,34);g.fillStyle='#ffd66b';g.font='bold 16px monospace';g.textAlign='left';g.fillText('❚❚',10,23);g.fillText('✦ '+(si+1)+'/'+STORY.length+'  '+S.t,56,23);g.font='26px serif';g.textAlign='right';INV.forEach((k,i)=>g.fillText(ITEMS[k][0],W-14-i*46,27));if(M=='seq'&&msgT>0){g.fillStyle='rgba(10,6,30,.88)';g.fillRect(140,60,680,48);g.fillStyle='#fff';g.font='bold 18px monospace';g.textAlign='center';g.fillText(msg,W/2,90)}}
 if(paused){g.fillStyle='rgba(5,3,15,.82)';g.fillRect(0,0,W,H);g.fillStyle='#ffd66b';g.font='bold 40px monospace';g.textAlign='center';g.fillText('PAUSA',W/2,105);drawBtns()}if(flash>0){g.fillStyle='rgba(255,255,255,'+Math.min(1,flash)+')';g.fillRect(0,0,W,H)}drawBubble();if(fade>0){g.fillStyle='rgba(5,3,15,'+fade+')';g.fillRect(0,0,W,H)}g.restore()}
function title(){g.textAlign='center';if(sub=='chap'){g.fillStyle='rgba(8,4,28,.9)';g.fillRect(0,0,W,H);g.fillStyle='#ffd66b';g.font='bold 34px monospace';g.fillText('Capítulos',W/2,62);drawBtns();return}
g.fillStyle='rgba(8,4,28,.55)';g.fillRect(180,22,600,150);g.fillStyle='#ffd66b';g.font='bold 54px monospace';g.fillText('SOL & ALEPANDA',W/2,88);g.fillStyle='#fff';g.font='22px monospace';g.fillText('El cumpleaños de una estrella',W/2,128);drawBtns()}
function endScr(){if(Math.random()<.5)fx.push({x:Math.random()*W,y:-10,vx:(Math.random()-.5)*40,vy:80,l:3,c:['#ffd66b','#c77dff','#7dff9b','#ff7da8'][Math.random()*4|0],s:6});g.textAlign='center';g.fillStyle='rgba(8,4,28,.7)';g.fillRect(120,50,720,240);g.fillStyle='#ffd66b';g.font='bold 34px monospace';g.fillText(END_TEXT[0],W/2,105);g.fillStyle='#fff';g.font='20px monospace';let y=150;for(const l of END_TEXT.slice(1))for(const w of wrap(l,640)){g.fillText(w,W/2,y);y+=28}g.font='14px monospace';g.fillStyle='#aaa';g.fillText('toca para volver al inicio',W/2,H-14)}
function dlg(){if(M!='seq')return;const sp=cur[0];g.fillStyle='rgba(10,6,30,.88)';g.fillRect(40,400,880,120);g.strokeStyle='#ffd66b';g.lineWidth=3;g.strokeRect(40,400,880,120);
 if(sp){g.fillStyle={SOL:'#ffd66b',ALEPANDA:'#7dff9b',JIMIN:'#ffe6a7',JUNGKOOK:'#ff9b3d',SUGA:'#9aa8ff'}[sp]||'#c77dff';g.fillRect(56,386,sp.length*16+24,28);g.fillStyle='#0b0724';g.font='bold 18px monospace';g.textAlign='left';g.fillText(sp,68,406)}
 g.fillStyle='#fff';g.font=(sp?'':'italic ')+'21px monospace';g.textAlign='left';wrap(txt.slice(0,ty|0),810).slice(0,3).forEach((l,i)=>g.fillText(l,62,438+i*30));if(ty>=txt.length&&(T*2|0)%2){g.fillStyle='#ffd66b';g.fillText('▼',890,505)}}
function bar(v,z){g.fillStyle='rgba(10,6,30,.85)';g.fillRect(280,360,400,26);if(z){g.fillStyle='#ffd66b';g.fillRect(280+z[0]*400,360,(z[1]-z[0])*400,26)}g.fillStyle='rgba(125,255,155,.85)';g.fillRect(282,364,396*v,18);g.strokeStyle='#fff';g.strokeRect(280,360,400,26)}
function game(){const t=G.type;
 if(t=='T'&&G.any){G.pos.forEach(([x,y])=>{g.fillStyle='#fff3d6';g.fillRect(x-5,y-4,10,34);g.fillStyle='#8a6a2a';g.fillRect(x-1,y-8,2,5)});(G.lit||[]).forEach(l=>{g.fillStyle='rgba(255,200,80,'+(.45+.1*Math.sin(T*9+l.x))+')';g.beginPath();g.arc(l.x,l.y-14,18,0,6.28);g.fill();g.fillStyle='#fff3a0';g.fillRect(l.x-3,l.y-22,6,12)})}
 if(t=='T')G.it.forEach(o=>{const w=Math.sin(T*4+o.x*.05);g.fillStyle='rgba(255,230,140,'+(.22+.1*w)+')';g.beginPath();g.arc(o.x,o.y,(G.mode=='static'?46:40)+(G.t>10&&G.mode=='static'?14*Math.abs(Math.sin(T*3)):0)+4*w,0,6.28);g.fill();g.strokeStyle='rgba(255,243,160,.7)';g.lineWidth=2;g.stroke();g.font='62px serif';g.textAlign='center';if(!G.any)g.fillText(o.e,o.x,o.y+21+w*3)});
 if(t=='H'){bar(G.v,G.zone);if(G.v>0){g.fillStyle=G.glow||'#fff3a0';g.globalAlpha=.8;g.beginPath();g.arc(300,230,10+G.v*45,0,6.28);g.fill();g.globalAlpha=1}}
 if(t=='D')G.it.forEach(o=>{g.fillStyle='#ff6a1a';g.beginPath();g.arc(LN[o.l],o.y,22,0,6.28);g.fill();g.fillStyle='#ffd66b';g.beginPath();g.arc(LN[o.l],o.y,12,0,6.28);g.fill()}),(g.fillStyle='#7dff9b',g.fillRect(280,48,400*G.t/G.time,10));
 if(t=='S'){g.strokeStyle='#7dff9b';g.lineWidth=5;g.beginPath();g.arc(430,300,G.r,0,6.28);g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(430,300,30,0,6.28);g.stroke();g.fillStyle='#fff';g.font='18px monospace';g.textAlign='center';g.fillText(G.n+'/'+G.need,430,300)}
 if(t=='L'){g.fillStyle='rgba(5,3,15,.82)';g.fillRect(0,0,W,H);
 if(G.ph==0){if(A.ale_letter)spr('ale_letter',480,500,340);else{g.font='120px serif';g.textAlign='center';g.fillText('✉️',480,300+Math.sin(T*3)*8)}g.fillStyle='#ffd66b';g.font='bold 20px monospace';g.textAlign='center';g.fillText('Toca para abrir la carta',480,H-24)}
 else if(G.ph==2)spr('sobre',480,500,340,0,Math.min(15,G.t2*8|0));
 else{const pg=LETTER[Math.min(G.p,LETTER.length-1)];g.fillStyle='#f3e3b8';g.fillRect(140,34,680,420);g.strokeStyle='#a8791f';g.lineWidth=6;g.strokeRect(140,34,680,420);g.fillStyle='#4a2f10';g.font='italic 23px monospace';g.textAlign='left';pg.slice(0,G.ty|0).split('\n').flatMap(par=>par?wrap(par,610):['']).forEach((l,i)=>g.fillText(l,176,84+i*28));g.font='13px monospace';g.textAlign='center';g.fillStyle='#8a6a2a';g.fillText((G.p+1)+'/'+LETTER.length+(G.ty>=pg.length?'   toca para continuar ▶':''),480,442)}}
 if(t=='U'){g.font='110px serif';g.textAlign='center';g.globalAlpha=.8+.2*Math.sin(T*4);g.fillText('🎁',480,330);g.globalAlpha=1}
 if(t=='B'){const p=G.pages[Math.min(G.p,G.pages.length-1)];g.fillStyle='rgba(10,6,30,.92)';g.fillRect(100,44,760,350);g.strokeStyle='#ffd66b';g.lineWidth=4;g.strokeRect(100,44,760,350);g.save();g.beginPath();g.rect(116,60,728,260);g.clip();g.drawImage(IM['bg'+p[0]],116,60,728,260);p[1].forEach(([id,an,x,h])=>spr(SP[id][an],x,312,h));g.restore();g.fillStyle='#fff';g.font='italic 19px monospace';g.textAlign='center';wrap(p[2],700).forEach((l,i)=>g.fillText(l,480,348+i*24));g.fillStyle='#ffd66b';g.font='12px monospace';g.fillText('toca para pasar la página ▶  '+(Math.min(G.p,G.pages.length-1)+1)+'/'+G.pages.length,480,384)}
 if(t=='M'){bar(G.v);g.fillStyle='#7dff9b';g.globalAlpha=.6;g.beginPath();g.arc(560,250,12+G.v*60,0,6.28);g.fill();g.globalAlpha=1}
 {const m=(msgT>0?msg:G.txt)+(t=='T'&&G.need>1&&msgT<=0?'   ['+G.n+'/'+G.need+']':'');if(m&&t!='B'&&t!='L'){g.fillStyle='rgba(10,6,30,.85)';g.fillRect(90,70,780,44);g.fillStyle='#fff';g.font='bold 19px monospace';g.textAlign='center';g.fillText(m,W/2,98)}}}

function btns(){
 if(M=='title'&&sub=='chap')return STORY.map((o,i)=>({x:50+(i%2)*430,y:88+(i>>1)*70,w:400,h:56,t:(i+1)+'. '+o.t,f:()=>go(i)})).concat([{x:330,y:H-58,w:300,h:44,t:'« Volver',f:()=>{sub=''}}]);
 if(M=='title'){const b=[{t:'▶ Comenzar',f:()=>go(0)}];if(save()>0)b.push({t:'⏩ Continuar',f:()=>go(save())});b.push({t:'📖 Capítulos',f:()=>{sub='chap'}},{t:'🎵 Música: '+(muted?'no':'sí'),f:mute});return b.map((o,i)=>({x:300,y:200+i*64,w:360,h:52,...o}))}
 if(paused)return[{t:'▶ Continuar',f:()=>{paused=false}},{t:'↻ Reiniciar capítulo',f:()=>{paused=false;go(si)}},{t:'🎵 Música: '+(muted?'no':'sí'),f:mute},{t:'⌂ Menú principal',f:()=>{paused=false;M='title';sub='';G=null;track('theme')}}].map((o,i)=>({x:300,y:140+i*76,w:360,h:56,...o}));
 return[]}
function drawBtns(){btns().forEach(b=>{g.fillStyle='rgba(20,10,60,.92)';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle='#ffd66b';g.lineWidth=3;g.strokeRect(b.x,b.y,b.w,b.h);g.fillStyle='#fff';g.font='bold 21px monospace';g.textAlign='center';g.fillText(b.t,b.x+b.w/2,b.y+b.h/2+7)})}

// ---- animaciones de hechizos
const rn=(a,b)=>a+Math.random()*(b-a);
function who(id,dx=0,dy=0){const S=STORY[si],c=S.ch.find(o=>o[0]==id)||S.ch[0];return[c[2]*W+dx,495-c[3]*.55+dy]}
function em(x,y,c,n,s,l,gr,sz){for(let i=0;i<n;i++){const a=rn(0,6.28),v=rn(s*.3,s);fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:l||1,c,s:sz||rn(3,6),g:gr})}}
function cast0(k){const sf={lumos:'magic',orb:'magic',smoke:'poof',shield:'ding',natura:'magic',union:'magic',star:'boom',petals:'sparkle',bolt:'zap',const:'sparkle',wish:'magic',vanish:'boom'}[k];if(sf)sfx(sf);const[sx,sy]=who('sol',-50,-40),[ax,ay]=who('ale',60,-50),A1=o=>AN.push({t:0,d:1.2,...o}),Y='#ffd66b',G2='#7dff9b';
 if(k=='lumos'){A1({k:'orb',x:sx,y:sy,r:24,c:Y,up:110,d:2.2});A1({k:'ring',x:sx,y:sy,r:130,c:'#fff3a0'});em(sx,sy,Y,40,200,1.3,-30);tone(880,.6,.06)}
 if(k=='orb'){A1({k:'orb',x:sx,y:sy,r:30,c:Y,up:0,d:2.4});A1({k:'ring',x:sx,y:sy,r:150,c:'#fff3a0'});em(sx,sy,Y,50,220,1.4,-20);tone(990,.6,.06)}
 if(k=='smoke'){A1({k:'puff',x:ax-30,y:ay,d:1.8});em(ax,ay,'#8fd18f',35,140,1.5,-25,7);tone(180,.4,.06)}
 if(k=='shield'){const[x,y]=who('ale',0,0);A1({k:'shield',x,y,r:115,d:1.1});A1({k:'ring',x,y,r:170,c:G2});tone(440,.3,.07)}
 if(k=='natura'){A1({k:'roots',x:ax-70,y:480,d:3});A1({k:'ring',x:ax,y:ay,r:300,c:G2,d:1.6});em(ax,ay,G2,90,320,2,-40,5);em(ax,ay,Y,40,260,2,-30,4);shake=.6;tone(330,.9,.08)}
 if(k=='union'){A1({k:'orb',x:sx,y:sy,r:34,c:Y,d:1.8});A1({k:'orb',x:ax,y:ay,r:34,c:G2,d:1.8});A1({k:'ring',x:(sx+ax)/2,y:sy,r:200,c:Y});em((sx+ax)/2,sy,Y,60,260,1.5,-30);tone(1046,.8,.07)}
 if(k=='star'){flash=.7;canim('drg','shake',1.4);A1({k:'star',x:480,y:210,r:230,d:2.6});em(480,210,G2,80,360,1.8,-40,5);em(480,210,Y,80,360,1.8,-40,5);shake=.8;tone(660,1,.08)}
 if(k=='vanish'){canim('drg','die');flash=1;shake=1;const[x,y]=who('drg',0,0);A1({k:'ring',x,y,r:260,c:Y,d:1.4});em(x,y,Y,70,300,2,-70,5);em(x,y,G2,70,300,2,-70,5);tone(220,1,.07)}
 if(k=='petals'){const[x,y]=who('jimin',0,-40);['#fff0c8','#ffd1dc','#ffd66b'].forEach(c=>em(x,y,c,14,120,2.4,35,6));A1({k:'ring',x,y,r:90,c:'#fff0c8'});tone(760,.5,.05)}
 if(k=='bolt'){const[x,y]=who('jungkook',-45,-40);A1({k:'bolt',x,y,d:.9});em(x,y,'#ffe14d',30,260,.8,0,4);tone(140,.3,.08)}
 if(k=='const'){const[x,y]=who('suga',-150,-70);A1({k:'const',x,y,d:3.2});em(x,y,'#9aa8ff',25,90,2,-15,4);tone(520,.7,.05)}
 if(k=='wish'){A1({k:'star',x:480,y:200,r:170,d:2.2});A1({k:'ring',x:480,y:200,r:300,c:Y,d:1.6});em(480,200,Y,90,340,2,-40,5);tone(1046,1,.08)}}
function drawAN(){AN.forEach(a=>{const p=Math.min(1,a.t/a.d),al=p<.5?1:Math.max(0,2-2*p);g.save();g.globalAlpha=al;
 if(a.k=='sheet'){g.globalAlpha=p>.9?(1-p)*10:1;spr(a.n,a.x,a.y+a.h/2,a.h,0,Math.min(15,p*16|0))}
 else if(a.k=='ring'){g.strokeStyle=a.c;g.lineWidth=4;g.beginPath();g.arc(a.x,a.y,a.r*p+8,0,6.28);g.stroke()}
 else if(a.k=='pop'){g.font=(62+80*p)+'px serif';g.textAlign='center';g.fillText(a.e,a.x,a.y+21);for(let i=0;i<8;i++){const an=i*.785;g.fillStyle='#fff3a0';g.fillRect(a.x+Math.cos(an)*(30+70*p),a.y+Math.sin(an)*(30+70*p),6,6)}}
 else if(a.k=='orb'){const r=a.r*(.5+.5*Math.min(1,p*3)),y=a.y-p*a.up,gr=g.createRadialGradient(a.x,y,2,a.x,y,r*2);gr.addColorStop(0,'#fff');gr.addColorStop(.35,a.c);gr.addColorStop(1,'rgba(255,214,107,0)');g.fillStyle=gr;g.beginPath();g.arc(a.x,y,r*2,0,6.28);g.fill();for(let i=0;i<6;i++){const an=a.t*4+i*1.05;g.fillStyle='#fff8c8';g.fillRect(a.x+Math.cos(an)*r*1.6,y+Math.sin(an)*r*1.6,4,4)}}
 else if(a.k=='puff'){for(let i=0;i<5;i++){g.fillStyle='rgba(120,200,120,.5)';g.beginPath();g.arc(a.x+Math.cos(i*1.3)*35*p,a.y-30*p-i*6,18+34*p,0,6.28);g.fill()}}
 else if(a.k=='shield'){g.strokeStyle='#7dff9b';g.lineWidth=5;g.fillStyle='rgba(125,255,155,.18)';g.beginPath();for(let i=0;i<6;i++){const an=i*1.047+a.t*2;g.lineTo(a.x+Math.cos(an)*a.r*(.85+.15*Math.sin(a.t*12)),a.y+Math.sin(an)*a.r*(.85+.15*Math.sin(a.t*12)))}g.closePath();g.fill();g.stroke()}
 else if(a.k=='roots'){g.strokeStyle='#4dd96b';g.lineWidth=5;for(let i=0;i<6;i++){g.beginPath();for(let s=0;s<p*48;s++){const an=i*1.05+s*.28,r=s*5.5;g.lineTo(a.x+Math.cos(an)*r,a.y+Math.sin(an)*r*.45-s*1.2)}g.stroke()}}
 else if(a.k=='star'){const R=a.r*Math.min(1,p*4);g.translate(a.x,a.y);g.rotate(a.t);g.fillStyle='rgba(255,230,120,.85)';g.strokeStyle='#7dff9b';g.lineWidth=5;g.beginPath();for(let i=0;i<16;i++){const r=i%2?R*.42:R,an=i*.3927;g.lineTo(Math.cos(an)*r,Math.sin(an)*r)}g.closePath();g.fill();g.stroke()}
 else if(a.k=='bolt'&&p<.8){for(let b=0;b<3;b++){g.strokeStyle=b?'#fff':'#ffe14d';g.lineWidth=b?2:5;g.beginPath();let x=a.x,y=a.y;g.moveTo(x,y);for(let i=0;i<6;i++){x+=rn(-25,25);y-=rn(18,34);g.lineTo(x,y)}g.stroke()}}
 else if(a.k=='const'){const P=[[0,0],[40,-30],[85,-18],[120,-60],[95,-100],[50,-85]];g.strokeStyle='rgba(154,168,255,.8)';g.lineWidth=2;g.beginPath();P.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](a.x+x,a.y+y));g.stroke();P.forEach(([x,y])=>{g.fillStyle='#fff';g.fillRect(a.x+x-4,a.y+y-4,8,8)})}
 g.restore()});AN=AN.filter(a=>a.t<a.d)}

// ---- reproductor flotante de música (burbuja ♪)
SONGS.forEach(o=>{const a=new Audio();a.preload='metadata';a.onloadedmetadata=()=>{o[2]=1};a.onerror=()=>{o[2]=0};a.src=o[1]});
const PX=310,PY=110;
function setSong(d){nextSong(d)}
function togglePause(){mpause=!mpause;if(mpause){if(au)au.pause()}else if(!muted){if(au)au.play().catch(()=>{});else play(src())}}
function setVol(d){vol=Math.max(0,Math.min(1,vol+d));if(au)au.volume=vol}
function pbtns(){return[{x:PX+14,y:PY+72,w:96,h:48,t:'◀◀',f:()=>setSong(-1)},{x:PX+122,y:PY+72,w:96,h:48,t:mpause||muted?'▶':'❚❚',f:togglePause},{x:PX+230,y:PY+72,w:96,h:48,t:'▶▶',f:()=>setSong(1)},{x:PX+14,y:PY+130,w:60,h:38,t:'−',f:()=>setVol(-.1)},{x:PX+266,y:PY+130,w:60,h:38,t:'+',f:()=>setVol(.1)},{x:PX+292,y:PY+4,w:42,h:34,t:'✕',f:()=>{panel=false}}]}
function bubbleDown(x,y){if(M=='load')return false;if(panel){if(x>=PX&&x<=PX+340&&y>=PY&&y<=PY+176){const b=pbtns().find(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h);if(b){tone(600,.08);b.f()}return true}if(Math.hypot(x-bx,y-by)>=34){panel=false;return true}}
 if(Math.hypot(x-bx,y-by)<34){drag={ox:x-bx,oy:y-by,sx:x,sy:y,moved:false};return true}return false}
addEventListener('pointermove',e=>{if(!drag)return;const[x,y]=pos(e);if(Math.hypot(x-drag.sx,y-drag.sy)>8)drag.moved=true;if(drag.moved){bx=Math.max(28,Math.min(W-28,x-drag.ox));by=Math.max(28,Math.min(H-28,y-drag.oy))}});
function drawBubble(){if(M=='load')return;g.save();g.setTransform(1,0,0,1,0,0);const off=mpause||muted;g.globalAlpha=drag&&drag.moved?1:.88;g.fillStyle='rgba(20,10,60,.94)';g.strokeStyle='#ffd66b';g.lineWidth=3;g.beginPath();g.arc(bx,by,26,0,6.28);g.fill();g.stroke();
 if(!off){g.globalAlpha=.35;g.beginPath();g.arc(bx,by,28+3*Math.sin(T*4),0,6.28);g.stroke();g.globalAlpha=1}
 g.fillStyle='#ffd66b';g.font='bold 30px monospace';g.textAlign='center';g.fillText('♪',bx,by+10);if(off){g.strokeStyle='#ff6a6a';g.lineWidth=4;g.beginPath();g.moveTo(bx-15,by+15);g.lineTo(bx+15,by-15);g.stroke()}
 if(panel){g.globalAlpha=1;g.fillStyle='rgba(15,8,45,.96)';g.fillRect(PX,PY,340,176);g.strokeStyle='#ffd66b';g.lineWidth=3;g.strokeRect(PX,PY,340,176);g.fillStyle='#ffd66b';g.font='bold 18px monospace';g.textAlign='left';g.fillText('♪ Música',PX+14,PY+28);
  const L=avail(),nm=L.length?L[pi%L.length][0]+'  ('+(pi%L.length+1)+'/'+L.length+')':'Melodía suave del juego';g.fillStyle='#fff';g.font='15px monospace';g.fillText(nm.slice(0,34),PX+14,PY+58);
  pbtns().forEach(b=>{g.fillStyle='rgba(40,25,100,.95)';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle='#ffd66b';g.lineWidth=2;g.strokeRect(b.x,b.y,b.w,b.h);g.fillStyle='#fff';g.font='bold 22px monospace';g.textAlign='center';g.fillText(b.t,b.x+b.w/2,b.y+b.h/2+8)});
  g.font='15px monospace';g.fillStyle='#ffd66b';g.fillText('Volumen '+Math.round(vol*100)+'%',PX+170,PY+155);if(!L.length){g.fillStyle='#aaa';g.font='12px monospace';g.fillText('Pon tus .mp3 en la carpeta audio',PX+170,PY+170)}}
 g.restore()}

// ---- sonidos (sintetizados) y animaciones de personajes
let CA={},flash=0;
function canim(id,k,d){CA[id]={k,t:0,d:d||({fall:1.4,hop:.7,shake:.7,slide:.9,die:2.8,roar:1.6,fire:1.6,cast:1.6}[k]||1)}}
function charFX(c,n,X,yb,h,id){const p=c.t/c.d;let dx=0,dy=0,r=0,sc=1,al=1;const SH={fall:['ale_fall','ale'],cast:['sol_cast','sol'],die:['drg_die','drg'],roar:['drg_roar','drg'],fire:['drg_fire','drg']}[c.k];if(SH&&A[SH[0]]&&id==SH[1]){g.save();g.translate(X,yb);spr(SH[0],0,0,h,0,Math.min(15,p*16|0));g.restore();return}
 if(c.k=='fall'){if(p<.3){r=1.5*p/.3;dy=-35*Math.sin(p/.3*3.14)}else if(p<.75){r=1.5;dy=-7*Math.abs(Math.sin((p-.3)*16))*(1-p)}else r=1.5*(1-(p-.75)/.25)}
 else if(c.k=='hop')dy=-55*Math.abs(Math.sin(p*6.28));
 else if(c.k=='shake'||c.k=='roar'||c.k=='fire')dx=Math.sin(p*70)*9*(1-p);
 else if(c.k=='slide'){dx=(X<W/2?-1:1)*(1-p)*(1-p)*330;al=Math.min(1,p*3)}
 else if(c.k=='die'){sc=1-p*p*.8;al=p<.5?(Math.floor(p*34)%2?1:.3):1-(p-.5)/.5;dx=Math.sin(p*90)*12*(1-p)}
 g.save();g.translate(X+dx,yb+dy);g.rotate(r);g.scale(sc,sc);g.globalAlpha*=Math.max(0,al);spr(n,0,0,h);g.restore()}
function nz(d,v,f0,f1){if(!ac||muted)return;const b=ac.createBuffer(1,Math.max(1,ac.sampleRate*d|0),ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),e=ac.createGain();s.buffer=b;fl.type='lowpass';fl.frequency.setValueAtTime(f0,ac.currentTime);fl.frequency.exponentialRampToValueAtTime(f1,ac.currentTime+d);e.gain.value=v;s.connect(fl);fl.connect(e);e.connect(ac.destination);s.start()}
function sl(f0,f1,d,v,type){if(!ac||muted)return;const o=ac.createOscillator(),e=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,ac.currentTime);o.frequency.exponentialRampToValueAtTime(f1,ac.currentTime+d);e.gain.setValueAtTime(v,ac.currentTime);e.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(e);e.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
function sfx(k){try{({
 fall:()=>{sl(600,90,.7,.1,'triangle');setTimeout(()=>{nz(.25,.25,500,60);sl(120,50,.25,.15)},620)},
 thud:()=>{nz(.2,.22,400,60);sl(110,45,.2,.14)},
 pop:()=>sl(500,1200,.12,.09,'square'),
 poof:()=>nz(.5,.18,2500,200),
 magic:()=>[523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>tone(f,.35,.05),i*70)),
 sparkle:()=>[1318,1568,2093].forEach((f,i)=>setTimeout(()=>tone(f,.25,.04),i*60)),
 roar:()=>{sl(140,55,1.1,.14,'sawtooth');nz(1,.12,900,100)},
 fire:()=>nz(.9,.14,3000,300),
 boom:()=>{nz(.9,.3,700,40);sl(90,30,.8,.2)},
 zap:()=>{sl(1800,200,.25,.07,'sawtooth');nz(.15,.1,4000,500)},
 whoosh:()=>nz(.6,.1,200,3000),
 ding:()=>{tone(1046,.4,.07);setTimeout(()=>tone(1568,.5,.06),90)},
 unlock:()=>{sl(300,700,.1,.1,'square');setTimeout(()=>sfx('magic'),150)},
 page:()=>nz(.18,.08,3000,800)}[k]||(()=>{}))()}catch(e){}}

// ---- hojas de efectos hechas en pixel art (si existen en assets, reemplazan al efecto del juego)
const FXP={lumos:'sol',orb:'sol',union:'sol',smoke:'ale',shield:'ale',natura:'ale',star:'c',vanish:'drg',petals:'jimin',bolt:'jungkook',const:'suga',wish:'c'},FXH={lumos:240,orb:260,union:300,smoke:260,shield:320,natura:520,star:540,vanish:460,petals:280,bolt:320,const:280,wish:540};
function cast(k){const n0=AN.length;cast0(k);const n='fx_'+k;if(A[n]){AN.length=n0;let[x,y]=FXP[k]=='c'?[480,260]:who(FXP[k],0,-20);if(k=='natura'){x=(who('ale',0,0)[0]+who('drg',0,0)[0])/2;y=495-(FXH.natura||520)/2+10}AN.push({k:'sheet',n,x,y,h:FXH[k]||300,t:0,d:1.7})}
 if(A.sol_cast&&(k=='lumos'||k=='orb'||k=='union'))canim('sol','cast',1.6)}

// ---- divide textos largos en varias cajas de diálogo (máx. ~190 letras)
STORY.forEach(s=>{const o=[];s.seq.forEach(l=>{if(Array.isArray(l)&&l[1].length>190){const ps=l[1].match(/[^.!?…]+[.!?…]+[»”)]?\s*|[^.!?…]+$/g)||[l[1]];let c='';const out=[];ps.forEach(p=>{if((c+p).length>190&&c){out.push(c.trim());c=''}c+=p});if(c.trim())out.push(c.trim());out.forEach((t,i)=>o.push(i?[l[0],t]:[l[0],t,l[2]]))}else o.push(l)});s.seq=o});
