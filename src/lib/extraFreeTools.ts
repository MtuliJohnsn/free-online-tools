export function choiceList(text:string):string[]{return [...new Set(text.split(/\r\n?|\n/).map(x=>x.trim()).filter(Boolean))];}
export function workMinutes(start:string,end:string,breakMins:number):number|null{
 const parse=(s:string)=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))return NaN;const [h,m]=s.split(':').map(Number);return h*60+m;};
 const a=parse(start),b=parse(end);if(!Number.isFinite(a)||!Number.isFinite(b)||!Number.isInteger(breakMins)||breakMins<0)return null;
 const total=(b-a+1440)%1440;return breakMins>total?null:total-breakMins;
}
export function sortLines(text:string,mode:'asc'|'desc'|'length',unique:boolean,ignoreCase:boolean):string{
 let lines=text.split(/\r\n?|\n/);
 if(unique){const seen=new Set<string>();lines=lines.filter(line=>{const key=ignoreCase?line.toLocaleLowerCase('en'):line;if(seen.has(key))return false;seen.add(key);return true;});}
 const collator=new Intl.Collator('en',{numeric:true,sensitivity:ignoreCase?'accent':'variant'});
 lines.sort((a,b)=>mode==='length'?Array.from(a).length-Array.from(b).length:collator.compare(a,b)*(mode==='desc'?-1:1));
 return lines.join('\n');
}
export function compoundEstimate(initial:number,monthly:number,annualPct:number,years:number){
 if(![initial,monthly,annualPct,years].every(Number.isFinite)||initial<0||initial>1e8||monthly<0||monthly>1e6||annualPct< -50||annualPct>50||!Number.isInteger(years)||years<1||years>50)return null;
 const monthlyRate=Math.expm1(Math.log1p(annualPct/100)/12),months=12*years;
 let balance=initial;const points=[{year:0,balance,contributed:initial}];
 for(let m=1;m<=months;m++){balance=balance*(1+monthlyRate)+monthly;if(!Number.isFinite(balance)||balance>1e12)return null;if(m%12===0)points.push({year:m/12,balance,contributed:initial+monthly*m});}
 const contributed=initial+monthly*months;return {balance,contributed,growth:balance-contributed,points};
}
export function elapsedLabel(ms:number){const total=Math.max(0,Math.floor(ms/1000));const hours=Math.floor(total/3600),mins=Math.floor(total/60)%60,secs=total%60;return [hours,mins,secs].map(x=>String(x).padStart(2,'0')).join(':');}

export function stopwatchLabel(ms:number){return elapsedLabel(ms)+'.'+Math.floor(Math.max(0,ms)%1000/100);}
