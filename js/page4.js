const emojis = [

"❄️",
"☃️",
"🐰",
"🐻",
"🐼",
"🐱",
"🦊",
"🐧",
"🩵",
"✨"

];

const container =
document.querySelector(".emoji-container");

function createEmoji(){

    const emoji =
    document.createElement("div");

    emoji.classList.add("floating");

    emoji.innerText =
    emojis[Math.floor(
        Math.random()*emojis.length
    )];

    emoji.style.left =
    Math.random()*100 + "vw";

    emoji.style.top =
    Math.random()*100 + "vh";

    emoji.style.bottom =
    (-100 + Math.random() * window.innerHeight) + "px";

    emoji.style.fontSize =
    (20 + Math.random()*25) + "px";

    emoji.style.animationDuration =
    (10 + Math.random()*10) + "s";

    container.appendChild(emoji);

    setTimeout(()=>{
        emoji.remove();
    },20000);
}

/* Create lots of emojis instantly */
for(let i=0; i<25; i++){

    createEmoji();

}

/* Keep generating new ones */
setInterval(createEmoji,500);

document
.getElementById("messageBtn")
.addEventListener("click",()=>{

    window.location.href =
    "page5.html";

});

for(let i = 0; i < 50; i++){

    const emoji =
    document.createElement("div");

    emoji.classList.add("floating");

    emoji.innerText =
    emojis[Math.floor(Math.random()*emojis.length)];

    emoji.style.left =
    Math.random()*100 + "vw";

    emoji.style.top =
    Math.random()*100 + "vh";

    emoji.style.fontSize =
    (20 + Math.random()*25) + "px";

    emoji.style.animationDuration =
    (5 + Math.random()*8) + "s";

    container.appendChild(emoji);
}