// ===== JOGO 1: Adivinha o número =====
let secret = Math.floor(Math.random() * 100);
let attempts = 0;

function checkGuess() {
  const input = document.getElementById("guess-input");
  const msg = document.getElementById("guess-msg");
  const guess = input.value;

  attempts++;
  document.getElementById("attempts").textContent = attempts;

  if (guess == secret) {
    msg.textContent = "Acertaste! 🎉";
  } else if (guess > secret) {
    msg.textContent = "Demasiado baixo!";
  } else {
    msg.textContent = "Demasiado alto!";
  }
}

function resetGame() {
  secret = Math.floor(Math.random() * 100);
  document.getElementById("guess-msg").textContent = "";
  document.getElementById("guess-input").value = "";
}

// ===== JOGO 2: Jogo do Galo =====
const cells = document.querySelectorAll(".cell");
let player = "X";
let board = ["", "", "", "", "", "", "", "", ""];
const wins = [
  [0, 1, 2], [3, 4, 5],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8]
];

function checkWin() {
  for (let i = 0; i < wins.length; i++) {
    const [a, b, c] = wins[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return true;
    }
  }
  return false;
}

cells.forEach((cell, i) => {
  cell.addEventListener("click", () => {
    board[i] = player;
    cell.textContent = player;
    console.log("jogada", i, player);

    if (checkWin()) {
      alert("Ganhou o jogador " + player);
    }
    player = player === "X" ? "O" : "X";
  });
});

function resetBoard() {
  board = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(c => c.textContent = "");
}

// ===== JOGO 3: Clicker =====
let score = 0;
let timeLeft = 10;
let timer;

const clickBtn = document.getElementById("click-btn");
const scoreEl = document.getElementById("score");

function startClicker() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").textContent = timeLeft;
  }, 1000);
}

function saveBest() {
  const best = localStorage.getItem("best");
  if (!best || String(score) > best) {
    localStorage.setItem("best", score);
    document.getElementById("bestScore").textContent = score;
  }
}

clickBtn.addEventListener("click", () => {
  if (!timer) startClicker();
  score++;
  scoreEl.textContent = score;
  saveBest();
});

// ===== FORMULÁRIO DE CONTACTO =====
const form = document.getElementById("contact-form");
const wall = document.getElementById("wall");
const totalMessages = 0;

form.addEventListener("submit", function (e) {
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  if (name = "") {
    alert("Escreve o teu nome!");
  }

  const li = document.createElement("li");
  li.innerHTML = "<b>" + name + "</b>: " + message;
  wall.appendChild(li);

  totalMessages += 1;
  document.getElementById("msg-count").textContent = totalMessages;
});
