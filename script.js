const playGround = document.querySelector(".playGround");
const button = document.querySelector("button");
const box = document.querySelector("#box");
const gameOver = document.querySelector(".gameOver");

const timer = document.querySelector("#timer");
const score = document.querySelector("#score");

let timerIntervalId = null;
let randomBoxIntervalId = null;

let clicked = false;
let gameRunning = false;
let timerValue = 0;
let scoreValue = 0;

const randomColor = () => {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);

  return `rgb(${r},${g},${b})`;
};

box.addEventListener("click", function () {
  if (!clicked) {
    scoreValue += 1;
    clicked = true;
  }
});

const randomBox = () => {
  randomBoxIntervalId = setInterval(() => {
    clicked = false;

    let boxX = Math.floor(Math.random() * 400);
    let boxY = Math.floor(Math.random() * 500);

    if (boxX > 400 - 50) {
      console.log("going outside X");
      boxX = 350;
    }
    if (boxY > 500 - 50) {
      console.log("going outside Y");
      boxY = 450;
    }

    box.style.display = "inline";

    box.style.top = `${boxY}px`;
    box.style.left = `${boxX}px`;
  }, 1000);
};

button.addEventListener("click", (e) => {
  if ( gameRunning) return ;
  gameRunning = true ;
  randomBox();

  timerIntervalId = setInterval(() => {
    box.style.backgroundColor = `${randomColor()}`;
    timerValue++;
    // console.log(timerValue);
    console.log(scoreValue);

    timer.textContent = `Timer - ${timerValue}`;
    score.textContent = `Score - ${scoreValue}`;

    if (timerValue == 10) {
      clearInterval(timerIntervalId);
      clearInterval(randomBoxIntervalId);
      gameOver.style.display = "flex";

      setTimeout(() => {
        gameOver.style.display = "none";
        box.style.display = "none";
        timerValue = 0;
        scoreValue = 0;
        timer.textContent = `Timer - ${timerValue}`;
        score.textContent = `Score - ${scoreValue}`;
        gameRunning = false ;
      }, 3000);
    }
  }, 1000);
});

gameOver.addEventListener("click", () => {
  // gameOver.style.display = "none";
  // box.style.display = "none";
  // timerValue = 0;
  // scoreValue = 0;
  // timer.textContent = `Timer - ${timerValue}`;
  // score.textContent = `Score - ${scoreValue}`;
});
