const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
let snake, direction, food, score, speed, level, game;

function spawnFood() {
  return {
    x: Math.floor(Math.random() * 19) * box,
    y: Math.floor(Math.random() * 19) * box
  };
}

function startGame() {
  document.getElementById("startPanel").classList.add("hidden");
  canvas.classList.remove("hidden");
  document.getElementById("info").classList.remove("hidden");

  snake = [{ x: 9 * box, y: 10 * box }];
  direction = "RIGHT";
  food = spawnFood();
  score = 0;
  speed = 150;
  level = "SLUG";

  document.getElementById("score").textContent = "SCORE: " + score;
  document.getElementById("level").textContent = "LEVEL: " + level;

  clearInterval(game);
  game = setInterval(draw, speed);
}

document.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // comida
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  // cobra
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "black" : "#333";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  // comer comida
  if (snakeX === food.x && snakeY === food.y) {
    score += 10;
    food = spawnFood();

    // aumentar dificuldade
    if (score >= 50 && score < 100) {
      speed = 120;
      level = "SNAIL";
      restartGameLoop();
    } else if (score >= 100 && score < 200) {
      speed = 100;
      level = "RABBIT";
      restartGameLoop();
    } else if (score >= 200) {
      speed = 80;
      level = "CHEETAH";
      restartGameLoop();
    }
  } else {
    snake.pop();
  }

  const newHead = { x: snakeX, y: snakeY };

  if (
    snakeX < 0 || snakeY < 0 ||
    snakeX >= canvas.width || snakeY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    document.getElementById("finalScore").textContent = "SCORE: " + score;
    document.getElementById("finalLevel").textContent = "LEVEL: " + level;
    document.getElementById("gameOverPanel").classList.remove("hidden");
    return;
  }

  snake.unshift(newHead);

  document.getElementById("score").textContent = "SCORE: " + score;
  document.getElementById("level").textContent = "LEVEL: " + level;
}

function collision(head, array) {
  return array.some(segment => head.x === segment.x && head.y === segment.y);
}

function restartGameLoop() {
  clearInterval(game);
  game = setInterval(draw, speed);
}

function restart() {
  document.getElementById("gameOverPanel").classList.add("hidden");
  startGame();
}

