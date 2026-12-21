// Rebuild the static, searchable page with "node build.cjs".
const fs = require("node:fs");
const source = file => fs.readFileSync(file, 'utf8').trim();
const records = file => source(file).split(/\r?\n\r?\n/).map(block=>block.split(/\r?\n/));
const devices = records("devices.txt").map(([row,heading,...lines])=>{
  const [name,apps] = row.split('|');
  return {name, apps, heading, lines};
});
const faqs = records('faq.txt');
const packages = [
 ['1 Month',12,'12','Short-term viewing'],
 ['3 Months',20,'6.67','Flexible entertainment'],
 ['6 Months',30,'5','Regular viewers'],
 ['12 Months',45,'3.75','Maximum savings']
];
const icon = id => '<svg aria-hidden="true" focusable="false"><use href="#'+id+'"/></svg>';
const index = i => '<span class="num">'+(i+1)+'.</span> ';
const deviceIcon = i => i === 0 ? 'remote' : [1,13,14,15,16].includes(i) ? 'box' : [8,9].includes(i) ? 'phone' : [11,12].includes(i) ? 'laptop' : 'tv';
const closeList = '</ol>';
function guide({name,apps,heading,lines},i) {
  let html = '<details id="guide-'+(i+1)+'" data-device="'+name+'" data-apps="'+apps+'"><summary><h3>'+icon(deviceIcon(i))+'<span>'+index(i)+heading+'</span></h3></summary><div class="expanded">';
  let inList=false;
  for (const line of lines){
    if(line.startsWith('- ')){
      if(!inList){html+='<ol>';inList=true}
      html+='<li>'+line.slice(2).replace(/^([^:]+:)/,'<strong>$1</strong>')+'</li>';
      continue;
    }
    if(inList){html+=closeList;inList=false}
    if(line.startsWith('#'))html+='<h4>'+line.slice(1)+'</h4><button class="code" data-copy="9557305" aria-label="Copy Downloader code 9557305"><b>9557305</b>'+icon('copy')+'<span>Copy code</span></button><span role="status" class="notice"></span>';
    else html+='<p>'+line.replace('Important:', '<strong>Important:</strong>').replace('Contact support','<button class="inline" data-contact="support">Contact support</button>')+'</p>';
  }
  if(inList)html+=closeList;
  return html+'</div></details>';
}
const replacements={
 icons:source('icons.svg'),
 guides:devices.map(guide).join('\n'),
 deviceOptions:devices.map(d=>'<option>'+d.name+'</option>').join(''),
 players:devices.map((d,i)=>'<tr><th scope="row"><a class="open-guide" href="#guide-'+(i+1)+'">'+d.name+'</a></th><td>'+d.apps+'</td></tr>').join('\n'),
 faqs:faqs.map(([q,a],i)=>'<details id="faq-'+(i+1)+'"><summary><h3><span>'+index(i)+q+'</span></h3></summary><div class="expanded"><p>'+a+'</p></div></details>').join('\n'),
 prices:packages.map(([term,total,monthly,best],i)=>'<tr><th scope="row"><label><input type="radio" name="term" value="'+i+'" '+(i===3?'checked':'')+'><span>'+term+'</span></label></th><td>£'+total+'</td><td>£'+monthly+'/month</td><td>'+best+'</td></tr>').join('\n'),
 planOptions:packages.map(([term,total],i)=>'<option value="'+i+'" data-term="'+term+'" data-price="£'+total+'" '+(i===3?'selected':'')+'>'+term+' · £'+total+'</option>').join('')
};
if(devices.length!==17 || faqs.length!==14 || faqs.some(row=>row.length!==2))throw Error('Invalid content');
const html=source('page.html').replace(/@@(\w+)/g,(_,key)=>replacements[key]).replace(/{{(\w+)}}/g,(_,id)=>icon(id));
if (/@@|undefined/.test(html)) throw Error('Missing section');
fs.writeFileSync('dist/index.html',html+'\n');

