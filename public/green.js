// Draw the modest wooden sign with whole pixels so its lettering scales cleanly.
const signLetters={
 d:['...#','...#','.###','#..#','#..#','.###','....'],
 e:['....','....','.##.','#..#','###.','.###','....'],
 s:['....','....','.###','##..','..##','###.','....'],
 i:['#','.','#','#','#','#','.'],
 g:['....','....','.###','#..#','.###','...#','.##.'],
 n:['....','....','###.','#..#','#..#','#..#','....'],
 w:['.....','.....','#...#','#.#.#','#.#.#','.#.#.','.....'],
 t:['.#.','.#.','###','.#.','.#.','..#','...'],
 h:['#...','#...','###.','#..#','#..#','#..#','....'],
 a:['....','....','.##.','...#','####','.###','....'],
 '.':['.','.','.','.','.','#','.'],
 c:['....','....','.###','#...','#...','.###','....'],
 o:['....','....','.##.','#..#','#..#','.##.','....']
};
let streetNotice='',noticeUntil=0,bridgeNote=-1,noteAt=-5000;
const bridgeLeft=421,noteWidth=13;
function announceStreet(text){streetNotice=text;noticeUntil=last+4300;hud()}
function playPlank(index){
  if(!sound)return;
  ac??=new AudioContext();
  const tone=ac.createOscillator(),gain=ac.createGain(),now=ac.currentTime;
  tone.type='sine';tone.frequency.value=[392,494,587,784][index];
  gain.gain.setValueAtTime(.085,now);gain.gain.exponentialRampToValueAtTime(.001,now+.35);
  tone.connect(gain);gain.connect(ac.destination);tone.start();tone.stop(now+.36)
}
function outdoorPlay(){
  if(room>=0||panel.open){bridgeNote=-1;return}
  const plank=Math.floor((x-bridgeLeft)/noteWidth);
  const next=(y>=115&&y<=134&&plank>=0&&plank<4)?plank:-1;
  if(next!==bridgeNote){bridgeNote=next;if(next>=0){noteAt=last;playPlank(next);if(!sound)announceStreet('Musical bridge! Turn sound on to hear the planks.')}} 
  if(noticeUntil&&last>=noticeUntil){noticeUntil=0;hud()}
}
// The snowman stands at the southwest edge of the postcard plaza.
function drawYearSnowman(){
  g.save();g.translate(plaza.x-25,plaza.y+46);
  box(-12,0,25,2,'#b5cfdf');
  poly([[-7,-17],[6,-17],[11,-12],[12,-5],[8,0],[-8,0],[-12,-4],[-12,-11]],'#91b6cb');
  poly([[-7,-17],[4,-17],[9,-12],[9,-5],[6,-2],[-7,-2],[-10,-6],[-10,-11]],'#fffdf4');
  poly([[-6,-30],[5,-30],[8,-27],[8,-20],[5,-17],[-5,-17],[-8,-20],[-8,-26]],'#a7c8d9');
  box(-6,-28,12,9,'#fffdf4');box(-5,-20,10,2,'#f3f9fa');
  box(-8,-30,16,3,'#15495b');box(-6,-34,12,4,'#277888');box(-3,-36,6,2,'#318c94');box(-2,-38,4,3,'#fff3cd');
  box(-4,-25,2,2,'#203745');box(2,-25,2,2,'#203745');poly([[0,-22],[7,-21],[0,-20]],'#e77a32');
  box(-7,-18,15,3,'#bd3944');box(4,-15,4,6,'#dc5355');
  box(-14,-15,3,2,'#73513e');box(11,-16,4,2,'#73513e');
  box(-15,-13,30,12,'#173945');box(-14,-12,28,10,'#326557');box(-13,-14,26,1,'#fff9e9');
  const digits=['1111000110011001100011111','0111010001100011000101110','1111000110011001100011111','0111010000111101000101110'];
  digits.forEach((bits,i)=>{for(let j=0;j<25;j++)if(bits[j]==='1')box(-12+i*6+(j%5),-10+Math.floor(j/5),1,1,'#fff5ce')});
  box(-15,-11,3,3,'#724b37');box(12,-11,3,3,'#724b37');
  g.restore()
}
function paintGreen(t){
  drawYearSnowman();
  const a=217,b=165;
  box(a-29,b-10,3,12,'#5c4338');box(a+26,b-10,3,12,'#5c4338');
  box(a-38,b-20,76,14,'#253d4b');box(a-37,b-19,74,12,'#fff3ce');
  box(a-37,b-21,74,2,'#fbfdff');
  let cursor=a-32;
  for(const char of 'designwithai.co'){
    const glyph=signLetters[char];
    glyph.forEach((row,dy)=>{for(let dx=0;dx<row.length;dx++)if(row[dx]==='#')box(cursor+dx,b-17+dy,1,1,'#172e43')});
    cursor+=glyph[0].length+1
  }
  for(let i=0;i<4;i++){
    const left=bridgeLeft+i*noteWidth;
    box(left+1,129,noteWidth-2,2,['#b96d57','#d49c58','#85aba0','#917b98'][i]);
    if(bridgeNote===i){box(left+1,130,noteWidth-2,1,'#fff0a1');let lift=Math.min(12,(t-noteAt)/45);
      if(lift<12){box(left+5,114-lift,3,2,ink);box(left+7,109-lift,1,6,ink);box(left+8,109-lift,2,1,ink)}}
  }
}
