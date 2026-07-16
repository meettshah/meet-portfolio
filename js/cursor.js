// const glow=document.createElement("div");

// glow.className="cursor-glow";

// document.body.appendChild(glow);

// document.addEventListener("mousemove",(e)=>{

// glow.style.left=e.clientX+"px";

// glow.style.top=e.clientY+"px";

// });

if(window.matchMedia("(pointer:fine)").matches){

    const glow=document.createElement("div");

    glow.className="cursor-glow";

    document.body.appendChild(glow);


    let x=0;
    let y=0;


    document.addEventListener("mousemove",(e)=>{

        x=e.clientX;
        y=e.clientY;

    });


    function moveGlow(){

        glow.style.left=x+"px";

        glow.style.top=y+"px";

        requestAnimationFrame(moveGlow);

    }


    moveGlow();

}