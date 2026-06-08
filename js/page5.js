const envelope =
document.getElementById("envelope");

const letter =
document.getElementById("letter");

const message =
document.getElementById("message");

const text = `

I'M EXTREMELY SORRY  for that day bestie. I had no intention to hurt you, and not at all to manipulate your feelings or anything like that. 

I just wanted to tell you how much I've got attached to our friendship and to youu. My day just won't pass without talking with you, it feels time is slowed down to 0.25x till your message arrives. 

I'm not blaming it on you, I just wanted to convey what I feel. Yes, the method was wrong I totally agree and apologize for that, but my intentions were never wrong and would never be wrong for you. Whatever I told you was from bottom of my heart and not trying to manipulate you.

So please accept your bestiee's apology. PLEASEE

`;

envelope.addEventListener("click",()=>{

    envelope.classList.add("open");

    setTimeout(()=>{

        document
        .getElementById("envelopeContainer")
        .style.display = "none";

        letter.classList.add("show");

        typeWriter();

    },2000);

});

let index = 0;

function typeWriter(){

    if(index < text.length){

        message.innerHTML +=
        text.charAt(index);

        index++;

        setTimeout(typeWriter,25);

    } else {

        document
        .getElementById("endBtn")
        .style.display = "inline-block";

    }
}

const heartContainer =
document.getElementById("hearts-container");

function createHeart(){

    const heart =
    document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💙";

    heart.style.left =
    Math.random()*100 + "vw";

    heart.style.fontSize =
    (12 + Math.random()*18) + "px";

    heart.style.animationDuration =
    (8 + Math.random()*10) + "s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },18000);
}

for(let i=0;i<20;i++){

    createHeart();
}

setInterval(createHeart,700);

document
.getElementById("endBtn")
.addEventListener("click",()=>{

    window.location.href =
    "page6.html";

});