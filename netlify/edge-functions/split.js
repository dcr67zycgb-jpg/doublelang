// Делит посетителей /dutch/, /german/ и /french/ между старой и новой (/dutch-new/ и т. д.) страницей. Адрес не меняется.
// Участвуют только пришедшие по рекламной или размеченной ссылке: поиск и роботы
// всегда видят старую страницу, SEO не задето. Выбор держится cookie 60 дней.
// Выключить язык: share = 0. Посмотреть вручную: /german/?v=new и /german/?v=old.
const PAGES = {
  '/dutch/': { share: 0.2, next: '/dutch-new/', ym: 110288328, cookie: 'dl_split', ev: 'split_' },
  '/german/': { share: 0.2, next: '/german-new/', ym: 111680872, cookie: 'dl_split_de', ev: 'split_de_' },
  '/french/': { share: 0.2, next: '/french-new/', ym: 110367168, cookie: 'dl_split_fr', ev: 'split_fr_' },
};
const TAGS = ['fbclid', 'gclid', 'yclid', 'ttclid', 'utm_source'];

// Событие split_old / split_new (немецкий: split_de_old / split_de_new) в Google Аналитике
const ga = e => `<script>(function(){(window.dataLayer=window.dataLayer||[]).push(arguments)})('event','${e}',{send_to:'G-76DFCGSGG6'})</script>`;

// Метка «старая» в Метрике и в заявке; у новой страницы такая уже есть
const old = ym => `<script>(function(){try{ym(${ym},'params',{variant:'old'})}catch(e){}
var m=function(b){return typeof b!=='string'?b:b.indexOf('"message":')<0&&b.indexOf('{"')===0&&b.indexOf('"phone":')>0?b.replace('{','{"message":"Заявка из: старая страница",'):b.replace('"message":"Заявка из: ','"message":"Заявка из: старая страница · ')},f=window.fetch,s=XMLHttpRequest.prototype.send;
window.fetch=function(u,o){if(o&&o.body&&String(u).indexOf('/webhooks/lead')>-1)o.body=m(o.body);return f.apply(this,arguments)};
XMLHttpRequest.prototype.send=function(b){return s.call(this,m(b))}})()</script>`;

export default async (req, context) => {
  const { pathname, searchParams: q } = new URL(req.url), P = PAGES[pathname];
  if (!P) return;
  const forced = ['old', 'new'].find(v => v === q.get('v'));
  let v = forced || (P.share && context.cookies.get(P.cookie));
  if (v !== 'old' && v !== 'new') {
    if (!P.share || !TAGS.some(t => q.has(t))) return;
    v = Math.random() < P.share ? 'new' : 'old';
  }
  const r = v === 'new' ? await fetch(new URL(P.next, req.url)) : await context.next();
  if (!r.ok) return v === 'new' ? undefined : r;
  const html = (await r.text())
    .replace('content="noindex, follow"', 'content="index, follow"')
    .replace('</body>', () => (v === 'old' ? old(P.ym) : '') + ga(P.ev + v) + '</body>');
  if (!forced) context.cookies.set({ name: P.cookie, value: v, path: '/', maxAge: 5184000, secure: true, sameSite: 'Lax' });
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, max-age=0, must-revalidate' } });
};

export const config = { path: ['/dutch/', '/german/', '/french/'], method: 'GET', onError: 'bypass' };
