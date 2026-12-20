// The village is drawn on an integer grid, like a small printed game cartridge.
const canvas=document.querySelector('#world'),ctx=canvas.getContext('2d'),W=588,H=288;
let g=ctx;const ink='#20394b',grass='#e5f4fd',road='#e2bc93';
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function poly(points,c){g.fillStyle=c;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
let seed=83;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
const lots=[[81,82],[218,74],[356,82],[81,215],[218,222],[356,215]];
const colors=[['#b72e43','#ec5a57'],['#285888','#488bc0'],['#c24d27','#f28c42'],['#18725f','#39a588'],['#854776','#b9679e'],['#a85e20','#efa841']];
function tree(x,y,s=1){
  g.save();g.translate(x,y);g.scale(s,s);
  box(-10,-1,21,3,'#b4d0e4');box(-2,-9,5,10,'#6a4b3e');
  for(const [half,top,bottom] of [[13,-31,-7],[10,-36,-16],[7,-40,-25]]){
    poly([[0,top],[-half,bottom],[half,bottom]],'#0d5958');
    poly([[0,top],[-half,bottom],[-2,bottom-4],[4,bottom-2]],'#238779');
    poly([[0,top],[-half+3,bottom-5],[-4,bottom-7],[-2,bottom-5],[2,bottom-9],[half-3,bottom-6]],'#a7d9e9');
    poly([[0,top],[-half+4,bottom-7],[-3,bottom-9],[0,bottom-7],[3,bottom-11],[half-4,bottom-8]],'#f5fcff')
  }g.restore()
}
function windowAt(x,y){box(x,y,13,15,'#765340');box(x+1,y+1,11,12,'#e7a047');box(x+2,y+2,4,4,'#fff3a5');box(x+6,y,2,14,'#f4d9a4');box(x,y+7,13,2,'#ead8ad');box(x-1,y+14,15,2,'#69503b')}
function label(x,y,str){g.font='bold 7px monospace';g.textAlign='center';let w=Math.ceil(g.measureText(str).width)+10;box(x-w/2,y,w,12,ink);box(x-w/2+1,y+1,w-2,9,'#fff1c8');g.fillStyle=ink;g.fillText(str,x,y+8)}
function house(i){let [x,y]=lots[i],[a,b]=colors[i],w=i===4?76:66;g.save();g.translate(x,y);box(-w/2+3,-25,w+2,29,'#a9c7db');box(-w/2,-28,w,28,ink);box(-w/2+2,-27,w-4,24,'#f2d9a1');for(let j=-22;j<-2;j+=6)box(-w/2+2,j,w-4,1,'#d3b680');box(-w/2,-3,w,4,'#8c7660');box(13,-61,8,20,ink);box(14,-60,5,16,'#bb8060');box(11,-62,12,3,'#725446');poly([[-w/2-6,-26],[-w/2+6,-53],[w/2-6,-53],[w/2+6,-26]],ink);for(let k=0;k<5;k++){let inset=6-k*2;box(-w/2+inset,-51+k*5,w-2*inset,5,a);box(-w/2+inset,-51+k*5,w-2*inset,2,b);for(let j=-w/2+inset+5+(k%2)*5;j<w/2-inset;j+=11)box(j,-50+k*5,1,3,b)}box(-w/2-5,-27,w+10,3,ink);windowAt(-w/2+6,-21);windowAt(w/2-19,-21);box(-7,-20,14,21,ink);box(-5,-18,10,18,'#8f6348');box(1,-9,2,2,'#f5cc65');box(-9,1,18,3,'#c0ab86');box(-w/2+7,-54,w-14,3,'#f8fcff');box(-w/2+5,-51,12,2,'#c5e2f3');box(11,-63,12,2,'#ffffff');
  for(let u=-w/2+1;u<w/2-2;u+=9){box(u,-27,7,2,'#f1faff');box(u+1,-25,2,2,'#a9d4e9')}
  label(0,-36,rooms[i][0].toUpperCase());g.restore()}
function fence(x,y,n){box(x,y-5,n*9,2,'#816a49');box(x,y-2,n*9,2,'#d0aa72');for(let i=0;i<=n;i++){box(x+i*9,y-8,3,10,'#8c7150');box(x+i*9,y-8,2,7,'#e4c994');box(x+i*9-1,y-9,4,2,'#f6fbff')}}
const map=document.createElement('canvas');map.width=W;map.height=H;g=map.getContext('2d');box(0,0,W,H,grass);
for(let i=0;i<1200;i++){
  const a=rand(W),b=rand(H);box(a,b,2+rand(5),1,i%3?'#c7dfef':'#ffffff');
  if(i%29===0){box(a,b-1,8,2,'#f8fcff');box(a+2,b-2,4,1,'#ffffff')}
}
function river(y){return Math.floor(436+10*Math.sin(y/37)+7*Math.cos(y/22))}
for(let y=0;y<H;y++){let x=river(y);box(x,y,36,1,'#87b3d1');box(x+2,y,32,1,'#f5fcff');box(x+4,y,28,1,'#1b799d');box(x+6,y,24,1,'#299fc0');if(y%5===0)box(x+8+rand(15),y,4,1,'#a9ebf6')}
function lane(x,y,w,h){box(x-2,y-2,w+4,h+4,'#cbb47f');box(x,y,w,h,road);for(let j=0;j<w*h/70;j++)box(x+rand(w),y+rand(h),2,1,'#cbad76')}
lane(0,111,438,23);lane(134,127,18,136);lane(284,129,15,135);lane(21,251,397,17);lots.forEach(([x,y],i)=>lane(x-8,y,16,(i<3?115:255)-y));for(let j=0;j<12;j++){box(416+j*6,114,5,17,'#bf9161');box(416+j*6,112,5,3,'#7f6b48')}fence(415,114,8);fence(415,135,8);
for(let y=8;y<310;y+=14){if(y<78||y>192){tree(491+rand(9),y,.85);tree(522+rand(7),y+3,.95)}tree(575+rand(8),y,.87)}
for(let x=0;x<422;x+=17)tree(x+rand(6),15+rand(5),.85);
for(let y of [78,209]){tree(17,y+4,.95);tree(131,y-14,.79);tree(280,y-15,.8);tree(403,y+2,.95)}
lots.forEach((l,i)=>{house(i);fence(l[0]-36,l[1]+9,2);fence(l[0]+16,l[1]+9,2)});
for(let x=0;x<W;x+=18)if(x<425||x>477)tree(x,H+23+rand(7),.88);drawCourt();g=ctx;
function pony(x,y,step,face){g.save();g.translate(Math.round(x),Math.round(y));g.scale(face,1);box(-7,-1,15,3,'#8dacc1');box(-5,-6+step,4,6,ink);box(2,-6-step,4,6,ink);box(-6,-2+step,5,2,'#614439');box(2,-2-step,6,2,'#614439');box(-6,-14,13,9,ink);box(-5,-14,11,7,'#cd5c42');box(-5,-13,11,2,'#ffbd68');box(-7,-24,13,12,ink);box(-6,-24,11,10,'#c88753');box(-6,-28,4,7,ink);box(-5,-26,2,4,'#e6ab70');box(1,-28,4,6,ink);box(2,-26,2,3,'#de9e66');box(-8,-24,4,12,'#594638');box(-9,-20,3,6,'#594638');box(1,-21,3,4,'#fff5ce');box(3,-20,2,3,ink);box(3,-17,8,6,ink);box(3,-17,7,4,'#f2c897');box(8,-17,1,1,ink);g.restore()}
g=document.querySelector('#portrait').getContext('2d');pony(13,29,0,1);g=ctx;
