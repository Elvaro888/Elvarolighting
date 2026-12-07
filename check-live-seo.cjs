// Run after production deployment: node check-live-seo.cjs
const assert = require('node:assert/strict');
const origin = 'https://www.elvarolighting.com';
async function get(url, redirect = 'follow') {
  const r = await fetch(url, {redirect, signal: AbortSignal.timeout(30000), headers: {'User-Agent': 'Googlebot'}});
  return {status:r.status, url:r.url, headers:r.headers, html:await r.text()};
}
(async()=>{
  const robots = await get(origin+'/robots.txt');
  assert.equal(robots.status,200); assert(robots.html.includes('Sitemap: '+origin+'/sitemap.xml'));
  const sitemap = await get(origin+'/sitemap.xml'); assert.equal(sitemap.status,200);
  const urls = [...sitemap.html.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert(urls.length>0); assert.equal(new Set(urls).size,urls.length);
  const titles=new Set(), descriptions=new Set(), pages=[];
  let cursor=0;
  await Promise.all(Array.from({length:6},async()=>{while(cursor<urls.length){
    const url=urls[cursor++], r=await get(url,'manual');
    assert.equal(r.status,200,url); assert(!/noindex/i.test(r.headers.get('x-robots-tag')||''),url);
    assert(!/<meta\b[^>]*name=["'](?:robots|googlebot)["'][^>]*noindex/i.test(r.html),url);
    const canon=[...r.html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)/gi)].map(m=>m[1]);
    assert.deepEqual(canon,[url],url);
    const title=r.html.match(/<title[^>]*>(.*?)<\/title>/is)?.[1];
    const description=r.html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']+)/i)?.[1];
    assert(title&&!titles.has(title),'Missing/duplicate title: '+url); titles.add(title);
    assert(description&&!descriptions.has(description),'Missing/duplicate description: '+url); descriptions.add(description);
    assert(/<h1\b/i.test(r.html),'Missing static heading: '+url);
    pages.push({url,links:[...r.html.matchAll(/<a\b[^>]*href=["']([^"']+)/gi)].map(m=>m[1])});
  }}));
  const incoming=new Set();
  for(const p of pages)for(const href of p.links){try{const u=new URL(href,p.url);u.hash='';u.search='';if(u.origin===origin){incoming.add(u.href); if(!/\.[a-z0-9]+$/i.test(u.pathname))assert(urls.includes(u.href),'Unknown internal page: '+u.href);}}catch(e){if(e.code==='ERR_ASSERTION')throw e;}}
  for(const url of urls)assert(incoming.has(url),'Orphan page: '+url);
  for(const path of ['/seo-audit-nonexistent-20261207','/products/seo-audit-nonexistent-20261207'])assert.equal((await get(origin+path,'manual')).status,404,path);
  for(const [url,destination] of [
    ['https://elvarolighting.com/',origin+'/'],
    ['https://elvarolighting.com/about',origin+'/about'],
    [origin+'/index.html',origin+'/'],
    [origin+'/about.html',origin+'/about'],
    [origin+'/about/',origin+'/about']
  ]) {const r=await get(url,'manual');assert([301,308].includes(r.status),url);assert.equal(new URL(r.headers.get('location'),url).href,destination,url);}
  console.log('PASS: '+urls.length+' public pages, metadata, canonical, internal links, redirects and 404 responses.');
})().catch(e=>{console.error(e);process.exitCode=1;});

