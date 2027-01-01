const fs=require('fs');
const R=f=>fs.readFileSync(f,'utf8'),W=(f,s)=>fs.writeFileSync(f,s),D=n=>JSON.parse(R(`data/${n}.json`));
const e=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// shows safe web links written in text; everything else stays plain text
const rich=s=>String(s??'').split(/(<a\s[^<>]*>[^<>]*<\/a>)/).map((p,i)=>{const m=i%2&&p.match(/href="(https?:\/\/[^"]+)"[^>]*>([^<]*)</);return m?`<a href="${e(m[1])}" target="_blank" rel="noopener">${e(m[2])}</a>`:e(p)}).join('');
const on=a=>(a||[]).filter(x=>x&&x.show!==false);
const src=p=>e(String(p||'').replace(/^\//,''));
const page=(f,fn)=>W(f,fn(R(f)));
const swap=(s,re,to)=>{if(!re.test(s))console.warn('Not found:',re);return s.replace(re,()=>to)};
// work
const work=on(D('work').items),secs=[...new Set(work.map(x=>x.section))];
const piece=x=>/\.(mp4|webm|mov)$/i.test(x.image)?`<div class="piece"><video src="${src(x.image)}" controls preload="metadata" style="width:100%"></video><span>${e(x.title)}</span></div>`:`<a class="piece reveal" href="${src(x.image)}" target="_blank"><img src="${src(x.image)}" alt="${e(x.title)}" loading="lazy"><span>${e(x.title)}</span></a>`;
page('work.html',s=>swap(s,/(<section><h2>[^<]+<\/h2><div class="gallery">.*?<\/div><\/section>)+/s,secs.map(c=>`<section><h2>${e(c)}</h2><div class="gallery">${work.filter(x=>x.section===c).map(piece).join('')}</div></section>`).join('')));
// team
const ini=n=>n.split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
page('team.html',s=>swap(s,/<div class="team">(<article.*?<\/article>)*<\/div>/s,'<div class="team">'+on(D('team').members).map(m=>`<article class="member reveal">${m.photo?`<img class="avatar" src="${src(m.photo)}" alt="${e(m.name)}" style="object-fit:cover">`:`<div class="avatar">${e(ini(m.name||'?'))}</div>`}<h3>${e(m.name)}</h3><b>${e(m.role)}</b><p>${rich(m.about)}</p></article>`).join('')+'</div>'));
// prices
const G=['Online selling','Business','Booking and property','Organisations','Design','Social media','Video and motion'];
const items=on(D('prices').items).filter(x=>x.levels&&x.levels.length),N=v=>'₦'+Number(v).toLocaleString('en-NG');
const card=x=>`<details class="plan${x.name==='Online store'?' feature':''}"><summary><h3>${e(x.name)}</h3><span>${e(x.line)}</span><strong>From ${N(x.levels[0].price)}</strong><u>View details</u></summary>${x.levels.map((l,i)=>`<p><span><b>${e(l.label)}</b><small>${e(l.includes)}</small></span><em>${N(l.price)}${x.plus&&(i>=3||x.levels.length===1)?'+':''}${x.monthly?' /month':''}</em></p>`).join('')}</details>`;
page('pricing.html',s=>swap(s,/<div class="panel" data-p="0">.*<\/details><\/div>(?=<\/section>)/s,G.map((g,i)=>`<div class="panel" data-p="${i}">${items.filter(x=>x.group===g).map(card).join('')}</div>`).join('')));
const P=items.map(x=>[x.name,x.levels.map(l=>Number(l.price)),x.levels.map(l=>l.includes||''),x.monthly?1:0,x.levels.map(l=>l.label),x.free_month?1:0,Math.max(0,G.indexOf(x.group)),x.line||'',x.plus?'+':'']);
const faq=on(D('faq').items);
page('main.js',s=>{s=s.replace(/const P=.*/,()=>`const P=${JSON.stringify(P)},G=${JSON.stringify(G)};`);
s=s.replace("level(P[0])","level(P.find(x=>x[0]==='Online store')||P[0])");
return swap(s,/\[\['How do we start\?'.*?\]\.forEach/s,JSON.stringify(faq.map(f=>[f.question,f.answer]))+'.forEach')});
// services
const sv=on(D('services').items);
page('services.html',s=>swap(s,/(<section class="svc.*?<div class="art"><i><\/i><i><\/i><i><\/i><\/div><\/section>)+/s,sv.map((x,i)=>`<section class="svc ${i%2?'alt':''} reveal"><div><h2>${e(x.name)}</h2><p>${e(x.about)}</p><ul>${(x.points||[]).map(p=>`<li>${e(p)}</li>`).join('')}</ul><a class="btn" href="contact.html">Ask about this</a></div><div class="art"><i></i><i></i><i></i></div></section>`).join('')));
page('index.html',s=>swap(s,/<div class="rows">.*?<\/a><\/div>/s,'<div class="rows">'+sv.map(x=>`<a class="row reveal" href="contact.html"><h3>${e(x.name)}</h3><p>${e(x.about)}</p></a>`).join('')+'</div>'));
page('contact.html',s=>swap(s,/(<label class="chip">.*?<\/label>)+/s,sv.map((x,i)=>`<label class="chip"><input type="radio" name="s" value="${e(x.name)}"${i?'':' checked'}><span>${e(x.name)}</span></label>`).join('')));
// questions, reviews, announcement, video
const a=D('announcement'),rv=on(D('reviews').items),S=D('settings');
page('index.html',s=>{s=s.replace(/(<details class="reveal"><summary>.*?<\/details>)+/s,()=>faq.map(f=>`<details class="reveal"><summary>${e(f.question)}</summary><p>${e(f.answer)}</p></details>`).join(''));
if(rv.length)s=s.replace('</main>',()=>`<section><h2>What our clients say</h2><div class="steps">${rv.map(r=>`<div><p>“${e(r.comment)}”</p><h3>${e(r.business)}</h3></div>`).join('')}</div></section></main>`);
if(a.show&&a.text)s=s.replace('<main>',()=>`<main><a href="${e(a.link||'pricing.html')}" style="display:block;background:#55d4e8;color:#081a4b;text-align:center;padding:12px 20px;font-weight:700">${e(a.text)}</a>`);
return S.home_video?s.replace('src="img/reel.mp4"',()=>`src="${src(S.home_video)}"`):s});
// join
const J=D('join');
page('join.html',s=>J.open===false?swap(s,/<form id="join">.*?<\/form>/s,'<form id="join"><p>Applications are closed for now. Please check back later.</p></form>'):swap(s,/<select name="Skill">.*?<\/select>/s,`<select name="Skill">${(J.skills||[]).map(k=>`<option>${e(k)}</option>`).join('')}</select>`));
// contacts and visitor counting
const digits=String(S.phone||'').replace(/\D/g,'');
for(const f of fs.readdirSync('.').filter(f=>f.endsWith('.html')||f==='main.js'))page(f,s=>{
if(digits)s=s.split('2347081924724').join(digits).split('+234 708 192 4724').join(e(S.phone));
if(S.email)s=s.split('simistech01@gmail.com').join(e(S.email));
if(S.tiktok){const t=e(S.tiktok.replace('@',''));s=s.split('tiktok.com/@simistech').join('tiktok.com/@'+t).split('TikTok @simistech').join('TikTok @'+t)}
const k=String(S.visitor_token||'').replace(/[^a-zA-Z0-9]/g,'');
if(k&&f.endsWith('.html'))s=s.replace('</body>',()=>`<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${k}"}'></script></body>`);
return s});
console.log('Site built');
