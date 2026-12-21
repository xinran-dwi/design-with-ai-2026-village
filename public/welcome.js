// Welcome card shown on landing; replaces the old bottom guide bar.
(()=>{
  const welcome=document.getElementById('welcome');if(!welcome)return;
  welcome.addEventListener('keydown',e=>e.stopPropagation()); // don't walk Pip behind the card
  document.getElementById('startExploring').onclick=()=>welcome.close();
  document.getElementById('seePlaces').onclick=()=>{welcome.close();show(-1)};
  welcome.showModal();
})();
