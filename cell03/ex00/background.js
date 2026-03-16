 function getrandomcolor(){
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
     
    return `rgb(${r}, ${g}, ${b})`;
 }


function changebg(){
   document.body.style.backgroundColor = getrandomcolor();
} 


