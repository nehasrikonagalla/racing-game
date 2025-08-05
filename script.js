const startScreen = document.getElementById("startScreen");
const gameArea = document.getElementById("gameArea");
const endScreen = document.getElementById("endScreen");
const playerNameSpan = document.getElementById("playerName");
const timeTakenSpan = document.getElementById("timeTaken");
const finalScoreSpan = document.getElementById("finalScore");

const player = {
  speed: 5,
  score: 0,
  name: "Player",
  inGame: false
};

function startGame() {
  const nameInput = document.getElementById("playerNameInput");
  if (nameInput && nameInput.value.trim() !== "") {
    player.name = nameInput.value.trim();
  }

  startScreen.classList.add("hide");
  gameArea.innerHTML = "";
  gameArea.classList.remove("hide");
  endScreen.classList.add("hide");
  player.inGame = true;
  player.score = 0;
  player.startTime = new Date().getTime();

  let car = document.createElement("div");
  car.setAttribute("class", "car");
  gameArea.appendChild(car);

  // Place car at bottom center
  player.x = (gameArea.offsetWidth / 2) - (car.offsetWidth / 2);
  player.y = gameArea.offsetHeight - car.offsetHeight - 20;
  car.style.top = player.y + "px";
  car.style.left = player.x + "px";

  for (let x = 0; x < 5; x++) {
    let roadLine = document.createElement("div");
    roadLine.setAttribute("class", "line");
    roadLine.style.top = x * 150 + "px";
    gameArea.appendChild(roadLine);
  }

  for (let x = 0; x < 3; x++) {
    let enemy = document.createElement("div");
    enemy.setAttribute("class", "enemy");
    enemy.style.top = (x + 1) * -300 + "px";
    enemy.style.left = Math.floor(Math.random() * 350) + "px";
    gameArea.appendChild(enemy);
  }

  let finishLine = document.createElement("div");
  finishLine.setAttribute("class", "finish");
  finishLine.style.top = "-5000px"; // ⬅️ Finish far away
  gameArea.appendChild(finishLine);

  window.requestAnimationFrame(playGame);
}

function isCollide(a, b) {
  let aRect = a.getBoundingClientRect();
  let bRect = b.getBoundingClientRect();
  return !(
    aRect.bottom < bRect.top ||
    aRect.top > bRect.bottom ||
    aRect.right < bRect.left ||
    aRect.left > bRect.right
  );
}

function moveLines() {
  let lines = document.querySelectorAll(".line");
  lines.forEach(line => {
    let top = parseInt(line.style.top);
    top += player.speed;
    if (top > 600) {
      top = -50;
    }
    line.style.top = top + "px";
  });
}

function moveEnemies(car) {
  let enemies = document.querySelectorAll(".enemy");
  enemies.forEach(enemy => {
    let top = parseInt(enemy.style.top);
    if (isCollide(car, enemy)) {
      endGame();
    }
    top += player.speed;
    if (top > 600) {
      top = -300;
      enemy.style.left = Math.floor(Math.random() * 350) + "px";
    }
    enemy.style.top = top + "px";
  });
}

function playGame() {
  let car = document.querySelector(".car");
  let road = gameArea.getBoundingClientRect();

  if (player.inGame) {
    moveLines();
    moveEnemies(car);

    // Handle left/right movement
    if (keys.ArrowLeft && player.x > 0) {
      player.x -= player.speed;
    }
    if (keys.ArrowRight && player.x < (road.width - car.offsetWidth)) {
      player.x += player.speed;
    }

    car.style.left = player.x + "px";
    car.style.top = player.y + "px";

    let finish = document.querySelector(".finish");
    let top = parseInt(finish.style.top);
    top += player.speed;
    finish.style.top = top + "px";

    if (isCollide(car, finish)) {
      endGame(true);
    }

    // 💥 Add new enemy periodically
    if (player.score % 150 === 0) {
      let newEnemy = document.createElement("div");
      newEnemy.setAttribute("class", "enemy");
      newEnemy.style.top = "-300px";
      newEnemy.style.left = Math.floor(Math.random() * 350) + "px";
      gameArea.appendChild(newEnemy);
    }

    player.score++;
    window.requestAnimationFrame(playGame);
  }
}

function endGame(success = false) {
  player.inGame = false;
  endScreen.classList.remove("hide");
  gameArea.classList.add("hide");
  playerNameSpan.textContent = player.name;
  finalScoreSpan.textContent = player.score;
  let endTime = new Date().getTime();
  let timeTaken = ((endTime - player.startTime) / 1000).toFixed(2);
  timeTakenSpan.textContent = timeTaken;
}

let keys = {
  ArrowLeft: false,
  ArrowRight: false
};

document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});
