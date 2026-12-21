function addParticles(media){
  let seed=801;
  const rand=()=>((seed=(seed*16807)%2147483647)/2147483647);
  const colors=['#ff9f03','#ff513e','#ff1567','#e00998','#ce11da','#833af7','#4855fa','#1579fc','#00b8ee','#0ac9ff'];
  const paths=[];
  for(let i=0;i<2110;i++){
    const x=rand();
    const y=i<1350?.83-.52*x-.11*Math.sin(7*x-.8)+(rand()+rand()+rand()-1.5)*.185:.57-.32*x-.235*Math.sin(x*5+.18)+(rand()+rand()+rand()-1.5)*.145;
    const radius=(.45+rand()**4*2.6);
    const opacity=Math.min(1,Math.min(x,1-x)*23)*(.08+rand()*(i<1350?.68:.44));
    if(y<.092||y>.91||x>.24&&x<.76&&y>.31&&y<.63) continue;
    paths.push('<circle cx="'+(x*800).toFixed(2)+'" cy="'+(y*513).toFixed(2)+'" r="'+radius.toFixed(2)+'" fill="'+colors[Math.floor(x*colors.length)]+'" opacity="'+opacity.toFixed(2)+'"/>');
  }
  media.insertAdjacentHTML('beforeend','<svg class="sparks" aria-hidden="true" viewBox="0 0 800 513">'+paths.join('')+'</svg>');
}

// Enter the international number as digits, with no leading plus or spaces.
const whatsappNumber = '';
const one = (s,scope=document)=>scope.querySelector(s);
const all = (s,scope=document)=>Array.from(scope.querySelectorAll(s));
const glass=one('.glass');
const menu=one('#main-menu');
const toggle=one('.menu-toggle');
const dialog=one('#enquiry');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior=()=>reduce.matches?'instant':'smooth';
function setMenu(on,restore=false) {
  menu.hidden=!on;
  toggle.setAttribute('aria-expanded',String(on));
  toggle.setAttribute('aria-label',on?'Close main menu':'Open main menu');
  if(restore)toggle.focus({preventScroll:true});
}
toggle.addEventListener('click',()=>setMenu(menu.hidden));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!menu.hidden)setMenu(false,true);
});
document.addEventListener('focusin',e=>{
  if(!menu.hidden&&!glass.contains(e.target))setMenu(false);
});
document.addEventListener('click',e=>{
  if(!menu.hidden&&(!glass.contains(e.target)||e.target.closest('a, .menu button')))setMenu(false,!!e.target.closest('.menu button'));
});
const navigation=all('#main-menu a').map(link=>[link,document.getElementById(link.hash.slice(1))]);
function updateHeader(){
  glass.classList.toggle('scrolled',window.scrollY>4);
  const current=navigation.filter(([,area])=>area.getBoundingClientRect().top<145).pop();
  navigation.forEach(([link])=>{
    if(current&&link===current[0])link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
let scheduled=false;
updateHeader();
window.addEventListener('scroll',()=>{
  if(scheduled)return;
  scheduled=true;requestAnimationFrame(()=>{updateHeader();scheduled=false});
},{passive:true});
addParticles(one('.art'));

// Choose a term in the comparison or change it while preparing an order.
const terms=all('input[name=term]');
const pack=one('#package');
const device=one('#device');
const planLabel=one('#plan-label');
const headings=all('.pricing thead th');
function selectTerm(i) {
  pack.value=String(i);
  terms[i].checked=true;
  planLabel.textContent='Choose '+pack.selectedOptions[0].textContent;
}
terms.forEach((radio,i)=>{
  const row=radio.closest('tr');
  Array.from(row.cells).forEach((cell,j)=>cell.dataset.heading=headings[j].textContent);
  radio.addEventListener('change',()=>selectTerm(i));
  row.addEventListener('click',e=>{
    if(!e.target.closest('input,label')){
      selectTerm(i);radio.focus({preventScroll:true});
    }
  });
});
selectTerm(terms.findIndex(radio=>radio.checked));

// Find a guide by device, alias or player name.
const guides=all('#guides details');
const query=one('#finder');
const simplify=value=>value.toLowerCase().replace(/[^a-z0-9]/g,'');
const synonyms=['fire tv stick amazon stick aftvnews downloader 9557305','amazon cube','tv box','chromecast','tizen','webos','','roku vidaa','android mobile','apple ios ipados','tvos','pc windows 10 windows 11','macos imac macbook','infomir','satellite','mytvonline','roku tv'];
const termsByDevice=guides.map((guide,index)=>simplify([guide.dataset.device,guide.dataset.apps,one('summary',guide).textContent,synonyms[index]].join(' ')));
const filterButtons=all('[data-family]');
let family='all';
function category(i) {
  if(i===8||i===9)return 'mobile';
  if(i===11||i===12)return 'computer';
  if(i>=2 && i<=7)return 'tv';
  return 'box';
}
filterButtons.forEach(b=>b.addEventListener('click',()=>{
  family=b.dataset.family;
  filterDevices();
}));
function filterDevices(){
  filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(family===b.dataset.family)));
  const text=simplify(query.value);
  let count=0;
  guides.forEach((guide,i)=>{
    guide.hidden=(family!=='all' && family!==category(i))||!termsByDevice[i].includes(text);
    if(!guide.hidden)count++;
  });
  one('#empty').hidden=!!count;
  one('#reset').hidden=!query.value&&family==='all';
  one('#count').textContent=count+(count===1?' device guide':' device guides');
}
function clearSearch(){query.value='';family='all';filterDevices()}
query.addEventListener('input',filterDevices);
one('#reset').addEventListener('click',()=>{clearSearch();query.focus()});
function openDetail(detail) {
  if(!detail||detail.tagName!=='DETAILS')return;
  if(detail.dataset.device)clearSearch();
  detail.open=true;
  requestAnimationFrame(()=>detail.scrollIntoView({block:'start',behavior:scrollBehavior()}));
}
all('.open-guide').forEach(a=>a.addEventListener('click',()=>openDetail(document.getElementById(a.hash.slice(1)))));
function followHash(){openDetail(document.getElementById(location.hash.slice(1)))}
window.addEventListener('hashchange',followHash);
if(location.hash)followHash();

// Prepare a local draft. Only the visitor can send it in WhatsApp.
const draft=one('#draft');
const send=one('#send');
const titles={order:'Buy Sky Glass IPTV',trial:'24-Hour Free Trial',support:'Get Help from Support',contact:'Contact Us',reseller:'Enquire About Our Reseller Panel'};
let intent='contact';
function refreshDraft(){
  const chosen=pack.selectedOptions[0].dataset;
  const deviceLine=device.value?' My device is '+device.value+'.':'';
  const messages={
    order:'Hello, I’d like to buy the Sky Glass IPTV subscription for '+chosen.term+' at '+chosen.price+' total. Please confirm availability and the next steps.'+deviceLine,
    trial:'Hello, I’d like to request a 24-hour Sky Glass IPTV free trial.'+deviceLine+' Could you send me the setup instructions?',
    support:'Hello, I need help setting up Sky Glass IPTV.'+deviceLine+' Can you help me choose a compatible player and get started?',
    contact:'Hello, I’d like to find out more about Sky Glass IPTV subscriptions and availability in the UK.',
    reseller:'Hello, I’m interested in the Sky Glass IPTV reseller panel in the UK. Could you share details of packages, credits and activation?'
  };
  draft.value=messages[intent];
  send.href='https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(draft.value);
  one('#routing').textContent=whatsappNumber?'Review and send your message in WhatsApp.':'Select the Sky Glass IPTV business contact in WhatsApp, then review your message before sending.';
  one('.notice',dialog).textContent='';
}
pack.addEventListener('change',()=>{selectTerm(pack.value);refreshDraft()});
device.addEventListener('change',refreshDraft);
all('[data-contact]').forEach(button=>{
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click',()=>{
    if(button.closest('.menu'))setMenu(false,true);
    intent=button.dataset.contact;
    if(intent==='annual'){selectTerm(3);intent='order'}
    one('#dialog-title').textContent=titles[intent];
    one('#plan-field').hidden=intent!=='order';
    one('#device-field').hidden=!['trial','support','order'].includes(intent);
    const guide=button.closest('[data-device]');
    if(guide)device.value=guide.dataset.device;
    refreshDraft();
    dialog.showModal();
    dialog.scrollTop=0;
  });
});
one('.close',dialog).addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
all('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
  const isMessage=button.dataset.copy==='draft';
  const text=isMessage?draft.value:button.dataset.copy;
  const status=isMessage?one('.notice',dialog):button.nextElementSibling;
  try{
    await navigator.clipboard.writeText(text);
    status.textContent=isMessage?'Message copied':'Downloader code copied';
  }catch{
    if(isMessage)draft.select();
    else{
      const r=document.createRange();
      r.selectNodeContents(one('b',button));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(r);
    }
    status.textContent='Use Copy on the selected text.';
  }
}));

// Animate only when visible. Content is fully readable with motion disabled or without JS.
const subjects='main h1,main h2,main h3,main h4,main p,main figure,main .symbol,.highlights li,.perks li,.expanded li,main tr,.credentials,.actions,.guide-tools,.code,footer img,.brand img';
const toReveal=all(subjects).filter(el=>!el.closest('dialog'));
if('IntersectionObserver' in window&&!reduce.matches){
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target;
      el.classList.remove('waiting');
      el.classList.add('arrive');
      reveal.unobserve(el);
    }
  },{threshold:0,rootMargin:'0px 0px -12px 0px'});
  for(const el of toReveal){
    el.classList.add('waiting');
    reveal.observe(el);
  }
  document.addEventListener('animationend',e=>{
    if(e.animationName==='appear')e.target.classList.remove('arrive');
  });
  document.addEventListener('focusin',e=>{
    const el=e.target.closest('.waiting');
    if(el){el.classList.remove('waiting');reveal.unobserve(el)}
  });
}
