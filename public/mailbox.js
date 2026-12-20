const mailbox={x:282,y:153};
let postcardFlag=false,postmarkTime=-10000,postcardText='',postcardId=null,posting=false;
function besideMailbox(){return room<0&&Math.hypot(x-mailbox.x,y-mailbox.y)<22}
let mailboxVisited=false;
function checkMailboxApproach(fromX,fromY){
  const distance=Math.hypot(x-mailbox.x,y-mailbox.y);
  if(room>=0||distance>30){mailboxVisited=false;return}
  if(mailboxVisited||panel.open||!besideMailbox())return;
  const destination=route[route.length-1];
  if(destination&&Math.hypot(destination[0]-mailbox.x,destination[1]-mailbox.y)>=22)return;
  if(distance<Math.hypot(fromX-mailbox.x,fromY-mailbox.y))openMailbox()
}
function drawMailbox(){
  const {x:a,y:b}=mailbox;
  box(a-9,b,20,2,'#83a266');box(a-2,b-12,4,13,'#72553e');
  box(a-8,b-22,16,12,ink);box(a-6,b-24,12,3,ink);box(a-6,b-22,12,10,'#bd5440');
  box(a-5,b-20,10,3,'#423f36');box(a-4,b-15,7,2,'#fff0be');
  box(a+7,b-(postcardFlag?29:17),2,12,'#875339');box(a+8,b-(postcardFlag?29:9),5,4,'#e99b42');
  if(last-postmarkTime<1200){const drift=Math.floor((last-postmarkTime)/125);box(a-4,b-30-drift,9,5,'#ffeed0');box(a-2,b-28-drift,5,1,'#c47b62')}
  box(a-4,b-16,8,5,'#fff0c6');poly([[a-4,b-16],[a,b-13],[a+4,b-16]],'#c99472')
}
function clickMailbox(a,b){
  if(Math.abs(a-mailbox.x)>13||b<mailbox.y-30||b>mailbox.y+5)return false;
  travel(mailbox.x,mailbox.y+6,openMailbox);return true
}
function openMailbox(){
  if(room>=0||panel.open)return;
  mailboxVisited=true;keys.clear();route=[];arrive=null;
  $('tag').textContent='DESIGN WITH AI 2026 VILLAGE POST · DECEMBER';$('heading').textContent='Dear Design with AI,';
  $('items').replaceChildren($('postcardTemplate').content.cloneNode(true));
  const form=$('letterForm'),note=$('letterBody'),send=$('sendLetter'),status=$('letterStatus');
  note.value=postcardText;
  function update(){postcardText=note.value;send.disabled=posting||!postcardText.trim();$('letterCount').textContent=postcardText.length+' / 500'}
  note.oninput=()=>{postcardId=null;status.textContent='';update()};update();
  form.onsubmit=async event=>{
    event.preventDefault();if(posting||!note.value.trim())return;
    posting=true;note.readOnly=true;send.disabled=true;$('close').disabled=true;status.textContent='Posting…';
    try{
      postcardId??=crypto.randomUUID();
      const response=await fetch('/api/postcards',{method:'POST',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json'},body:JSON.stringify({id:postcardId,message:note.value.trim()})});
      if(!response.ok||!(await response.json()).delivered)throw Error('Undelivered');
      postcardFlag=true;postmarkTime=last;postcardText='';postcardId=null;panel.close();chime();announceStreet('Postcard delivered to Design with AI. Thanks for writing!')
    }catch{status.textContent='Your postcard is still here. Try posting it again.'}
    finally{posting=false;note.readOnly=false;$('close').disabled=false;send.disabled=!note.value.trim()}
  };
  panel.showModal();note.focus()
}
