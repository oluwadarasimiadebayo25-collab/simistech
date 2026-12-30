document.documentElement.classList.add('js');
document.querySelector('header button').onclick=()=>document.querySelector('nav').classList.toggle('open');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const f=document.querySelector('form');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
location.href="https://wa.me/2347081924724?text="+encodeURIComponent(`Hello, I am ${d.get('n')}. I need ${d.get('s')}. ${d.get('m')}`)};

const sb=document.querySelector('.sound');
if(sb){const v=document.querySelector('.vid video');
sb.onclick=()=>{v.muted=!v.muted;if(!v.muted){v.currentTime=0;v.play()}
sb.textContent=v.muted?'Turn sound on':'Turn sound off';sb.setAttribute('aria-pressed',!v.muted)}}

const pieces=document.querySelectorAll('.piece');
if(pieces.length){const d=document.createElement('dialog');d.className='viewer';
d.innerHTML='<button type="button">Close</button><img alt="">';document.body.append(d);
d.onclick=e=>{if(e.target.tagName!=='IMG')d.close()};
pieces.forEach(p=>p.onclick=e=>{e.preventDefault();const i=d.querySelector('img');i.src=p.href;i.alt=p.querySelector('img').alt;d.showModal()})}

document.querySelectorAll('.year').forEach(e=>e.textContent=new Date().getFullYear());
const P=[["Online store", [250000, 275000, 300000, 400000, 1300000], ["Ready-made design, up to 20 products, WhatsApp ordering", "Up to 50 products, cart and online payment", "Up to 100 products, payment and delivery options", "Own design, customer accounts, order tracking", "Built around your business: stock control, staff or seller accounts, system links"], 0, ["Basic", "Standard", "Premium", "Custom", "Advanced"], 1, 0, "Sell your products online, day and night.", ""], ["Restaurant or catering", [180000], ["Menu, photos, order requests and WhatsApp"], 0, ["Starting price"], 1, 0, "Show your menu and take order requests.", ""], ["Landing page", [60000, 70000, 80000], ["Essential sections", "More sections", "Full custom page"], 0, ["Basic", "Standard", "Premium"], 0, 1, "One page for one product, offer or event.", ""], ["Business website", [150000, 175000, 200000], ["Core pages", "More pages", "Full custom design"], 0, ["Basic", "Standard", "Premium"], 1, 1, "For companies, consultants and agencies.", ""], ["Portfolio", [80000], ["Your work, your story and a contact form"], 0, ["Starting price"], 1, 1, "For designers, photographers and creators.", ""], ["Blog or news", [150000], ["Easy posting, categories and sharing"], 0, ["Starting price"], 1, 1, "For writers and media pages.", ""], ["Booking website", [250000], ["Services, available times and booking requests"], 0, ["Starting price"], 1, 2, "For salons, clinics, coaches and short-lets.", ""], ["Real estate listings", [300000], ["Listings with photos, details and enquiries"], 0, ["Starting price"], 1, 2, "For agents and property firms.", ""], ["School website", [500000], ["Admissions information, news and gallery"], 0, ["Starting price"], 1, 3, "Admissions, news and gallery.", ""], ["Church or NGO", [180000], ["Events, programmes and donation details"], 0, ["Starting price"], 1, 3, "Events, programmes and donations.", ""], ["School portal or web app", [1300000], ["Scoped and quoted to fit your system"], 0, ["Starting price"], 0, 3, "Results, fees, logins and dashboards.", "+"], ["Flyer", [7000, 8500, 10000], ["1 revision", "A choice of layout", "2 revisions"], 0, ["Basic", "Standard", "Premium"], 0, 4, "One design.", ""], ["5 flyers", [30000, 35000, 40000], ["1 revision each", "Matching set", "2 revisions each"], 0, ["Basic", "Standard", "Premium"], 0, 4, "A set for your campaign.", ""], ["Logo", [15000, 20000, 25000], ["1 concept", "1 concept, extra revision", "2 concepts"], 0, ["Basic", "Standard", "Premium"], 0, 4, "Your mark.", ""], ["Brand kit", [50000, 65000, 80000], ["Logo and colours", "Adds fonts", "Adds fonts and profile images"], 0, ["Basic", "Standard", "Premium"], 0, 4, "A consistent look.", ""], ["Social media, 1 platform", [35000, 42000, 50000], ["8 posts", "10 posts", "12 posts"], 1, ["Basic", "Standard", "Premium"], 0, 5, "Monthly management.", ""], ["Social media, 2 platforms", [70000, 85000, 100000], ["8 posts", "10 posts", "12 posts and replies"], 1, ["Basic", "Standard", "Premium"], 0, 5, "Monthly management.", ""], ["Video editing", [20000, 35000, 60000, 100000], ["Up to 30 seconds: cuts and music", "30 to 60 seconds: captions and transitions", "1 to 3 minutes: captions, colour and sound", "Above 3 minutes or full events"], 0, ["Basic", "Standard", "Premium", "Professional"], 0, 6, "Editing your footage.", ""], ["Motion design", [25000, 45000, 75000, 150000], ["5 to 15 seconds", "15 to 30 seconds", "30 to 60 seconds", "1 to 3 minutes"], 0, ["Basic", "Standard", "Premium", "Professional"], 0, 6, "Animated videos with sound.", ""]],G=["Online selling", "Business", "Booking and property", "Organisations", "Design", "Social media", "Video and motion"];
const box=document.createElement('div');box.className='bot';box.hidden=true;
const tog=document.createElement('button');tog.type='button';tog.className='bot-open';tog.textContent='Get a quote';
document.body.append(box,tog);
let who='',biz='',cart=[];
const say=t=>{box.textContent='';const p=document.createElement('p');p.textContent=t;box.append(p)};
const btn=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;box.append(b)};
const money=n=>'₦'+n.toLocaleString('en-NG');
const text=c=>c[0]+' ('+c[1]+'): '+money(c[2])+(c[3]?' a month':'');
function start(){cart=[];say('Hi! I can help you pick a service and estimate the price.');btn('Start my quote',askName);btn('I have a question',faq)}
function askName(){say('What is your name?');const i=document.createElement('input');i.setAttribute('aria-label','Your name');box.append(i);i.focus();const go=()=>{who=i.value.trim();askBiz()};i.onkeydown=e=>{if(e.key==='Enter')go()};btn('Next',go)}
function askBiz(){say('What kind of business or organisation is it?');['Shop or brand','Food or catering','Consultant or company','Salon, clinic or property','School, church or NGO','Something else'].forEach(t=>btn(t,()=>{biz=t;groups()}))}
function groups(){say('What do you need? Online stores are our most popular starting point for sellers.');btn('★ Online store',()=>level(P[0]));G.forEach((g,i)=>btn(g,()=>{say(g+': choose one.');P.filter(x=>x[6]===i).forEach(x=>btn(x[0],()=>level(x)));btn('Back',groups)}))}
function level(x){say(x[0]+': which fits your budget?');x[1].forEach((v,n)=>btn(x[4][n]+' · '+money(v)+(x[3]?' a month':'')+' · '+x[2][n],()=>{cart.push([x[0],x[4][n],v,x[3],x[5]]);if(x[6]<4)care(x[0]==='Online store');else total()}));btn('Back',groups)}
function care(store){say('Add optional monthly maintenance?');[['Basic',10000,20000],['Standard',20000,40000],['Premium',35000,70000]].forEach(m=>{const v=m[store?2:1];btn(m[0]+' · '+money(v)+' a month',()=>{cart.push(['Maintenance',m[0],v,1,0]);total()})});btn('No, thank you',total)}
function total(){const sum=m=>cart.filter(c=>c[3]===m).reduce((a,c)=>a+c[2],0);const lines=cart.map(text);
if(sum(0))lines.push('One-off total (starting from): '+money(sum(0)));if(sum(1))lines.push('Monthly total: '+money(sum(1)));
if(cart.some(c=>c[4]))lines.push('Qualifying websites and stores get 1 month of social media management free.');
lines.push('Domain, hosting and payment charges are separate.');
const nl=String.fromCharCode(10);say(lines.join(nl));
const a=document.createElement('a');a.href='https://wa.me/2347081924724?text='+encodeURIComponent(['Hello Simis Tech, my name is '+(who||'...')+'. Business: '+biz,...lines].join(nl));a.textContent='Send this on WhatsApp';box.append(a);btn('Add another service',groups);btn('Start again',start)}
function faq(){say('What would you like to know?');[['How do we start?','Send us your business name, what you sell and any logo or photos you have.'],['Can you redesign my website?','Yes, we redesign existing websites too.'],['Is maintenance compulsory?','No. It is an optional monthly service.'],['Is there a free offer?','Multi-page websites and online stores come with 1 month of social media management free.']].forEach(([q,r])=>btn(q,()=>{say(r);btn('Another question',faq);btn('Start my quote',askName)}))}
tog.onclick=()=>{box.hidden=!box.hidden;tog.textContent=box.hidden?'Get a quote':'Close';if(!box.hidden)start()};
const tb=[...document.querySelectorAll('.tabs button')];
const tab=i=>{tb.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));document.querySelectorAll('.panel').forEach((p,n)=>p.hidden=n!==i)};
if(tb.length){tb.forEach((b,i)=>b.onclick=()=>tab(i));tab(0)}
