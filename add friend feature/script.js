let btn = document.querySelector("button");
let friendstat = document.querySelector(".status");
let check = 0;

btn.addEventListener("click", function(){
    if(check == 0){
    friendstat.innerHTML = "Friends";
    friendstat.style.color = "green";
    btn.innerHTML = "Remove Friend"
    check = 1;
}else{
    check = 0;
    friendstat.innerHTML = "Stranger";
    friendstat.style.color = "red";
    btn.innerHTML = "Add Friend"
    }
})