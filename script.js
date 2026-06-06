let username = document.getElementById("username");
let password = document.getElementById("password");

let btn=document.getElementById("btn");
let sound = document.getElementById("escapeSound");


btn.addEventListener("mouseover",()=>{
    if(username.value !== "" && password.value !== ""){
        sound.currentTime = 0;
        sound.play();
        let x=Math.random()*300-150;
        let y=Math.random()*300-150;
        btn.style.transform=
        `translate(${x}px,${y}px)`;
    }
});

