// The host skates a figure eight until a guest crosses from the village.
const plaza={x:526,y:124,r:38};
const host={x:539,y:118,angle:0,stage:'skate',spin:0,hold:0,crossed:false,received:false};
function inPlaza(px,py){return Math.hypot(px-plaza.x,py-plaza.y)<plaza.r-2}
function handingCard(){return host.stage==='approach'||host.stage==='offer'}
// Include the full visible figures, not just their feet, in the separation check.
function hostOverlaps(px,py,hx=host.x,hy=host.y){
  return Math.abs(px-hx)<22&&Math.abs(py-hy)<34
}
function drawCourt(){
  for(let dy=-plaza.r;dy<=plaza.r;dy++){
    const half=Math.floor(Math.sqrt(plaza.r**2-dy**2));
    const left=plaza.x-half,width=half*2+1;
    box(left,plaza.y+dy,width,1,'#8ba5bc');
    if(half>2)box(left+2,plaza.y+dy,width-4,1,'#f4fcff');
    if(half>4)box(left+4,plaza.y+dy,width-8,1,dy<-20?'#b4dce9':'#c6e9f1')
  }
  // Hairline skate tracings sit beneath the skater, etched into the ice.
  for(let i=0;i<120;i++){
    const angle=i*Math.PI/60;
    box(plaza.x+7+18*Math.sin(angle),plaza.y+10*Math.sin(2*angle),2,1,'#eafaff')
  }
  box(483,116,11,16,road);
  for(const [a,b] of [[503,89],[550,91],[552,156]]){
    box(a-4,b-3,9,4,'#ae7652');box(a-5,b-5,11,3,'#d3906b');
    for(let j=-3;j<=3;j+=3){box(a+j,b-8,2,4,'#688251');box(a+j-1,b-9,3,2,'#f3c766')}
  }
}
function moveHostTo(a,b,speed,dt){
  const dx=a-host.x,dy=b-host.y,d=Math.hypot(dx,dy),step=speed*dt;
  const fraction=d===0?1:Math.min(1,step/d);
  const nextX=host.x+dx*fraction,nextY=host.y+dy*fraction;
  if(hostOverlaps(x,y,nextX,nextY))return false;
  if(route.length&&route.some(([px,py])=>hostOverlaps(px,py,nextX,nextY)))return false;
  host.x=nextX;host.y=nextY;return fraction===1
}
function updateHost(dt){
  if(room>=0||panel.open)return;
  if(x<bridgeLeft){host.crossed=false;host.received=false}
  if(x>=bridgeLeft&&x<480&&y>=115&&y<=134)host.crossed=true;
  if(host.stage==='skate'&&host.crossed&&!host.received&&inPlaza(x,y)){
    host.stage='approach';host.spin=0;keys.clear();route=[];arrive=null;face=1;
    $('speech').textContent='Someone in the plaza has a card for you.'
  }
  if(host.stage==='approach'){
    if(moveHostTo(x+32,y-1,29,dt)){host.stage='offer';host.hold=0}
  }else if(host.stage==='offer'){
    host.hold+=dt;
    if(host.hold>=1){host.stage='skate';host.received=true;keys.clear();chime();openHolidayCard();hud()}
  }else{
    if(host.spin>0){host.spin=Math.max(0,host.spin-dt);return}
    const before=host.angle;
    host.angle=(before+dt*.85)%(2*Math.PI);
    const reached=moveHostTo(plaza.x+9+17*Math.sin(host.angle),plaza.y+10*Math.sin(2*host.angle),32,dt);
    if(reached&&before<Math.PI/2&&host.angle>=Math.PI/2)host.spin=1.25

  }
}
function drawHost(t){
  const a=Math.round(host.x),b=Math.round(host.y),offer=host.stage==='offer';
  const spinning=host.spin>0,turn=(1.25-host.spin)*Math.PI*3.2;
  const stretch=!offer&&!spinning?Math.max(0,Math.sin(t/320)):0;
  const lift=Math.round(stretch*4)+(spinning?3:0);
  const glideDirection=host.stage==='approach'?-1:Math.cos(host.angle)>=0?1:-1;
  g.save();g.translate(a,b);box(-7,0,15,2,'#92bfce');
  if(spinning)g.scale((Math.cos(turn)>=0?1:-1)*Math.max(.42,Math.abs(Math.cos(turn))),1);
  else if(!offer)g.scale(-glideDirection,1);
  box(-4,-7,4,7,'#343d42');box(-6,-2,6,3,'#4d5760');
  box(-7,1,8,1,'#688c9c');box(-8,0,2,1,'#eefaff');
  const skateX=2+lift;
  poly([[1,-8],[5,-8],[skateX+3,-2-lift],[skateX,-1-lift]],'#39434a');
  box(skateX,-2-lift,6,3,'#47515b');box(skateX-1,1-lift,8,1,'#608797');
  if(!offer&&!spinning)g.translate(-Math.round(stretch*2),0);
  box(-6,-17,12,11,'#343c3a');box(-4,-16,8,8,'#535953');
  for(let u=-3;u<5;u+=2)box(u,-13,1,5,'#454e49');
  box(-5,-26,11,10,'#d9a688');box(-6,-25,2,6,'#ebbc9b');box(-4,-26,9,7,'#edc3a5');
  box(-5,-29,10,4,'#333532');box(-3,-30,7,1,'#50504b');box(-6,-27,4,4,'#363733');
  box(-5,-27,6,2,'#464541');box(4,-26,2,4,'#383a37');
  for(const u of [-6,0]){box(u+1,-25,3,1,'#292f2e');box(u,-24,1,3,'#292f2e');box(u+4,-24,1,3,'#292f2e');box(u+1,-21,3,1,'#292f2e');box(u+1,-23,1,1,'#49443a')}
  box(-1,-24,2,1,'#292f2e');
  // Unshaded cheeks, a bare chin, and an exposed neck above the sweater collar.
  box(-5,-20,10,3,'#f6cfb1');box(-4,-17,8,2,'#f6cfb1');box(-2,-15,4,2,'#edb998');
  box(-2,-18,2,1,'#d98879');
  if(spinning&&Math.cos(turn)<0){box(-5,-28,10,10,'#393c39');box(-4,-19,8,2,'#535551')}
  if(offer){
    box(-10,-14,6,4,'#545c55');box(-9,-10,13,3,'#434d47');
    box(-17,-17,12,9,'#a15b49');box(-16,-16,10,7,'#fff0cb');box(-9,-15,2,2,'#66758a');
    box(-17,-13,3,3,'#e2ac88');box(-7,-11,3,3,'#f0c7a5')
  }else if(spinning){
    box(-8,-16,4,3,'#464f48');box(-8,-20,3,6,'#59605b');box(-8,-22,3,3,'#efc3a3');
    box(4,-16,5,3,'#464f48');box(7,-20,3,6,'#59605b');box(7,-22,3,3,'#efc3a3')
  }else{
    box(-11,-15,7,3,'#454d49');box(-13,-16,3,3,'#ecc4a5');
    box(4,-14,7,3,'#535b55');box(10,-13,3,3,'#edc3a5')
  }
  g.restore()
}
function openHolidayCard(){
  $('tag').textContent='DESIGN WITH AI 2026 VILLAGE · DECEMBER';
  $('heading').textContent='A postcard from Xinran';
  const image=document.createElement('img');image.id='holidayCard';image.src='holiday-card.png';
  image.alt='Dear reader, thank you for reading along this year, from wherever you are and in whatever language you think in. It truly means the world. See you in 2027. Xinran. To you, wherever you’re reading this, anywhere in the world.';
  const link=document.createElement('a');link.href=image.src;link.target='_blank';link.rel='noopener';link.title='View the full-size postcard';link.append(image);
  $('items').replaceChildren(link);panel.showModal()
}
