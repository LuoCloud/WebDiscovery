const balloonBOOM = document.querySelector('#balloon');

let size = 200;
let ballooncolour = ["green","blue","red"];
let i=0; 

              
balloonBOOM.addEventListener('click',() => {

    size += 10;
      
    if(size > 420){
        size = 200;
    }
    balloonBOOM.style.width = size + "px";
    balloonBOOM.style.height = size + "px";
    i = (i + 1) % ballooncolour.length;
    balloonBOOM.style.backgroundColor = ballooncolour[i];
})

balloonBOOM.addEventListener('mouseleave',() => {
        if(size > 200){
        size -= 5;
        }
        balloonBOOM.style.width = size +"px";
        balloonBOOM.style.height = size + "px";
         i = (i - 1 + ballooncolour.length) % ballooncolour.length;
        balloonBOOM.style.backgroundColor = ballooncolour[i];



    })

   