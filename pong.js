const canvas = document.getElementById("pong");
const ctx = canvas.getContext("2d");

const paddleHeight = 80;
const paddleWidth = 10;
let ballRadius = 8;

let player1 = { x: 20, y: canvas.height / 2 - paddleHeight / 2, score: 0, wins: 0 };
let player2 = { x: canvas.width - 30, y: canvas.height / 2 - paddleHeight / 2, score: 0, wins: 0 };

let ball = { x: canvas.width / 2, y: canvas.height / 2, dx: 4, dy: 2, speed: 4 };
let gameOver = false;
let message = "";

// --- Nouvelle gestion des touches ---
let keysPressed = {};

document.addEventListener("keydown", e => {
  keysPressed[e.key] = true;
});
document.addEventListener("keyup", e => {
  keysPressed[e.key] = false;
});

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
}

function drawText(text, x, y, color) {
  ctx.fillStyle = color;
  ctx.font = "20px Arial";
  ctx.fillText(text, x, y);
}

function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.speed = 4;
  ball.dx = -ball.dx;
  ball.dy = Math.random() > 0.5 ? 2 : -2;
}

function movePaddles() {
  const speed = 6;
  if (keysPressed["z"] && player1.y > 0) player1.y -= speed;
  if (keysPressed["s"] && player1.y < canvas.height - paddleHeight) player1.y += speed;
  if (keysPressed["ArrowUp"] && player2.y > 0) player2.y -= speed;
  if (keysPressed["ArrowDown"] && player2.y < canvas.height - paddleHeight) player2.y += speed;
}

function update() {
  if (gameOver) return;

  movePaddles();

  ball.x += ball.dx;
  ball.y += ball.dy;

  // rebond haut/bas
  if (ball.y - ballRadius < 0 || ball.y + ballRadius > canvas.height) {
    ball.dy = -ball.dy;
  }

  // collision raquette 1
  if (
    ball.x - ballRadius < player1.x + paddleWidth &&
    ball.y > player1.y &&
    ball.y < player1.y + paddleHeight
  ) {
    ball.dx = -ball.dx;
    ball.speed += 0.5;
    ball.dx = (ball.dx / Math.abs(ball.dx)) * ball.speed;
  }

  // collision raquette 2
  if (
    ball.x + ballRadius > player2.x &&
    ball.y > player2.y &&
    ball.y < player2.y + paddleHeight
  ) {
    ball.dx = -ball.dx;
    ball.speed += 0.5;
    ball.dx = (ball.dx / Math.abs(ball.dx)) * ball.speed;
  }

  // point marqué
  if (ball.x - ballRadius < 0) {
    player2.score++;
    resetBall();
  } else if (ball.x + ballRadius > canvas.width) {
    player1.score++;
    resetBall();
  }

  // manche gagnée
  if (player1.score >= 5) {
    player1.wins++;
    player1.score = 0;
    player2.score = 0;
  } else if (player2.score >= 5) {
    player2.wins++;
    player1.score = 0;
    player2.score = 0;
  }

  // victoire finale
  if (player1.wins === 3 || player2.wins === 3) {
    gameOver = true;
    message = player1.wins === 3 ? "🏆 Joueur 1 gagne la partie !" : "🏆 Joueur 2 gagne la partie !";
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawRect(0, 0, canvas.width, canvas.height, "#000");

  drawRect(player1.x, player1.y, paddleWidth, paddleHeight, "#4CAF50");
  drawRect(player2.x, player2.y, paddleWidth, paddleHeight, "#f44336");
  drawCircle(ball.x, ball.y, ballRadius, "#fff");

  drawText(`Manches : ${player1.wins} - ${player2.wins}`, canvas.width / 2 - 60, 30, "#00bcd4");
  drawText(player1.score, canvas.width / 2 - 100, 50, "#4CAF50");
  drawText(player2.score, canvas.width / 2 + 80, 50, "#f44336");

  if (gameOver) {
    drawText(message, canvas.width / 2 - 150, canvas.height / 2, "#fff");
  }
}

function game() {
  update();
  draw();
  requestAnimationFrame(game);
}

game();
