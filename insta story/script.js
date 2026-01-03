
let arr = [
    {dp:"https://images.unsplash.com/photo-1767199289290-010e7caf8240?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story:"https://images.unsplash.com/photo-1766682117531-17a55cde82c3?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    {dp:"https://plus.unsplash.com/premium_photo-1766341850770-9c7bd261ccb5?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story:"https://plus.unsplash.com/premium_photo-1703631159805-31dd3aba4d93?q=80&w=689&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    {dp:"https://images.unsplash.com/photo-1531891570158-e71b35a485bc?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story:"https://images.unsplash.com/photo-1594593407624-8d0808f0effa?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    {dp:"https://images.unsplash.com/photo-1557181146-bf046df0e1bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story:"https://images.unsplash.com/photo-1557181124-2ece2a2ac490?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    {dp:"https://images.unsplash.com/photo-1530432999454-016a47c78af3?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", story:"https://images.unsplash.com/photo-1662916066779-acf931a2d377?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
]

var clutter = ""
arr.forEach(function(elem, i){
    clutter += `<div class="story">
                <img id="${i}" src="${elem.dp}" alt="">
            </div>`
})
document.querySelector(".stories").innerHTML = clutter;
let flag = 0;
document.querySelector(".stories").addEventListener("click", function(dets){
    document.querySelector("#full-screen").style.display = "block";
    document.querySelector("#full-screen").style.backgroundImage = `url(${arr[dets.target.id].story})`;

    // Show and reset progress bar
    let line = document.querySelector(".line");
    let progressBar = document.querySelector(".progress-bar");
    line.style.display = "block";
    progressBar.style.width = "0%";

    // Animate progress bar over 5 seconds
    setTimeout(function(){
        progressBar.style.width = "100%";
    }, 100) // Small delay to allow reset

    setTimeout(function(){
        document.querySelector("#full-screen").style.display = "none";
        line.style.display = "none";
        progressBar.style.width = "0%"; // Reset for next time
    }, 5000)
})

document.querySelector("#full-screen").addEventListener("click", function(){
    document.querySelector("#full-screen").style.display = "none";
    let line = document.querySelector(".line");
    line.style.display = "none";
    let progressBar = document.querySelector(".progress-bar");
    progressBar.style.width = "0%";
})