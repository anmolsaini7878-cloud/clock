  let clock=document.getElementById("clock")
  
  
  
  function updateclock() {
    
let now= new Date()

let hour = now.getHours().toString().padStart(2,"0")
let minutes= now.getMinutes().toString().padStart(2,"0")
let second = now.getSeconds().toString().padStart(2,"0")


let ampm=hour>=12?"PM":"AM"

hour=hour%12;
hour=hour==0?"12":hour;


clock.textContent=`${hour}:${minutes}:${second}${ampm}`



}


setInterval(() => {
    updateclock()
    
},1000);

updateclock()
