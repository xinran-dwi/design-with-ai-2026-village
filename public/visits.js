// Retro visit counter: one visit per browser session, shown in the top bar.
(async()=>{
  const el=document.getElementById('visits');if(!el)return;
  let first=true;try{first=!sessionStorage.dwaiCounted}catch{}
  try{
    const response=await fetch('/api/visits',{method:first?'POST':'GET',signal:AbortSignal.timeout(8000)});
    const {count}=await response.json();
    if(!response.ok||!Number.isFinite(count))return;
    if(first)try{sessionStorage.dwaiCounted='1'}catch{}
    const label=document.createElement('span');label.className='label';label.textContent='visitors';
    const digits=document.createElement('span');digits.className='digits';
    for(const d of String(count).padStart(6,'0'))digits.append(Object.assign(document.createElement('b'),{textContent:d}));
    el.replaceChildren(Object.assign(document.createElement('span'),{className:'star',textContent:'★'}),digits,label);
    el.title=count.toLocaleString()+' visits to the village';el.hidden=false
  }catch{}
})();
