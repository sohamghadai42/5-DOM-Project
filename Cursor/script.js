let main = document.querySelector("main");
let crsr = document.querySelector(".cursor");

main.addEventListener("mousemove", function(dets){
    crsr.style.top = dets.y+"px";
    crsr.style.left = dets.x+"px";
})