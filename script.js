document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you for contacting HELP.");
});
document.addEventListener("DOMContentLoaded",function () {
    const links =document.querySelectorAll("a [href ^='#']");
    links.forEach(link => {
        link.addEventListener("click",function (e) {
            e.preventDefault();
            const targetID = this.getAttribute("href");
            const target = document.querySelector(targetID);

            if (target) {
                target.scrollIntoView({
                    behavior:"smooth"
            })
            }
        })
    } )
})

const scrollBtn = Document.createElement("button");
scrollBtn.textContent = "up";
scrollBtn.id = "scrollTopBtn";

document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "30px";
scrollBtn.style.right = "30px";
scrollBtn.style.padding = "12px 16px";
scrollBtn.style.fontSize = "18px";
scrollBtn.style.boader = "none";
scrollBtn.style.boaderRadius = "50%";
scrollBtn.style.background = "#0a7dbd";
scrollBtn.style.color = "#fff";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.boxShadow = "0 4px 8px rgba(0,0,0,0.02)";

window.addEventListener("scroll",() =>{
    if (window.scrollY > 300){
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    let start = 0;
    const end = parseInt(counter.dataset.target);
    const duration = 2000;
    const stepTime = Math.max(Math.floor(duration / end), 1);

    const timer = setInterval(() => {
        start++;
        counter.textContent = start.toLocaleString();

        if (start >= end) {
            clearInterval(timer);
           }
    }, stepTime);
});
