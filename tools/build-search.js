// node tools/build-search.js  → search-index.json
const fs=require('fs');
const META={html:'HTML',css:'CSS',javascript:'JavaScript',python:'Python',sql:'SQL',php:'PHP',computer:'کۆمپیوتەر',ai:'زیرەکی دەستکرد',network:'تۆڕ و ئینتەرنێت'};
const out=[];
for(const id of Object.keys(META)){
  const txt=fs.readFileSync('courses/'+id+'.md','utf8').replace(/\r/g,'');
  const parts=txt.split(/^# /m).slice(1);
  parts.forEach((p,i)=>{
    const lines=p.split('\n'); const title=lines.shift().trim();
    let inCode=false, body=[];
    for(const l of lines){
      if(l.trim().startsWith('```')){inCode=!inCode; continue;}
      if(inCode){ body.push(l); continue; }
      if(/^@(time|level)/.test(l)) continue;
      body.push(l.replace(/^@(practice|quiz):\s*/,'').replace(/[*`>#]/g,'').replace(/^\s*[-\d.]+\s/,''));
    }
    const text=body.join(' ').replace(/\s+/g,' ').trim();
    out.push({c:id,cn:META[id],i,t:title.replace(/[*`]/g,''),x:text.slice(0,1500)});
  });
}
fs.writeFileSync('search-index.json',JSON.stringify(out));
console.log('search-index.json',out.length,'lessons',(fs.statSync('search-index.json').size/1024|0)+'KB');
