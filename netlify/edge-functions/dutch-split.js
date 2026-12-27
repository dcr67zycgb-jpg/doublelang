// Делит посетителей /dutch/ между старой и новой (/dutch-new/) страницей. Адрес не меняется.
// Участвуют только пришедшие по рекламной или размеченной ссылке: поиск и роботы
// всегда видят старую страницу, SEO не задето. Выбор держится cookie 60 дней.
// Выключить: SHARE = 0. Посмотреть вручную: /dutch/?v=new и /dutch/?v=old.
const SHARE = 0.2;
const TAGS = ['fbclid', 'gclid', 'yclid', 'ttclid', 'utm_source'];

// Событие split_old / split_new в Google Аналитике
const ga = v => `<script>(function(){(window.dataLayer=window.dataLayer||[]).push(arguments)})('event','split_${v}',{send_to:'G-76DFCGSGG6'})</script>`;

// Метка «старая» в Метрике и в заявке; у новой страницы такая уже есть
const OLD = `<script>(function(){try{ym(110288328,'params',{variant:'old'})}catch(e){}
var m=function(b){return typeof b==='string'?b.replace('"message":"Заявка из: ','"message":"Заявка из: старая страница · '):b},f=window.fetch,s=XMLHttpRequest.prototype.send;
window.fetch=function(u,o){if(o&&o.body&&String(u).indexOf('/webhooks/lead')>-1)o.body=m(o.body);return f.apply(this,arguments)};
XMLHttpRequest.prototype.send=function(b){return s.call(this,m(b))}})()</script>`;

export default async (req, context) => {
  const q = new URL(req.url).searchParams, forced = ['old', 'new'].find(v => v === q.get('v'));
  let v = forced || (SHARE && context.cookies.get('dl_split'));
  if (v !== 'old' && v !== 'new') {
    if (!SHARE || !TAGS.some(t => q.has(t))) return;
    v = Math.random() < SHARE ? 'new' : 'old';
  }
  const r = v === 'new' ? await fetch(new URL('/dutch-new/', req.url)) : await context.next();
  if (!r.ok) return v === 'new' ? undefined : r;
  const html = (await r.text())
    .replace('content="noindex, follow"', 'content="index, follow"')
    .replace('</body>', () => (v === 'old' ? OLD : '') + ga(v) + '</body>');
  if (!forced) context.cookies.set({ name: 'dl_split', value: v, path: '/', maxAge: 5184000, secure: true, sameSite: 'Lax' });
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, max-age=0, must-revalidate' } });
};

export const config = { path: '/dutch/', method: 'GET', onError: 'bypass' };
