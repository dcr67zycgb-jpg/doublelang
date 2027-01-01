/* дракончик: спускается за прокруткой, перебегает страницу между блоками и пускает огонь из носа */
{const PI0=Math.PI,c=$('#drg'),c2=$('#drg2'),g1=c.getContext('2d'),g2=c2.getContext('2d'),mp=$('#mpv svg'),sm=()=>innerWidth<821,N=44,TH=PI0*4.5,P=s=>new Path2D(s),PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>x*x*(3-2*x);
const R1='#d8301f',R2='#a51510',GD='#f4b23a',GD2='#d98a1c',CR='#ffe8b6',TL='#1f8f7e',TL2='#56b79f',INK='#3a0d0a';
const A={chk:P('M-7 -4a7 7 0 1 1 7 7a4.5 4.5 0 1 1 -3 -7')};
let g=g1,W,H,D,S,S0,L,Lk=8.5,on=0,cm=0,m=0,th=0,dr=1,mY=-1e9,ly0=0,still=0,sq=$('.sq'),form=$('.nh [data-form]'),way=[],hd={x:-200,y:200},n=[],ph=0,leg=0,f=1,fx=1,ang=0,jw=0,fire=[],sp=0,raf=0,last=0,vis=1,bl=0,heat=0;
let fa=0,sm1=0,st0=null,pT=null,pS=0;const pins=[],rest=$('.rest'),top0=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const ox=()=>{let x=0,e=$('#mpv');while(e){x+=e.offsetLeft;e=e.offsetParent}return x};
const lay=()=>{W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,sm()?2:1.75);S=sm()?.62:cl(W/1440,.8,1.15);S0=S;L=Lk*S;c.width=W*D;c.height=H*D;
const q=sm()?[92,W-92]:[Math.max(38,(W-1240)/2-52),Math.min(W-38,W-(W-1240)/2+52)],r0=top0(rest);let k=0,pb=0;way=[];
[...rest.querySelectorAll(':scope>section')].filter(e=>e.offsetHeight).forEach(e=>{const t=top0(e),h=e.querySelector('.lp,h2')||e,a=pb||t-20,b=top0(h);const ex=e.id=='exams';way.push([t==r0?t+(sm()?30:44):a+(b-a)*.5,q[(k+1)%2],q[k%2]]);k++;if(ex&&mp&&!sm()){const x=ox(mp)+mp.clientWidth*.376;way.at(-1)[2]=x;k++;way.cx=x}else if(way.cx){way.at(-1)[1]=way.cx;way.cx=0}const w=e.querySelector('.wr')||e;pb=e.id=='reviews'?t+e.offsetHeight-60:top0(e)+e.offsetHeight-parseFloat(getComputedStyle(e).paddingBottom)});mY=mp?top0($('#mpv'))+$('#mpv').offsetHeight/2:-1e9;way.q=q;const xs=$('#exams'),xw=xs.firstElementChild;way.ex=0;if(!sm()){xs.style.setProperty('--et',Math.min(96,H-xw.offsetHeight-16)+'px');const et=Math.min(96,H-xw.offsetHeight-16);way.ex=top0(xs)+parseFloat(getComputedStyle(xs).paddingTop)-et}
hy0=sm()&&sq?top0(sq)+sq.offsetHeight*.44:0};
/* где дракон должен быть при такой прокрутке: в просвете бежит поперёк, вдоль блока спускается по краю */
const at=()=>{const s=scrollY,F=s+H*.56,r=sm()?190:270;if(!way.length)return[0,0];
const y0=way[0][0]-r,q=cl(s/Math.max(1,y0-H*.56));S=S0*(1+(sm()?.3:.5)*(1-q));L=Lk*S;
if(F<y0){const e=way[0][1];if(sm()){const y=hy0,z=ss(cl(s/170));return[W*.47+(W+150-W*.47)*z,y+z*40+ss(cl((s-170)/Math.max(1,y0-H*.56-170)))*(y0-y-40)]}return[W*.44+(e-W*.44)*ss(q),H*.77+q*(y0-H*.77)]}
let i=way.length-1;while(i&&F<way[i][0]-r)i--;const [y,a,b]=way[i],t=ss(cl((F-y+r)/(2*r)));if(F>y+r){const nx=way[i+1],e=nx?nx[0]-r:F+1,u=F-y-r;return sm()?[b,Math.min(y+Math.max(0,u-110)*2.2,F)]:[b+Math.sin(u/150)*14,Math.min(F-r+Math.min(u,r),F)]}
return[a+(b-a)*t,y-Math.sin(t*PI*3)*(sm()?7:12)]};
const init=p=>{const [x0,y]=p||at(),x=!p&&scrollY<9?-60:x0;hd={x:x-(x>W/2?-1:1)*60,y};n=Array.from({length:N},(_,i)=>({x:hd.x-(x>W/2?-1:1)*i*L,y:hd.y-i,f:x>W/2?-1:1}));f=x>W/2?-1:1;trl();hv=f>0?0:PI;ang=hv;ro=f>0?0:-PI;vl=0;st0=null;pw=0};
/* пагода HSK: винтовая линия сверху вниз, sin>0 - дракон спереди, меньше нуля - за пагодой */
/* остановка на уровнях: прилетел, встал за стеной, смотрит на человека */
const PO=[[0,0],[-5,38],[-26,78],[-34,120],[-10,158],[22,192],[24,232],[-8,262],[-58,262],[-104,240],[-140,252]],PL=(()=>{const o=[[0,0,0]];for(let i=0;i<PO.length-1;i++){const a=PO[Math.max(0,i-1)],b=PO[i],e=PO[i+1],d=PO[Math.min(PO.length-1,i+2)];for(let k=1;k<=16;k++){const t=k/16,h=j=>.5*(2*b[j]+(e[j]-a[j])*t+(2*a[j]-5*b[j]+4*e[j]-d[j])*t*t+(3*b[j]-a[j]-3*e[j]+d[j])*t*t*t),x=h(0),y=h(1),z=o.at(-1);o.push([x,y,z[2]+Math.hypot(x-z[0],y-z[1])])}}return o})(),PE=PL.at(-1)[2];
const pose=u=>{const d=u*PE;let i=1;while(i<PL.length-1&&PL[i][2]<d)i++;const a=PL[i-1],b=PL[i],t=(d-a[2])/(b[2]-a[2]||1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
const seat=()=>{if(sm()){const lt=$('#lch .ltb').getBoundingClientRect();if(lt.top>H*.24&&lt.top<H*.97)return{x:W*.52,y:lt.top+scrollY-62*S0/.62,k:2};const r=$('#rs2 svg').getBoundingClientRect(),k=r.width/1240,q=$('#rs2'),x=W*(.68-.42*q.scrollLeft/Math.max(1,q.scrollWidth-q.clientWidth)),tb=$('.lvt').getBoundingClientRect().bottom,y=r.top+(196-((x-r.left)/k-130)*.145)*k;return y>H*.34&&y<H*.82?{x,y:scrollY+Math.max(y-196*S,tb+88*S),k:1}:null}{const e=$('#levels'),v=e.firstElementChild,a=e.getBoundingClientRect(),b=v.getBoundingClientRect();if(a.top<=40&&a.bottom>H*1.1){const r=$('#rs2 svg').getBoundingClientRect(),k=r.width/1240;return{x:r.left+860*k,y:scrollY+Math.max(r.top+97*k-250*S0,150),k:1}}
const lo=$('.rest .lo'),a2=lo.parentElement.getBoundingClientRect();if(a2.top<=lo.offsetTop-0&&a2.top<130&&a2.bottom>H*.86){const a=lo.querySelector('h2').getBoundingClientRect(),u=lo.querySelector('p').getBoundingClientRect(),r=lo.querySelector('.lph').getBoundingClientRect(),x0=Math.max(a.left+a.width*.5,u.left+Math.min(u.width,570)),x=(x0+r.left)/2;if(r.left-x0>150*S0)return{x:r.left-98*S0,y:scrollY+H*.34,k:2}}}
return null};
/* след головы: тело идёт строго по нему, поэтому не складывается */
const smp=(t,d)=>{let i=t.length-1,p=t[i];while(i--){const q=t[i],l=Math.hypot(q.x-p.x,q.y-p.y);if(l>=d&&l){return{x:p.x+(q.x-p.x)*d/l,y:p.y+(q.y-p.y)*d/l}}d-=l;p=q}return p};
let jt=null,ja=0,js=1,jsd=0,sdr=1;const trl=()=>{tr=n.slice().reverse().map(e=>({x:e.x,y:e.y}));pl=0},mv=(a,y)=>a.forEach(e=>e.y+=y),
fol=dt=>{const e=tr.at(-1);if(Math.hypot(hd.x-e.x,hd.y-e.y)>2*S)tr.push({x:hd.x,y:hd.y});if(tr.length>900)tr.splice(0,300);let i=tr.length-1,p=hd,acc=0;n[0].x=hd.x;n[0].y=hd.y;for(let j=1;j<N;j++){let need=L;while(i>0||1){const q=tr[i],l=Math.hypot(q.x-p.x,q.y-p.y);if(l>=need||i==0){const t=l?need/l:0;p={x:p.x+(q.x-p.x)*t,y:p.y+(q.y-p.y)*t};break}need-=l;p=q;i--}n[j].x+=(p.x-n[j].x)*.8;n[j].y+=(p.y-n[j].y)*.8}for(let j=1;j<N;j++)n[j].f+=(n[j-1].f-n[j].f)*.25*dt},
/* летит дугой: за кадр голова доворачивает не больше, чем позволяет шея */
fly=(x,y,dt)=>{const dx=x-hd.x,dy=y-hd.y,d=Math.hypot(dx,dy);if(d<1.5){vl*=.8;return}let e=Math.atan2(dy,dx)-hv;e=Math.atan2(Math.sin(e),Math.cos(e));const lim=(.065+.05*Math.min(1,160*S/d)+vl*.0022)*dt,c=cl(.3+.7*Math.cos(e),.07,1),w=Math.min(d*(en?.15:.1),(sm()?15:24)*S*(en?3:d>H*.45?2.2:1.5))*c;hv+=cl(e,-lim,lim);vl+=(w-vl)*.16*dt;const v=Math.min(vl*dt,d),q=d<26*S?cl(1-d/(26*S)):0;hd.x+=(Math.cos(hv)*(1-q)+dx/d*q)*v;hd.y+=(Math.sin(hv)*(1-q)+dy/d*q)*v};
let en=0,ent=[0,0],tr=[],pl=0,hv=0,vl=0,pw=0,sd=1,ro=0,RM3=[1,0,0,0,1,0,0,0,1];
const sit=dt=>{const o=seat();if(!o||st0&&st0.k!=o.k){st0=null;pw=sm1=0;if(!o)return 0}const z=S*1.05;if(!st0)sd=hd.x<o.x?1:-1;else if(pw){const y=o.y-st0.y,x=o.x-st0.x;[...n,...fire,...tr,hd].forEach(e=>{e.x+=x;e.y+=y})}st0=o;o.d=sd;
const q0=pose(1),fx0=o.x+sd*q0[0]*z,fy=o.y+q0[1]*z;if(!pw){if(Math.hypot(fx0-hd.x,fy-hd.y)>16*S){o.tx=fx0;o.ty=fy;return 2}pw=.5}
pw=Math.min(PE,pw+Math.min((PE-pw)*.06+.25,Math.max(4,vl/z))*dt);const q=pose(1-pw/PE),x=o.x+sd*q[0]*z,y=o.y+q[1]*z,ox=hd.x,oy=hd.y;hd.x+=(x-hd.x)*.5;hd.y+=(y-hd.y)*.5;vl=Math.hypot(hd.x-ox,hd.y-oy)/dt;if(vl>.4)hv=Math.atan2(hd.y-oy,hd.x-ox);sp+=(vl-sp)*.15;sm1=cl(pw/PE*1.4-.4);return 1};
const geo=()=>{const b=mp.getBoundingClientRect(),k=b.width/425,sy=scrollY;return{x:b.left+160*k,t:b.top+sy+b.height*.1,e:b.top+sy+b.height*.9,k}},
hel=(o,a)=>{const q=cl(a,0,TH),v=q/TH,A=(56+69*v)*o.k+13*S,ex=a-q;return{x:o.x-A*Math.cos(q)+ex*A,y:o.t+(o.e-o.t)*v+Math.sin(q)*A*.17,A,s:Math.sin(q)}};
const PN=1000,CS=()=>way.ex?.19:.2,coil=dt=>{const sc=scrollY,F=sc+H*.56;still=sc==ly0?still+dt:0;if(sc!=ly0)sdr=sc>ly0?1:-1;ly0=sc;const was=on;let o,v;if(!mp)on=0;else if(way.ex){const u=sc-way.ex;on=u>-H*.42&&u<PN+H*.45?1:0;if(on){o=geo();v=cl((u+H*.3)/(PN+H*.16))}}else if(Math.abs(F-mY)>H*1.3)on=0;else{o=geo();const cy=(o.t+o.e)/2-sc;on=cy<H*.98&&cy>H*.02?1:0;v=cl((H*.8-cy)/(H*.55))}if(on){if(was&&pT!=null){const d=o.t-pT;o.dy=d;if(d){n.forEach(e=>e.y+=d);fire.forEach(e=>e.y+=d);if(en)hd.y+=d}}pT=o.t}else pT=null;
if(on&&!was)en=1;if(!on)en=0;cm+=((on&&!en?1:0)-cm)*.07*dt;Lk=8.5+7.5*cm;L=Lk*S;if(!on){m=0;return 0}
let to=Math.min(TH,v*TH+.7*Math.cos(v*TH));if(still>14&&(still>40||Math.sin(to)<.35||(to-2.5*PI)*sdr<0))to=cl(Math.round((to-PI/2)/2/PI)*2*PI+PI/2,sdr>0?2.5*PI:PI/2,sdr>0?TH:2.5*PI);
/* цепляется в ближайшем к себе витке, с той стороны, откуда прилетел */
if(en){if(!was)jsd=hd.x<o.x?0:PI;const k=(to-jsd)/2/PI;th=jsd+2*PI*cl(sdr>0?Math.floor(k-.6):Math.ceil(k+.6),0,jsd?1:2);m=0;const q=hel(o,th);ent=[q.x,q.y];if(Math.hypot(q.x-hd.x,q.y-hd.y)>46*S){n.forEach(e=>e.v=0);mv(tr,o.dy||0);return 2}en=0;dr=to>=th?1:-1;ja=th;jt=tr.concat({x:hd.x,y:hd.y});js=0;m=1}else if((to-th)*dr<-2.4){dr=-dr;m=0;jt=null}
const p=th;th+=cl((to-th)*.1,-CS(),CS())*dt;m=Math.min(1,m+.035*dt);if(jt&&(th-ja)*dr<0)dr=-dr;js+=.05*dt;const mm=m==1?Math.min(1,.3+js):ss(m)*.5;let a=th,pa=0;if(jt&&o.dy&&!en&&js>.06*dt)mv(jt,o.dy);
n.forEach((e,i)=>{if(jt&&(a-ja)*dr<0){const q=smp(jt,pa);pa+=L;e.x+=(q.x-e.x)*mm;e.y+=(q.y-e.y)*mm;e.v=1;return}const q=hel(o,a);e.x+=(q.x-e.x)*mm;e.y+=(q.y-e.y)*mm;e.f+=(cl(dr*q.s*2.2,-1,1)-e.f)*(m==1?1:.2);e.v=q.s>-.1&&a>=0;a-=dr*L/Math.hypot(q.A,(o.e-o.t)/TH)});
hd.x=n[0].x;hd.y=n[0].y;sp+=(Math.abs(th-p)/dt*hel(o,th).A-sp)*.15;return 1};
const wid=i=>{const t=i/(N-1);return S*(t<.12?13+t*50:19*Math.pow(1-(t-.12)/.88,.72)+1.5)};
const put=(d,fl,st,w)=>{if(fl){g.fillStyle=fl;g.fill(d)}if(st){g.strokeStyle=st;g.lineWidth=w||1.6;g.stroke(d)}};
const paw=(i,s,back)=>{if(i<ia||i>ib)return;const a=n[i],b=n[i-1],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,F2=a.f,nx=uy*F2,ny=-ux*F2,w=wid(i),p=leg+s*PI+(i>16?1.300:0),sw=Math.sin(p),up=Math.max(0,Math.cos(p));
const hx=a.X-nx*w*.55,hy=a.Y-ny*w*.55,k=S*(back?.92:1),kx=hx+ux*(sw*9+3)*k-nx*13*k,ky=hy+uy*(sw*9+3)*k-ny*13*k,qx=hx+ux*(sw*17-3)*k-nx*(27-up*10)*k,qy=hy+uy*(sw*17-3)*k-ny*(27-up*10)*k;
g.lineCap=g.lineJoin='round';g.strokeStyle=back?R2:R1;g.lineWidth=12*k;g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(kx,ky,qx,qy);g.stroke();
g.fillStyle=TL;g.beginPath();g.ellipse(kx-ux*5*k,ky-uy*5*k,8*k,3.500*k,Math.atan2(uy,ux)+.5*F2,0,7);g.fill();
g.strokeStyle=GD;g.lineWidth=3.600*k;[-.5,.25,1].forEach(z=>{g.beginPath();g.moveTo(qx,qy);g.lineTo(qx+(ux*Math.cos(z)-nx*Math.sin(z)*.5)*10*k-nx*4*k*(1-z),qy+(uy*Math.cos(z)-ny*Math.sin(z)*.5)*10*k-ny*4*k*(1-z));g.stroke()})};
let ia=0,ib=N-1;const clr=k=>{g=k;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(D,0,0,D,0,-scrollY*D)};
const draw=()=>{shape();const w=on?c.width:0;if(c2.width!=w){c2.width=w;c2.height=on?c.height:0}clr(g1);if(!on){if(sm1&&st0&&st0.k!=1)cloud();ia=0;ib=N-1;part();flame();return}clr(g2);
for(let i=N-1;i>=0;){const v=n[i].v;let j=i;while(j>0&&n[j-1].v==v)j--;g=v?g2:g1;ia=Math.max(0,j-1);ib=Math.min(N-1,i+1);if(j==0)ia=0;part(j==0);i=j-1}g=n[0].v?g2:g1;flame()};
const shape=()=>{
/* змейка: тело волной, волна бежит к хвосту */
n.forEach((a,i)=>{const b=n[Math.max(0,i-1)],e=n[Math.min(N-1,i+1)],dx=b.x-e.x,dy=b.y-e.y,l=Math.hypot(dx,dy)||1,t=i/(N-1);a.ux=dx/l;a.uy=dy/l;const o=Math.sin(i*.29-ph)*S*(4+17*t)*cl(i/7)*(1-.8*cm)*(1-.75*cl(pw/PE));a.X=a.x-a.uy*o;a.Y=a.y+a.ux*o});
n.forEach((a,i)=>{const b=n[Math.max(0,i-1)],e=n[Math.min(N-1,i+1)],dx=b.X-e.X,dy=b.Y-e.Y,l=Math.hypot(dx,dy)||1;a.ux=dx/l;a.uy=dy/l;const q=a.f<0?-1:1;a.q=q;a.h=Math.abs(a.f);a.nx=a.uy*q;a.ny=-a.ux*q;a.w=wid(i)})};
const part=(hh=1)=>{
paw(10,1,1);paw(24,0,1);
/* хвост-пламя */
if(ib==N-1){const z=n[N-1],ta=Math.atan2(-z.uy,-z.ux);g.save();g.translate(z.X,z.Y);g.rotate(ta+Math.sin(ph*1.2)*.25);g.scale(S,S);put(P('M-8 0C2 -14 18 -20 36 -20C28 -14 28 -10 32 -6C40 -8 48 -4 56 2C46 2 40 6 36 10C30 16 10 12 -8 0z'),TL);put(P('M-4 0C6 -7 16 -11 26 -11C21 -7 22 -3 26 0C32 0 36 1 41 3C32 4 24 8 -4 0z'),TL2);g.restore()}
/* гребень */
for(let i=Math.max(1,ia);i<Math.min(N-2,ib+1);i++){const a=n[i],k=a.w*.95+4*S,x=a.X+a.nx*a.w*.8*a.h,y=a.Y+a.ny*a.w*.8*a.h,h=(.55+.45*(1-i/N))*13*S*Math.max(.35,Math.abs(a.f));g.fillStyle=i%2?GD:'#ef8a22';g.beginPath();g.moveTo(x+a.ux*7*S,y+a.uy*7*S);g.quadraticCurveTo(x+a.nx*h*.8,y+a.ny*h*.8,x-a.ux*10*S+a.nx*h,y-a.uy*10*S+a.ny*h);g.quadraticCurveTo(x-a.ux*5*S,y-a.uy*5*S,x-a.ux*7*S,y-a.uy*7*S);g.fill()}
/* тело */
const side=(k,o)=>{for(let j=ia;j<=ib;j++){const i=o?ia+ib-j:j,a=n[i];const x=a.X+a.nx*a.w*k(i),y=a.Y+a.ny*a.w*k(i);j>ia||o?g.lineTo(x,y):g.moveTo(x,y)}};
g.lineJoin='round';g.beginPath();side(i=>n[i].q);side(i=>-n[i].q,1);g.closePath();g.fillStyle=R1;g.fill();
g.beginPath();side(()=>-1);side(i=>-1+.58*n[i].h,1);g.closePath();g.fillStyle=CR;g.fill();
g.beginPath();side(i=>-1+.58*n[i].h);side(i=>-1+.88*n[i].h,1);g.closePath();g.fillStyle=R2;g.globalAlpha=.55;g.fill();g.globalAlpha=1;
g.strokeStyle='#e0a457';g.lineWidth=1.5*S;g.beginPath();for(let i=Math.max(1,ia);i<Math.min(N-2,ib+1);i++){const a=n[i];g.moveTo(a.X-a.nx*a.w*.98,a.Y-a.ny*a.w*.98);g.lineTo(a.X-a.nx*a.w*(1-.55*a.h)+a.ux*2*S,a.Y-a.ny*a.w*(1-.55*a.h)+a.uy*2*S)}g.stroke();
g.strokeStyle=GD;g.lineWidth=1.5*S;g.lineCap='round';g.beginPath();for(let i=Math.max(1,ia);i<Math.min(N-3,ib+1);i++){const a=n[i],r=a.w*.36;[.58,.06].forEach((k,j)=>{const o=j?L*.5:0,x=a.X+a.nx*a.w*k-a.ux*o,y=a.Y+a.ny*a.w*k-a.uy*o;g.moveTo(x+a.nx*r,y+a.ny*r);g.quadraticCurveTo(x-a.ux*r*1.7,y-a.uy*r*1.7,x-a.nx*r,y-a.ny*r)})}g.stroke();
paw(9,0);paw(23,1);
/* огонь под мордой не прячем: сначала голова, потом пламя */
if(!hh)return;const h=n[0],k=S*1.14;g.save();g.translate(h.X,h.Y);g.scale(k,k);head(RM3,jw,bl>0?.12:1);g.restore()
};
/* голова объёмная: точки x - к носу, y - вниз, z - вбок; поворот честный, без подмены картинок */
const qm=([w,x,y,z])=>[1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)],qx=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]],qa=(a,x,y,z)=>{const s=Math.sin(a/2);return[Math.cos(a/2),x*s,y*s,z*s]},
ql=(a,b,t)=>{let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(d<0){b=b.map(v=>-v);d=-d}if(d>.9995)return b.map((v,i)=>a[i]+(v-a[i])*t);const o=Math.acos(d),s=Math.sin(o),p=Math.sin((1-t)*o)/s,q=Math.sin(t*o)/s;return a.map((v,i)=>v*p+b[i]*q)};
const DR=Array.from({length:36},(_,i)=>[Math.cos(i*PI/18),Math.sin(i*PI/18)]);
const head=(R,jo,ey)=>{const T=(x,y,z)=>[R[0]*x+R[1]*y+R[2]*z,R[3]*x+R[4]*y+R[5]*z,R[6]*x+R[7]*y+R[8]*z],
/* общий силуэт цепочки эллипсоидов [x,y,z,a,b,c] */
hull=(es,f,st,lw)=>{const q=es.map(e=>[T(e[0],e[1],e[2]),e[3],e[4],e[5]]);g.beginPath();DR.forEach(([u,v],i)=>{let m=-1e9,X,Y;for(const [p,a,b,c] of q){const A=(R[0]*u+R[3]*v)*a,B=(R[1]*u+R[4]*v)*b,C=(R[2]*u+R[5]*v)*c,h=Math.hypot(A,B,C),s=p[0]*u+p[1]*v+h;if(s>m){m=s;X=p[0]+(R[0]*a*A+R[1]*b*B+R[2]*c*C)/h;Y=p[1]+(R[3]*a*A+R[4]*b*B+R[5]*c*C)/h}}i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}},
/* наклейка на поверхности: o - точка, u - касательная вперёд, v - касательная вниз; видна, пока смотрит на нас */
card=(o,u,v,fn)=>{const O=T(...o),U=T(...u),V=T(...v),n=(U[0]*V[1]-U[1]*V[0]);g.save();g.transform(U[0],U[1],V[0],V[1],O[0],O[1]);fn(n);g.restore()},
leaf=(a,b,w,bend,f)=>{const A=T(...a),B=T(...b),x=B[0]-A[0],y=B[1]-A[1],l=Math.hypot(x,y)||1,N1=T(0,1,0),nx=-y/l,ny=x/l,s=(nx*N1[0]+ny*N1[1]>=0?1:-1)*bend;g.fillStyle=f;g.beginPath();g.moveTo(A[0]-nx*w,A[1]-ny*w);g.quadraticCurveTo(A[0]+x*.55+nx*(s-w),A[1]+y*.55+ny*(s-w),B[0],B[1]);g.quadraticCurveTo(A[0]+x*.5+nx*(s+w),A[1]+y*.5+ny*(s+w),A[0]+nx*w,A[1]+ny*w);g.ellipse(A[0],A[1],w,w,0,0,7);g.fill()},
tube=(ps,w,f,o)=>{const q=ps.map(p=>T(...p));[[o,1.6],[f,0]].forEach(([c,e])=>{g.strokeStyle=c;g.lineCap=g.lineJoin='round';const M=14;let a=null;for(let i=0;i<=M;i++){const t=i/M,k=1-t,p=[0,1].map(j=>k*k*k*q[0][j]+3*k*k*t*q[1][j]+3*k*t*t*q[2][j]+t*t*t*q[3][j]);if(a){g.lineWidth=w*(1-t*.72)+e*2;g.beginPath();g.moveTo(...a);g.lineTo(...p);g.stroke()}a=p}})};
const L0=[],add=(z,fn)=>L0.push([z,fn]),W1=Math.sin(ph*1.3),jr=jo*.42,cj=Math.cos(jr),sj=Math.sin(jr),J=(x,y,z,...r)=>[(x+4)*cj-(y-6)*sj-4,(x+4)*sj+(y-6)*cj+6,z,...r];
for(const z of[1,-1]){const Z=(x,y,w)=>T(x,y,w*z)[2];
/* грива */
[[-4,-25,15,-34,-40,46,9,-4],[-8,-15,23,-50,-23,64,10,-5],[-10,-2,26,-58,3,68,10.5,-4],[-8,10,23,-46,26,58,10,-2],[0,18,15,-26,42,38,9,2]].forEach(([x,y,w,a,b,c,s,bd],i)=>{const k=W1*(2+i*.6);add(Z(x-10,y,w)-4,()=>leaf([x,y,w*z],[a,b+k,c*z],s,bd*2,TL));add(Z(x-10,y,w)-3.5,()=>leaf([x+3,y,w*z],[x+(a-x)*.68,y+(b+k-y)*.68,(w+(c-w)*.68)*z],s*.6,bd,TL2))});
/* рога и уши */
add(Z(0,-26,11),()=>{tube([[4,-25,13*z],[-8,-38,17*z],[-22,-46,34*z],[-40,-50,46*z]],9.5,CR,GD2);tube([[-10,-38,22*z],[-12,-50,24*z],[-18,-58,27*z],[-26,-67,27*z]],6.5,CR,GD2)});
add(Z(-34,0,20)+2,()=>leaf([0,-20,25*z],[-24,-32,54*z],8,-5,R2));
/* усы */
add(Z(64,-4,14)+30,()=>{const w=Math.sin(ph*1.1+z)*5;tube([[66,-2,13*z],[74,8+w*.4,30*z],[52,20-w*.4,44*z],[32,14+w,62*z]],2.4,GD,GD)})}
add(0,()=>{
/* борода и нижняя челюсть */
[[14,15,-12,-6,34],[30,17,-4,14,40],[44,16,4,30,38],[30,17,8,16,39],[14,15,12,-4,34]].forEach(([x,y,z,a,b])=>leaf(J(x,y,z).slice(0,3),J(a,b+W1*2,z*1.3).slice(0,3),6,3,TL));
const jaw=[J(4,8,0,15,8,19),J(34,11,0,15,6.5,14.5),J(53,10,0,9,5.5,10.5)];hull(jaw.map(e=>[e[0],e[1]+2.5,e[2],e[3],e[4],e[5]]),CR);hull(jaw,R1);
hull([J(10,3,0,12,5,13),J(34,5.5,0,14,5,12),J(52,5,0,8,4,8.5)],INK);hull([J(22,6,0,10,3,7),J(46,4.5,0,8,2.6,6)],'#ff7a6b');
for(const z of[-1,1])card(J(50,4,8*z).slice(0,3),[.9,0,-.43*z],[0,1,0],()=>{g.fillStyle='#fff';g.beginPath();g.moveTo(-3,2);g.lineTo(0,-6);g.lineTo(3,2);g.fill()});
/* верх: светлая губа, клыки, череп с мордой одним куском */
const sn=[[36,-9,0,20,12,18.5],[61,-10,0,15,11,16]];hull([[12,-1,0,18,12,25],[38,-3,0,18,10.5,18],[60,-4,0,15,9,15.5]],CR);
[[61,13,.55],[50,15.5,.3],[39,17,.15]].forEach(([x,w,a],i)=>[1,-1].forEach(z=>{const n=T(a,0,z*Math.sqrt(1-a*a))[2];if(n>-.1)card([x,2.5,w*z],[Math.sqrt(1-a*a),0,-a*z],[0,1,0],()=>{const s=i?.8:1.15;g.fillStyle='#fff';g.beginPath();g.moveTo(-4.5*s,0);g.lineTo(.6,9.5*s);g.lineTo(4.5*s,0);g.fill()})}));
hull([[10,-10,0,27,20,31],...sn],R1);hull([[34,-15,0,16,7,13],[58,-15,0,14,7,12.5]],'#e8452f');
/* золотая полоса по переносице */
tube([[-10,-29,0],[10,-34,0],[26,-26,0],[50,-22.5,0]],7.5,GD,GD)});
for(const z of[1,-1]){const see=(a,e)=>T(Math.cos(a)*Math.cos(e),-Math.sin(e),z*Math.sin(a)*Math.cos(e))[2],tan=a=>[Math.sin(a),0,-z*Math.cos(a)];
/* щека, глаз, бровь, ноздря: каждая видна, когда развернута к нам */
add(2,()=>{if(see(1.35,0)>.05)card([6,2,29*z],tan(1.35),[0,1,0],()=>put(A.chk,0,GD,2.6))});
add(3,()=>{const v=see(.8,.2);if(v<.05)return;card([29,-18,18.5*z],tan(.8),[.12,.99,.1*z],()=>{g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,11.5,11.5*ey,0,0,7);g.fill();if(ey==1){g.save();g.beginPath();g.ellipse(0,0,11.5,11.5,0,0,7);g.clip();g.fillStyle=INK;g.beginPath();g.arc(1,.6,6.8,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(3.4,-2.4,2.5,0,7);g.fill();g.restore()}})});
add(4,()=>{if(see(.9,.5)>-.05)tube([[8,-27,31*z],[16,-38,28*z],[32,-37,20*z],[40,-29,9*z]],6.5,GD,GD)});
add(5,()=>{if(see(.5,.5)>-.25)hull([[66,-15,8.5*z,7.5,6.5,6.5]],R1);if(see(.35,.35)>.02)card([72.5,-16,9.5*z],tan(.5),[.15,.98,0],()=>{g.fillStyle=R2;g.beginPath();g.ellipse(0,0,4.6,3.4,-.3,0,7);g.fill();g.strokeStyle=GD;g.lineWidth=1.8;g.beginPath();g.arc(0,0,6.3,2.6,6.1);g.stroke()})})}
L0.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]())};
const CL=P('M-118 20C-136 20 -138 -2 -118 -4C-118 -24 -90 -30 -80 -16C-70 -40 -32 -40 -24 -16C-8 -30 20 -22 20 -4C40 -4 42 20 22 20z'),CS2=P('M-104 8a9 9 0 1 1 9 9M-58 2a13 13 0 1 1 13 13M-4 8a8 8 0 1 1 8 8');
const cloud=()=>{g.save();g.globalAlpha=ss(sm1);g.translate(st0.x-(st0.d<0?0:0),st0.y+(262+Math.sin(ph*.5)*3)*S*1.05);g.scale(st0.d*S*1.15,S*1.15);put(CL,'#fff3d6',GD,2.4);put(CS2,0,GD,2.4);g.restore()};
const flame=()=>{[['#e2331c',1,0],['#ff8a1f',.7,1.2],['#ffd34a',.44,2.2],['#fff6cf',.2,3]].forEach(([k,r,o])=>{g.fillStyle=k;g.beginPath();fire.forEach(p=>{const t=p.a/p.m,s=p.r*(t<.4?.45+t*1.9:1.21*Math.pow(1-(t-.4)/.6,.7))*r*(1-t*(1-r));if(s>(r<1?1.2:.5)*S){const x=p.x-p.vx*o,y=p.y-p.vy*o,a=Math.atan2(p.vy,p.vx);g.moveTo(x+Math.cos(a)*s*1.7,y+Math.sin(a)*s*1.7);g.ellipse(x,y,s*1.7,s*.9,a,0,7)}});g.globalAlpha=r==1?.92:1;g.fill();g.globalAlpha=1});
};
const tick=(t,dt)=>{const cs=coil(dt),co1=cs==1;if(co1){st0=null;pw=sm1=0;trl();hv=Math.atan2(n[0].y-n[2].y,n[0].x-n[2].x);vl=sp}const si=cs?0:sit(dt),co=co1||si==1;if(!co){const [tx,ty]=cs==2?ent:si==2?[st0.tx,st0.ty]:at();if(Math.hypot(tx-hd.x,ty-hd.y)>H*(en?.9:1.4)){init(en&&[tx<W/2?-40:W+40,ty]);fire=[]}fly(tx,ty,dt);sp+=(vl-sp)*.15}
ph+=(.05+sp*.014)*dt;leg+=(sp*.045/S)*dt;if(!co1)fol(dt);
const hx=n[0].x-n[3].x,hy=n[0].y-n[3].y;if(si==1)f=sd;else if(fa<.3&&Math.abs(hx)>L*1.6)f=Math.sign(hx);if(!co1)n[0].f+=((si==1?sd:f)-n[0].f)*.07*dt;
/* взгляд: в полёте голова смотрит по ходу, на остановке шея доворачивает её к человеку */
const lk=si==1&&pw>PE*.86||!co1&&!si&&still>26&&sp<.8&&scrollY>H*.6||co1&&still>34&&sp<.5&&n[0].v;
fa=cl(fa+(lk?.017:-.024)*dt);ro+=cl(((f>0?0:-PI)-ro)*.1,-.09,.09)*dt;const a1=Math.atan2(hy,hx),lv=f>0?-.14:PI+.14;calm+=((si==1?pw>PE*.45:sp<1.2)-calm)*.04*dt;let da=Math.atan2(Math.sin(a1-ang),Math.cos(a1-ang));const l2=Math.atan2(Math.sin(lv-a1),Math.cos(lv-a1));da+=cl(l2,-1.1,1.1)*calm;ang+=cl(da*.16,-.11,.11)*dt;
const u=ss(fa),yw=Math.sin(ph*.31)*.16,pt=.3+Math.sin(ph*.43)*.07,F0=qx(qa(Math.sin(ph*.27)*.06,0,0,1),qx(qa(-pt,1,0,0),qa(-PI/2+yw,0,1,0)));RM3=qm(ql(qx(qa(ang,0,0,1),qa(ro,1,0,0)),F0,u));ph2=fa>.97?ph2+dt:70;
/* огонь: пока бежит поперёк, и короткий выдох, когда стоит */
const run=sp>2.2&&Math.abs(hx)>Math.abs(hy);heat+=((run?1:0)-heat)*.07*dt;idle=sp<.4?idle+dt:0;const puff=idle%260>215;const go=fa>.97?ph2%150>112:co?co1&&m==1&&Math.sin(th)>.45&&(sp>.6||puff):heat>.35&&Math.sin(ph*.9)>-.55||puff;jw+=((go?1:.08)-jw)*.18*dt;
if(go&&jw>.4&&(fa>.95||fa<.05)){const k=S*1.14,M=RM3,fr=fa>.5;for(let j=0;j<4;j++){const z=j%2?1:-1,x=fr?72:76,y=fr?-14:-10,w=z*(fr?9:5),u=(5+Math.random()*6)*S*(puff&&!fr?.7:.85),e=(Math.random()-.5)*.32,vx=fr?z*Math.cos(.62+e):M[0]*Math.cos(e)-M[3]*Math.sin(e),vy=fr?Math.sin(.62+e):M[3]*Math.cos(e)+M[0]*Math.sin(e);fire.push({x:n[0].X+(M[0]*x+M[1]*y+M[2]*w)*k,y:n[0].Y+(M[3]*x+M[4]*y+M[5]*w)*k,vx:vx*u,vy:vy*u,bx:co?0:cl((hd.x-lx)/dt*.96,-22,22),by:co?0:cl((hd.y-ly)/dt*.8,-8,8),r:(fr?4+Math.random()*6:6+Math.random()*9)*S,a:Math.random()*2,m:20+Math.random()*(fr?10:16)})}}
lx=hd.x;ly=hd.y;fire=fire.filter(p=>{p.a+=dt;p.x+=(p.vx+p.bx)*dt;p.y+=(p.vy+p.by)*dt;p.vx*=.96;p.bx*=.985;p.by*=.95;p.vy=p.vy*.95-.1*dt*S;return p.a<p.m});
bl=bl>0?bl-dt:Math.random()<.006?7:0};let hz=1,calm=0,hy0=0,lx=0,ly=0,idle=0,ph2=0;
const fr=t=>{raf=0;if(!vis||document.hidden)return;if(!document.querySelector('dialog[open]')){const dt=cl((t-last)/16.7,.3,2.2);if(t-last>=(idle>40&&!fire.length?30:12)){last=t;tick(t,dt);draw()}}raf=requestAnimationFrame(fr)};
window.__dr={lay,init,tick,draw,at:()=>at(),st:()=>({hd,sp,ang,f,heat,fire:fire.length,way,fa,sm1,on,en,th,pw,still,sp,ang,hv}),stop(){vis=0}};
lay();init();new ResizeObserver(()=>{const h=innerHeight,w=innerWidth;if(w!=W||Math.abs(h-H)>120)lay();else{const k=H;lay();H=h}}).observe(rest);addEventListener('resize',()=>{if(innerWidth!=W||innerHeight>H)lay()});
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(fr)}};document.addEventListener('visibilitychange',wake);
RM?c.remove():wake()}
