const balloons =
document.querySelectorAll(".balloon");

let revealIndex = 0;

const memories = [

{
img:"../assets/images/photo1.jpg",
text:"Like this brownie, you're soft and sweet and always make my day special ❤️"
},

{
img:"../assets/images/photo2.jpg",
text:"Like this ice cream, you give me calm in my chaos 🌻"
},

{
img:"../assets/images/photo3.jpg",
text:"Like this tiramisu, we have layers of our friendship which are all sweet 💙"
},

{
img:"../assets/images/photo4.jpg",
text:"Like this candy, we hold together the best things about us in every situation 🌸"
},

{
img:"../assets/images/photo5.jpg",
text:"Like this cheesecake, you are always best and special to meee ❤️"
}

];

balloons.forEach(balloon=>{

balloon.addEventListener("click",()=>{

if(revealIndex >= memories.length)
return;

const memory = memories[revealIndex];

revealIndex++;

const rect =
balloon.getBoundingClientRect();

balloon.classList.add("pop");

setTimeout(()=>{

balloon.remove();

const card =
document.createElement("div");

card.className =
"polaroid";

card.style.left =
rect.left - 35 + "px";

card.style.top =
rect.top + "px";

card.innerHTML = `
<img src="${memory.img}">
<p>${memory.text}</p>
`;

document.body.appendChild(card);

if(revealIndex === memories.length){

const continueBtn =
document.getElementById("continueBtn");

continueBtn.style.display = "block";

continueBtn.onclick = () => {

    window.location.href =
    "page4.html";

};

}

},350);

});

});