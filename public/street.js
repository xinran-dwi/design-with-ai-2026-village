// Street encounters stay in the world. Approaching, tapping or clicking starts a conversation.
const neighbors = [
  {name:'Village postman', x:440,y:125, text:'Can you see the library? I stacked Already Whole one book too high.', links:[['Already Whole, by Xinran','https://book.xinranma.com']]},
  {name:'Circulation bell', x:39,y:120,text:'Ding! From 20,000 readers in January to more than 48,000 this year. That’s a lot of letters.',links:[['Read the 20,000-reader story',base+'p/20000-subscribers-and-how-i-got-here']]},
];
let mailDirection=-1,mailSteps=0,speaking=-1,ignored=-1,waitingFor=-1;
function externalLink(title,url){const a=document.createElement('a');a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener';return a}
function talk(i){
  if(speaking===i)return;
  speaking=i;const bubble=$('chat');bubble.hidden=i<0;
  if(i<0)return;
  const person=neighbors[i];$('speaker').textContent=person.name;
  $('line').textContent=person.text;
  $('chatLinks').replaceChildren(...person.links.map(([title,url])=>externalLink(title,url)));chime()
}
function cartBlocks(px,py,cartX=neighbors[0].x,dir=mailDirection){
  const along=(px-cartX)*dir,depth=py-neighbors[0].y;
  return along>=-9&&along<=36&&depth>=-21&&depth<3
}
function cartDistance(){
  const man=neighbors[0],along=(x-man.x)*mailDirection;
  return Math.hypot(along-Math.max(0,Math.min(30,along)),y-man.y)
}
function updateStreet(dt){
  if(room>=0||panel.open){talk(-1);waitingFor=-1;return}
  const man=neighbors[0];
  if(speaking!==0&&waitingFor!==0&&!route.length){
    const direction=man.x>=440?-1:man.x<=63?1:mailDirection;
    const next=man.x+direction*dt*13;
    if(!cartBlocks(x,y,next,direction)){man.x=next;mailDirection=direction;mailSteps+=dt*6}
  }
  const distance=n=>n===man?cartDistance():Math.hypot(n.x-x,n.y-y);
  if(ignored>=0&&distance(neighbors[ignored])>37)ignored=-1;
  if(speaking>=0&&distance(neighbors[speaking])>43)talk(-1);
  let close=neighbors.findIndex((n,i)=>i!==ignored&&distance(n)<28);
  if(close>=0)talk(close);
  if(speaking>=0){
    const n=neighbors[speaking],bubble=$('chat'),width=canvas.clientWidth;
    const anchor=(n.x-cam)*width/vw, half=bubble.offsetWidth/2;
    const center=Math.max(half+5,Math.min(width-half-5,anchor));
    bubble.style.left=center+'px';bubble.style.bottom=Math.max(0,Math.min(canvas.clientHeight-bubble.offsetHeight-4,(vh+camY-n.y+29)*canvas.clientHeight/vh))+'px';
    bubble.style.setProperty('--tail',Math.max(10,Math.min(95,(anchor-center+half)/(half*2)*100))+'%')
  }
}
function clickNeighbor(a,b){
  let i=neighbors.findIndex((n,j)=>a>=n.x-(j===0?32:12)&&a<=n.x+(j===0?32:12)&&b>=n.y-30&&b<=n.y+4);
  if(i<0)return false;
  ignored=-1;waitingFor=i;travel(neighbors[i].x,neighbors[i].y+8,()=>{waitingFor=-1;talk(i)});return true
}
function mailman(n){
  g.save();g.translate(Math.round(n.x),n.y);g.scale(mailDirection,1);
  let step=Math.floor(mailSteps)%2;
  box(-8,0,39,2,'#9a9266');box(-5,-8,4,8-step,ink);box(1,-8,4,7+step,ink);
  box(-6,-16,12,10,ink);box(-5,-15,10,7,'#598295');box(-4,-23,9,8,'#b87752');
  box(-5,-24,10,3,ink);box(-4,-26,9,3,'#52768d');box(-5,-23,13,2,'#354955');box(3,-20,1,2,ink);
  box(-4,-14,3,8,'#d9ae68');box(-7,-11,7,5,'#886148');box(4,-14,7,3,'#6093a1');box(9,-13,5,2,'#d99c6e');
  box(11,-12,4,2,ink);box(14,-10,20,6,ink);box(15,-9,18,3,'#c39156');
  for(let i=0;i<2;i++)for(let j=0;j<(i?4:6);j++){
    let left=14+i*10+(j%2);box(left,-13-j*3,10,3,['#a95344','#426f70','#cf9850'][j%3]);box(left+2,-12-j*3,7,1,'#eddbab')
  }
  for(let axle of [17,29]){box(axle,-4,4,5,ink);box(axle+1,-3,2,2,'#c8b379')}g.restore()
}
function streetArt(front){
  neighbors.forEach((n,i)=>{if(!i){if(!front)mailman(n);return}if((n.y>y)!==front)return;
    let a=n.x,b=n.y;
    if(i===1){box(a-9,b-24,3,24,ink);box(a-9,b-25,20,3,'#76563d');box(a+1,b-22,2,4,ink);box(a-2,b-18,8,8,'#ba853b');box(a-4,b-12,12,3,'#efd174');box(a,b-9,3,3,ink)}
  })
}
