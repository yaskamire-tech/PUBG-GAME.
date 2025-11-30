const canvas = document.getElementById("gameCanvas");//waa meesha sawirka ciyaarta lagu sawirayo.
const ctx = canvas.getContext("2d");//waa qalab kuu ogolaanaya inaad wax ku sawirto "2D" gudaha canvas.
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const scoreDisplay = document.getElementById("score");

// Game settings
const boxSize = 20;
const canvasSize = 400;
let snake, direction, food, score, gameInterval;

// Start the game
startBtn.addEventListener("click", () => {
  initializeGame();
  startGame();
  startBtn.disabled = true;
  restartBtn.disabled = false;
});

// Restart the game
restartBtn.addEventListener("click", () => {
  initializeGame();
  startGame();
});

// WAA QAYBTA GAME KA SHAQAYNAYO WA QAYBTA MUHIIM KA AH

function initializeGame() {
  snake = [{ x: boxSize * 5, y: boxSize * 5 }];
  direction = "RIGHT";
  food = generateFood();
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
}

function startGame() {
  if (gameInterval) clearInterval(gameInterval);
  gameInterval = setInterval(gameLoop, 100);
}

// HALKAN WAA FUCNTIONKA GAME KA LAGA MAAMULAYO OO AAD U JEED JEEDINAYSO DHINACYADA
function changeDirection(event) {
  if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}
function startGame() {
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, 150); // Yaree xawaaraha
  }
  // WUXUU KAASACIDAYAA IN 
  
function gameLoop() {
  if (isGameOver()) {
    clearInterval(gameInterval);
    alert(`Game Over! Your score: ${score}`);
    startBtn.disabled = false;
    restartBtn.disabled = true;
    return;
  }

  updateSnake();
  drawGame();
}

function updateSnake() {
  const head = { ...snake[0] };

  if (direction === "UP") head.y -= boxSize;
  else if (direction === "DOWN") head.y += boxSize;
  else if (direction === "LEFT") head.x -= boxSize;
  else if (direction === "RIGHT") head.x += boxSize;

  // Add new head
  snake.unshift(head);

  // Check if the snake eats food
  if (head.x === food.x && head.y === food.y) {
    score++;
    food = generateFood();
    scoreDisplay.textContent = `Score: ${score}`;
  } else {
    // Remove the tail
    snake.pop();
  }
}

function drawGame() {
  ctx.clearRect(0, 0, canvasSize, canvasSize);

  // Draw food
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, boxSize, boxSize);

  // Draw snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, boxSize, boxSize);
    ctx.strokeStyle = "#000";
    ctx.strokeRect(snake[i].x, snake[i].y, boxSize, boxSize);
  }
}

function isGameOver() {
  const head = snake[0];

  // Check wall collision
  if (head.x < 0 || head.y < 0 || head.x >= canvasSize || head.y >= canvasSize) {
    return true;
  }

  // Check self-collision
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      return true;
    }
  }

  return false;
}

function generateFood() {
  const x = Math.floor(Math.random() * (canvasSize / boxSize)) * boxSize;
  const y = Math.floor(Math.random() * (canvasSize / boxSize)) * boxSize;
  return { x, y };
}

// Handle keyboard input
document.addEventListener("keydown", changeDirection);
