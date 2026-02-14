const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

if(noBtn){
  noBtn.addEventListener("mouseover",()=>{
    noBtn.style.position="absolute";
    noBtn.style.left=Math.random()*80+"%";
    noBtn.style.top=Math.random()*80+"%";
  });
}

if(yesBtn){
  yesBtn.onclick=()=>location.href="gifts.html";
}
