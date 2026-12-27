/* Экран «Общение» с Lotte на сайтах: то же живое свечение, что в личном кабинете (lotte-glow.js платформы).
   Берёт любой .lt-voice на странице, состояние читает по классам lt-hear / lt-think / lt-say. Нет WebGL - остаётся прежняя картинка. */
(() => {
const FS = `precision highp float;uniform vec2 R;uniform float T,L,D,P;
float w(float x,float s,float k){return sin(x*k+T*s)*.5+sin(x*k*1.63-T*s*1.27+1.7)*.32+sin(x*k*2.6+T*s*.8+4.)*.13;}
/* шёлковая лента: сверху чёткий край, вниз мягко гаснет */
float rib(float d,float up,float dn){return d>0.?exp(-d*up):exp(d*dn);}
void main(){vec2 u=gl_FragCoord.xy/R;float x=u.x*2.7*max(1.,mix(R.x/R.y*1.2,1.,P)),y=u.y,q=x+.22*sin(y*7.+T*.7);
vec3 A,B,C,W,bg;
A=mix(vec3(.45,.93,.77),vec3(.0,.34,.25),D);B=mix(vec3(.0,.70,.52),vec3(.0,.80,.58),D);C=mix(vec3(.0,.60,.47),vec3(.12,.94,.68),D);W=vec3(.97,1.,.985);
bg=mix(vec3(.985,.992,.988),vec3(.004,.014,.011),D);vec3 c=bg;
if(P<.5){
 float a=.05+.085*L,b=.10+.12*L;
 float h0=.34+.17*L+a*1.5*w(q,.55,1.1),h1=b+.085+a*w(q+1.,.95,1.5),h2=b+.02+a*w(q+3.1,1.25,1.9),h3=b-.045+a*.9*w(q+5.3,1.6,2.2);
 float amb=smoothstep(h0+.17,h0-.42,y);amb*=amb;
 c=mix(c,A,amb*(.78+.2*L)*(.82+.18*sin(x*1.2+T*.4)));
 float r1=rib(y-h1,mix(13.,15.,D)-4.*L,7.),r2=rib(y-h2,30.-8.*L,8.),r3=rib(y-h3,44.-10.*L,5.);
 c=mix(c,B,clamp(r1*(.78+.22*L),0.,1.));
 c=mix(c,C,clamp(r2*.62,0.,1.));
 float cr=exp(-pow((y-h2)*(46.-12.*L),2.))*(.45+.5*L)*(.55+.45*sin(x*1.9+T*1.1));
 c+=mix(vec3(.30,.34,.32),vec3(.46,.56,.42),D)*max(cr,0.);
 c=mix(c,W,clamp(r3*(.86+.2*L),0.,1.));
}else{
 float a=.20+.24*L,h1=.62+.12*L+a*.7*w(q,1.,1.4),h2=.36+.16*L-.06*D+a*w(q+3.1,1.3,1.8),h3=mix(.12,-.10,D)+mix(.22,.13,D)*L+a*mix(1.,.55,D)*w(q+5.3,1.65,2.1);
 vec3 top=mix(vec3(.97,.99,.98),vec3(.07,.12,.105),D);c=mix(top,mix(vec3(.80,.97,.91),vec3(.015,.24,.18),D),smoothstep(1.,.25,y));
 c=mix(c,mix(vec3(.47,.92,.76),vec3(.0,.60,.44),D),clamp(rib(y-h1,4.6,2.6)*mix(.85,.72,D),0.,1.));
 c=mix(c,mix(vec3(.16,.82,.62),vec3(.08,.90,.70),D),clamp(rib(y-h2,7.5,3.)*mix(.62,.58,D),0.,1.));
 c=mix(c,W,clamp(rib(y-h3,8.5,2.)*(.8+.2*L),0.,1.));
}
float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);gl_FragColor=vec4(c+(n-.5)/128.,1.);}`;

const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, base = document.currentScript.src.replace(/[^/]*$/, '');
const I = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const MOON = I('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>'), SUN = I('<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>');
const css = document.createElement('style');
css.textContent = `.lt-voice.gl>img{visibility:hidden}.lt-voice.gl{background:#fbfdfc;transition:opacity .45s,transform .6s cubic-bezier(.2,.8,.2,1),visibility .45s,color .5s}
.lt-voice canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.lt-voice.gl .lt-orb{background:radial-gradient(circle at 34% 24%,#fff 0,rgba(255,255,255,.8) 24%,rgba(196,236,223,.85) 58%,rgba(70,176,146,.9) 100%);box-shadow:inset 0 .8cqw 1.500cqw #fff,inset 0 -5cqw 8cqw -3cqw rgba(16,140,108,.6),0 9cqw 16cqw -6cqw rgba(20,90,72,.55)}
.lt-voice.gl .lt-orb i{border-color:rgba(20,150,115,.55)}.lt-voice.gl small{color:#33443e}
.lg-b{position:absolute;top:calc(var(--t,0cqw) + 16.300cqw);width:11.800cqw;height:11.800cqw;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:#2d504b;background:linear-gradient(#fff,#fdfbfa 48%,#ebeeed 66%,#fbfdfc);box-shadow:0 0 0 1px rgba(150,175,168,.35),0 2cqw 4cqw -1.500cqw rgba(61,71,68,.35)}
.lg-b svg{width:5.600cqw;height:5.600cqw}.lg-l{left:3.600cqw}.lg-r{right:3.600cqw;cursor:pointer}.lg-r::after{content:"";position:absolute;inset:-8px}
.lg-n{position:absolute;left:3.100cqw;right:3.100cqw;bottom:3.100cqw;height:18.400cqw;border-radius:99px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.85),0 0 9cqw rgba(40,220,168,.55)}
.lg-n img,.lt-scr .lg-n img{position:absolute;inset:0;width:100%;height:100%;display:block}
.lg-n .lg-f,.lt-scr .lg-n .lg-f{inset:auto;left:50%;top:50%;width:17.700cqw;height:auto;translate:-50% -50%}.lt-voice.dk .lg-n img:not(.lg-f){filter:invert(1) brightness(1.6) grayscale(1)}.lt-v:has(.lt-voice.dk) .ls1{color:#fff}.lt-voice.dk .lg-n{box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 0 9cqw rgba(40,220,168,.4)}
.lt-voice.dk{color:#f4fbf8;background:#010403}.lt-voice.dk :is(b,q){text-shadow:0 0 10px rgba(0,24,18,.85)}.lt-voice.dk small{color:#b4cbc4}
.lt-voice.dk .lg-b{color:#f4fbf8;background:rgba(255,255,255,.1);box-shadow:inset 0 1px 1px rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.07)}
.lt-voice.dk .lt-orb{background:radial-gradient(circle at 32% 20%,rgba(226,255,246,.75) 0,rgba(70,190,155,.4) 32%,rgba(3,44,35,.9) 72%,rgba(20,150,115,.9) 100%);box-shadow:inset 0 .5cqw 1cqw rgba(255,255,255,.8),inset 0 -3cqw 6cqw -2cqw rgba(110,255,210,.7),0 0 18cqw -1cqw rgba(24,214,160,.5)}
.lg-c{display:flex;align-items:center;justify-content:center;gap:9px;margin:0 0 16px;font:600 13px/1 Montserrat,Manrope,system-ui,sans-serif;color:#4f585e}.lg-c span+button~span{margin-left:12px}
.lg-c button{position:relative;width:48px;height:48px;flex:none;padding:0;border:0;border-radius:50%;display:grid;place-items:center;overflow:hidden;cursor:pointer;color:#2d504b;background:linear-gradient(#fff,#fdfbfa 48%,#ebeeed 66%,#fbfdfc);box-shadow:0 0 0 1px rgba(150,175,168,.4),0 6px 12px -6px rgba(61,71,68,.35);transition:box-shadow .25s,transform .25s}
.lg-c button:hover{transform:scale(1.06)}.lg-c .on{box-shadow:0 0 0 2px #fff,0 0 0 5px #3f8a7a,0 8px 16px -6px rgba(20,90,72,.5)}.lg-c svg{width:23px;height:23px}.lg-c img{width:100%;height:100%;object-fit:cover}.lg-c button:last-child{color:#eafff7;background:linear-gradient(#123a30,#04110d)}
@media (min-width:1024px){.lg-c{position:absolute;z-index:3;left:calc(100% + 16px);top:50%;translate:0 -50%;flex-direction:column;gap:11px;margin:0}.lg-c span+button~span{margin:12px 0 0}}
.lt-voice.dk .lt-orb i{border-color:rgba(120,255,214,.6)}.lt-voice.dk .lt-seg{background:rgba(255,255,255,.1);box-shadow:none}.lt-voice.dk .lt-seg button:not(.on){color:#b4cbc4}`;
document.head.append(css);
const layer = (cv, P) => {
  const g = cv.getContext('webgl', {antialias: false}); if (!g) return null;
  const pr = g.createProgram();
  for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [g.FRAGMENT_SHADER, FS]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(pr, h); }
  g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null;
  g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const a = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  const u = n => g.getUniformLocation(pr, n), uR = u('R'), uT = u('T'), uL = u('L'), uD = u('D'); g.uniform1f(u('P'), P);
  return (T, L, D) => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; g.viewport(0, 0, w, h); g.uniform2f(uR, w, h); }
    g.uniform1f(uT, T); g.uniform1f(uL, L); g.uniform1f(uD, D); g.drawArrays(g.TRIANGLES, 0, 3); };
};
document.querySelectorAll('.lt-voice').forEach(vo => {
  const c1 = document.createElement('canvas'), nav = document.createElement('div'), back = document.createElement('i'), th = document.createElement('button');
  nav.className = 'lg-n'; nav.innerHTML = `<canvas></canvas><img src="${base}dl-lotte-nav-1.webp" alt=""><img class="lg-f" src="${base}dl-lotte-nav-face-1.webp" alt="">`; nav.setAttribute('aria-hidden', 'true');
  back.className = 'lg-b lg-l'; back.innerHTML = I('<path d="M15 5l-7 7 7 7"/>'); th.className = 'lg-b lg-r'; th.type = 'button';
  let main = null, bar, raf = 0, last = 0, T = 3, L = .2, dark = false, D = 0, seen = false;
  const theme = () => { vo.classList.toggle('dk', dark); th.innerHTML = dark ? SUN : MOON; th.setAttribute('aria-label', dark ? 'Светлая тема' : 'Тёмная тема'); };
  /* выбор рядом с телефоном: чей голос и какая тема. Из другой вкладки сначала открывает «Общение» */
  const sg = vo.querySelectorAll('.lt-seg button'), fr = vo.closest('.lph') || vo.closest('.lt-scr').parentNode, wide = matchMedia('(min-width:1024px)');
  const box = document.createElement('div'); box.className = 'lg-c'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Голос и тема Lotte');
  box.innerHTML = '<span>Голос</span><button type="button" aria-label="Женский голос"></button><button type="button" aria-label="Мужской голос"></button><span>Тема</span><button type="button" aria-label="Светлая тема">' + SUN + '</button><button type="button" aria-label="Тёмная тема">' + MOON + '</button>';
  const bt = [...box.querySelectorAll('button')], faces = vo.querySelectorAll('.lt-face img'); let who = -1;
  faces.forEach((f, k) => { const i = f.cloneNode(); i.alt = ''; bt[k].append(i); });
  const mark = () => { const m = +vo.classList.contains('lt-man'); bt.forEach((b, k) => { const on = k < 2 ? k === m : k - 2 === +dark; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
  const place = () => wide.matches ? fr.append(box) : fr.before(box); fr.style.position = 'relative'; place(); wide.addEventListener('change', place);
  bt.forEach((b, k) => b.onclick = () => { if (k < 2) { who = k; sg[k].click(); } else setDark(k === 3); mark();
    if (!vo.closest('.lt-v')) { const t = fr.parentNode.querySelectorAll('[aria-label="Что показать"] button'); t[t.length - 1].click(); } });
  sg.forEach((b, k) => b.addEventListener('click', () => who = k));
  new MutationObserver(mark).observe(vo, {attributes: true, attributeFilter: ['class']});
  const setDark = d => { dark = d; if (main) { theme(); if (RM) { D = +dark; draw(); } } };
  const level = s => { const say = vo.classList.contains('lt-say'); if (!say && !vo.classList.contains('lt-hear')) return .12 + .08 * Math.sin(s * 3);
    return (say ? .5 : .28) + Math.abs(Math.sin(s * 5.1) * Math.sin(s * 2.3 + 1) * .8 + Math.sin(s * 9.7) * .25) * (say ? .55 : .4); };
  const draw = () => { main(T, L, D); bar && bar(T, L, D); };
  const tick = n => { raf = requestAnimationFrame(tick); if (n - last < 22) return; const d = Math.min(.06, (n - last) / 1000); last = n;
    L += (level(n / 1000) - L) * Math.min(1, d * 8); T += d * (.8 + L * 1.5); D += (dark - D) * Math.min(1, d * 6); draw(); };
  const sync = () => { const on = seen && !!vo.closest('.lt-v');
    if (on && main === null) { vo.querySelector('img').after(c1, nav, back, th); main = layer(c1, 0) || false; bar = main && layer(nav.firstChild, 1);
      if (main) { vo.classList.add('gl'); theme(); th.onclick = () => { setDark(!dark); mark(); }; } else [c1, nav, back, th].forEach(e => e.remove()); }
    if (on && who >= 0) sg[who].click();
    if (!main) return; cancelAnimationFrame(raf); raf = 0;
    if (on) RM ? draw() : raf = requestAnimationFrame(tick); };
  new MutationObserver(sync).observe(vo.parentNode, {attributes: true, attributeFilter: ['class']});
  mark();
  new IntersectionObserver(e => { seen = e[0].isIntersecting; sync(); }).observe(vo.parentNode);
});
})();
