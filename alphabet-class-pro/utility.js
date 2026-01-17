function hideelementbyid(elementid){
   const element=document.getElementById(elementid);
    element.classList.add('hidden');
}
function showelementbyid(elementid){
    const element=document.getElementById(elementid);
    element.classList.remove('hidden');
}
function getArandomAlphabet(){
    const alphabetString = 'abcdefghijklmnopqrstuvwxy';
   const alphabets = alphabetString.split('');
    console.log(alphabets);
    const randomnumber=Math.random()*25;
    const index =Math.round(randomnumber);
    const alphabet=alphabets[index];
    return alphabet;


    
}