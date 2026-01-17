//**function play(){
  // const homesection=document.getElementById('home');
  // homesection.classList.add('hidden');
   //const playgroundsection=document.getElementById('play-groud');
  // playgroundsection.classList.remove('hidden');
   
// }*/
 

 
function continuegame(){
    const alphabet = getArandomAlphabet();
    console.log('your random alphabet ', alphabet);
    const currentAlphabetElement=document.getElementById('current-alphabet');
    currentAlphabetElement.innerText=alphabet; 
}
function play(){
    hideelementbyid('home');
    showelementbyid('play-groud');
    continuegame()
}