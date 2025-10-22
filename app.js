 let selectedChar = 1; // default selected character

// Character selection
document.getElementById("selectChar1").addEventListener("click", () => {
  selectedChar = 1;
  alert("You chose Character 1!");
});

document.getElementById("selectChar2").addEventListener("click", () => {
  selectedChar = 2;
  alert("You chose Character 2!");
});

// Start button
document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("startScreen").style.display = "none";
  document.getElementById("container").style.display = "block";
  document.getElementById("container").style.backgroundImage = "url('./images/background2.gif')";

})
 var moveSound1 = new Audio("./sounds/fight-95164.mp3");
 var moveSound2 = new Audio("./sounds/fight-deep-voice-172194.mp3");
 var joysound = new Audio("./sounds/yeah-boy-02-244326.mp3")
var bgMusic = document.getElementById("bgMusic");
bgMusic.volume = 0.1; // lower volume
// bgMusic.play();

var char1 = document.getElementById("char1");
var char2 = document.getElementById("char2");
var left = 0;
function animateCharacter(event) {
  console.log(event.keyCode);
  if(event.keyCode === 68){
    left += 10
    char1.style.left = left + "px";
    char1.src = "./images/char1-img2.gif"
     char1.style.transform = "scaleX(1)";
     char1.style.height = "200px"
    if(left === 1360){
left = 10
    }
    // console.log(left);
  }
 if (event.keyCode === 65) {
   if(left > 10) {left = left - 10;
    char1.style.left = left + "px";
    // char1.style.left= (char1.offsetLeft+10)+"px"
    char1.src = "./images/char1-img2.gif";
    char1.style.transform = "scaleX(-1)";
      char1.style.height = "200px"}
       else{
left = 10
char1.style.transform = "scaleX(1)"
    }
  }
if(event.keyCode === 83){
char1.src = "./images/char1-img3.gif";
 char1.style.height = "200px"
setTimeout(() => {
    char1.src = "./images/char1-img1.gif"
     char1.style.height = "200px"

},3500)
}
if(event.keyCode === 90){
char1.src = "./images/char1-img4.gif";
moveSound1.play();
 char1.style.height = "270px"
setTimeout(() => {
    char1.src = "./images/char1-img1.gif"
      char1.style.height = "200px"

},3500)
bgMusic.play();
}
if(event.keyCode === 74){
 left += 10
 char2.style.right = left + "px";
 char2.src = "./images/char2-img2.gif";
  char2.style.transform = "scaleX(-1)";
      char2.style.height = "200px"
      console.log(left);
       if(left === 1340){
left = 10
      }
      setTimeout(()=>{
char2.src="./images/char2-img1.gif"
 char2.style.height = "250px"
      },2500)
     
}
if(event.keyCode === 76){
if(left > 10) {left = left - 10;
    char2.style.right = left + "px";
    // char1.style.left= (char1.offsetLeft+10)+"px"
    char2.src = "./images/char2-img3.gif";
    char2.style.transform = "scaleX(1)";
      char2.style.height = "200px"}
       else{
left = 10
char2.style.transform = "scaleX(-1)"
    }
}
if(event.keyCode === 75){
char2.src = "./images/char2-img4.gif";
moveSound2.play();
 char2.style.height = "200px"
setTimeout(() => {
    char2.src = "./images/char2-img1.gif"
     char2.style.height = "250px"
joysound.play();
},3500)
bgMusic.play();
}
if(event.keyCode === 77){
  char2.src = "./images/char2-img5.gif";
 char2.style.height = "200px"
setTimeout(() => {
    char2.src = "./images/char2-img1.gif"
     char2.style.height = "250px"

},3500)
}
}

document.addEventListener("keydown", animateCharacter);
