 let score1 = 0;
let score2 = 0;

// Distance check function
function areCharactersClose() {
  const rect1 = char1.getBoundingClientRect();
  const rect2 = char2.getBoundingClientRect();

  // Actual screen x-positions for both
  const x1 = rect1.left + rect1.width / 2;
  const x2 = rect2.left + rect2.width / 2;

  const distance = Math.abs(x1 - x2);

  return distance < 150; // close enough to count as hit
}
 var scoreSound = new Audio("./sounds/arcade-ui-6-229503.mp3");
// Update score display
function updateScores() {
  document.getElementById("score1").textContent = score1;
  document.getElementById("score2").textContent = score2;
scoreSound.play()
 if (score1 >= 100) {
    Swal.fire({
        title: "🎉 Character 1 Wins!",
      text: "Congratulations! You defeated your opponent!",
      imageUrl: "./images/winner.gif", // 👈 apni image ka path yahan do
      imageWidth: 120,
      imageHeight: 120,
      background: "#111", // dark background
      color: "#fff",
      confirmButtonText: "Play Again",
      customClass: {
        popup: "custom-popup",
        confirmButton: "custom-btn",
      }
    }).then(() => {
      resetGame();
    });
  }

  if (score2 >= 100) {
    Swal.fire({
      title: "🔥 Character 2 Wins!",
      text: "Amazing! You are the champion!",
      icon: "success",
      confirmButtonText: "Play Again",
      background: "#1e1e1e",
      color: "#fff",
      confirmButtonColor: "#d33",
    }).then(() => {
      resetGame();
    });
  }
}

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
var left1 = 0;  // for char1
var left2 = 0;
function animateCharacter(event) {
  console.log(event.keyCode);
  if(event.keyCode === 68){
    left1 += 10
    char1.style.left = left1 + "px";
    char1.src = "./images/char1-img2.gif"
     char1.style.transform = "scaleX(1)";
     char1.style.height = "200px"
    if(left1 === 1360){
left1 = 10
    }
    // console.log(left);
  }
 if (event.keyCode === 65) {
   if(left1 > 10) {left1 = left1 - 10;
    char1.style.left = left1 + "px";
    // char1.style.left= (char1.offsetLeft+10)+"px"
    char1.src = "./images/char1-img2.gif";
    char1.style.transform = "scaleX(-1)";
      char1.style.height = "200px"}
       else{
left1 = 10
char1.style.transform = "scaleX(1)"
    }
  }
if(event.keyCode === 83){
char1.src = "./images/char1-img3.gif";
 char1.style.height = "200px"
 if (areCharactersClose() && 
     ((char1.style.transform === "scaleX(1)" && char2.style.transform === "scaleX(-1)") ||
      (char1.style.transform === "scaleX(-1)" && char2.style.transform === "scaleX(1)"))) {
    score1 += 10;
    updateScores();
  }
setTimeout(() => {
    char1.src = "./images/char1-img1.gif"
     char1.style.height = "200px"

},3500)
}
if(event.keyCode === 90){
char1.src = "./images/char1-img4.gif";
moveSound1.play();
 char1.style.height = "270px"
//  __________________________ Check if close enough and facing each other
  if (areCharactersClose() && 
     ((char1.style.transform === "scaleX(1)" && char2.style.transform === "scaleX(-1)") ||
      (char1.style.transform === "scaleX(-1)" && char2.style.transform === "scaleX(1)"))) {
    score1 += 10;
    updateScores();
  }
setTimeout(() => {
    char1.src = "./images/char1-img1.gif"
      char1.style.height = "200px"

},3500)
bgMusic.play();
}
if(event.keyCode === 74){
 left2 += 10
 char2.style.right = left2 + "px";
 char2.src = "./images/char2-img2.gif";
  char2.style.transform = "scaleX(-1)";
      char2.style.height = "200px"
      console.log(left2);
       if(left2 === 1340){
left2 = 10
      }
      setTimeout(()=>{
char2.src="./images/char2-img1.gif"
 char2.style.height = "250px"
      },2500)
     
}
if(event.keyCode === 76){
if(left2 > 10) {left2 = left2 - 10;
    char2.style.right = left2 + "px";
    // char1.style.left= (char1.offsetLeft+10)+"px"
    char2.src = "./images/char2-img3.gif";
    char2.style.transform = "scaleX(1)";
      char2.style.height = "200px"}
       else{
left2 = 10
char2.style.transform = "scaleX(-1)"
    }
}
if(event.keyCode === 75){
char2.src = "./images/char2-img4.gif";
moveSound2.play();
 char2.style.height = "200px"
  if (areCharactersClose() && 
     ((char1.style.transform === "scaleX(1)" && char2.style.transform === "scaleX(-1)") ||
      (char1.style.transform === "scaleX(-1)" && char2.style.transform === "scaleX(1)"))) {
    score2 += 10;
    updateScores();
  }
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
  // Check if close enough and facing each other
  if (areCharactersClose() && 
     ((char1.style.transform === "scaleX(1)" && char2.style.transform === "scaleX(-1)") ||
      (char1.style.transform === "scaleX(-1)" && char2.style.transform === "scaleX(1)"))) {
    score2 += 10;
    updateScores();
  }
setTimeout(() => {
    char2.src = "./images/char2-img1.gif"
     char2.style.height = "250px"

},3500)
}
}

document.addEventListener("keydown", animateCharacter);
function resetGame() {
  score1 = 0;
  score2 = 0;
  updateScores();
  char1.style.left = "0px";
  char2.style.right = "0px";
  document.getElementById("startScreen").style.display = "block";
  document.getElementById("container").style.display = "none";
}
