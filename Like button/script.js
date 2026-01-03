let card = document.querySelector(".card");
let like = document.querySelector("i");

card.addEventListener("dblclick", function(){
    like.classList.add("liked");
    setTimeout(() => {
        like.classList.remove("liked");
    }, 1000);
     
})