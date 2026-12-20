// Each souvenir has an original pixel drawing and an entry in the field journal.
const exhibits = [
  ['First edition','Inspect the book','In January the newsletter crossed 20,000 readers. By year’s end, more than 48,000 had joined.',[
    '.kkkkkk.kkkkkk.','kppppppkppppppk','kpyyyppkpyyyppk','kppppppkppppppk','kpyyyypppyyyy pk','kppppppkppppppk','kppppppkrpppppk','kkkkkkpkrkkkkkk']],
  ['Pocket terminal','Boot the terminal','From Plan mode to merged pull requests, designers shared how they work directly in code.',[
    '..kkkkkkkkkk..','..kppppppppk..','..kpkkkkkkpk..','..kpkgkkgkpk..','..kpkkgkkkpk..','..kpppppprpk..','....kkkkkk....','.kkkkkkkkkkkk.','kppkpkpkpkpppk','kkkkkkkkkkkkkk']],
  ['Kitchen clapper','Roll the camera','Demo Kitchen turns a project into an MP4 or GIF. Consider this the opening shot of your own village tour.',[
    '...........kk..','.......kkkppk..','...kkkppkkk....','kkppkkk........','k..............','kkkkkkkkkkkkkk.','krrrrrrrrrrrrk.','krpppprppppprk.','krrrrrrrrrrrrk.','kkkkkkkkkkkkkk.']],
  ['Library card','Stamp the card','At Thanksgiving the library opened its doors, bringing articles, talks, and Claude skills together.',[
    '.kkkkkkkkkkkkk.','kpppppppppppppk','kpkkkppyyyyyppk','kpkggkppppppppk','kpkkkppyyyypppk','kpppppppppppppk','kprrprrprrprrpk','.kkkkkkkkkkkkk.']],
  ['Stage microphone','Check the mic','Twelve talks filled two seasons. More than 3,000 people signed up for each season of AI-Powered Design Workflows.',[
    '.....kkkk.....','....kppppk....','....kpkppk....','....kppkpk....','...kkppppkk...','...k.kkkk.k...','....kkkkkk....','......kk......','......kk......','...kkkkkkkk...']],
  ['Travel postcard','Turn the postcard','A summer in South America with family, working just a few hours a day. A small paper reminder of a very big change.',[
    'kkkkkkkkkkkkkkk','kppppppppppprrk','kppggpppkppprrk','kpggggppkpppppk','kggyyggpkyyyppk','kyyyyyypkpppppk','kpppppppkyyyppk','kkkkkkkkkkkkkkk']]
];
const pixelInk={k:'#364337',p:'#fff1c2',y:'#cbab72',g:'#87bb81',r:'#dd7253'};
let stamps=new Set();try{stamps=new Set(JSON.parse(localStorage.inkwellStamps||'[]').filter(i=>exhibits[i]))}catch{}
let changeAt=-9999;
let approachedRoom=-1;
function nearExhibit(){return room>=0 && Math.hypot(x-260,y-154)<31}
function drawObject(id,cx,cy,scale){let rows=exhibits[id][3];rows.forEach((row,j)=>[...row].forEach((c,k)=>{if(pixelInk[c])box(cx-15*scale/2+k*scale,cy-rows.length*scale+j*scale,scale,scale,pixelInk[c])}))}
function checkExhibitApproach(){
  if(room<0||Math.hypot(x-260,y-154)>39){approachedRoom=-1;return}
  if(!panel.open&&approachedRoom!==room&&nearExhibit())inspect()
}
function pedestal(t){box(239,137,43,8,'#79563e');box(241,144,4,10,ink);box(275,144,4,10,ink);box(237,135,46,5,'#c29464');drawObject(room,260,135,2);label(260,nearExhibit()?97:100,nearExhibit()?exhibits[room][1].toUpperCase():exhibits[room][0].toUpperCase());if(!stamps.has(room))spark(286,122+Math.sin(t/330)*2,'#fff2a6')}
function inspect(){
  if(room<0||panel.open)return;
  approachedRoom=room;
  if(!stamps.has(room)){stamps.add(room);try{localStorage.inkwellStamps=JSON.stringify([...stamps])}catch{}chime()}
  show(room);hud()
}
function spark(x,y,c){box(x,y-2,1,5,c);box(x-2,y,5,1,c)}
function outdoors(t){let phase=t/1000;for(let i=0;i<12;i++){let y=(i*27+phase*6)%H;box(river(y)+9+(i*7)%13,y,4,1,'#c2e2d5')}
for(let [i,[a,b]] of lots.entries()){let n=near()===i;for(let j=0;j<3;j++){let age=(phase*.4+j/3+i*.17)%1;g.globalAlpha=(1-age)*.52;box(a+15+age*8,b-64-age*15,3+Math.floor(age*4),2,'#f6eed5')}g.globalAlpha=1;if(n){box(a-5,b-17,10,17,'#46513b');box(a-5,b-17,2,16,'#ffe193');box(a-8,b+4,16,4,'#e4af55');box(a-5,b+5,10,1,'#fff1a2');let h=Math.round(Math.sin(phase*5));poly([[a-3,b+11+h],[a,b+8+h],[a+3,b+11+h]],'#705b39')}}
}
// Slow, sparse flakes stay behind the characters and in-game dialogs.
const stillWeather=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function snowfall(t){
  if(stillWeather)return;
  const phase=t/1000;
  for(let i=0;i<44;i++){
    const a=(i*79+8*Math.sin(phase*.55+i)+phase*(i%3+2))%W;
    const b=(i*47+phase*(7+i%9))%H;
    box(a,b,i%5===0?2:1,1,'#ffffff');
    if(i%5===0)box(a+1,b+1,1,1,'#c8e2f2')
  }
}
