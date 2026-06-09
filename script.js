// Game State
let players = [];
let currentPlayerIndex = 0;
let gameActive = false;
let diceRolling = false;

const BOARD_SIZE = 36;

function showPlayerForm() {
  document
    .getElementById("start-screen")
    .classList.add("hidden");

  document
    .getElementById("home-screen")
    .classList.remove("hidden");

  document
    .getElementById("home-screen")
    .classList.add("flex");
}

function startScreen() {
  const startScreen = document.getElementById("start-screen");
  const homeScreen = document.getElementById("home-screen");

  // sembunyikan start screen
  startScreen.classList.add("hidden");

  // tampilkan home screen
  homeScreen.classList.remove("hidden");
  homeScreen.classList.add("flex");
}

function backToStart() {
  document
    .getElementById("home-screen")
    .classList.add("hidden");

  document
    .getElementById("start-screen")
    .classList.remove("hidden");

  document
    .getElementById("start-screen")
    .classList.add("flex");
}

// Snakes and Ladders
const snakes = { 32: 12, 27: 8, 21: 3, 17: 7, 35: 24 };
const ladders = { 2: 15, 5: 14, 9: 22, 11: 26, 20: 30 };

// Colors
const playerColors = ["#ef4444", "#3b82f6", "#f59e0b"];

// Geometry Questions
const questions = [
  {
    q: "Berapa keliling persegi dengan sisi 5 cm?",
    o: ["15 cm", "20 cm", "25 cm", "10 cm"],
    a: 1,
  },
  {
    q: "Luas persegi panjang dengan p=8 cm dan l=4 cm adalah?",
    o: ["24 cm²", "32 cm²", "16 cm²", "12 cm²"],
    a: 1,
  },
  {
    q: "Keliling lingkaran dengan r=7 cm (π=22/7)?",
    o: ["44 cm", "22 cm", "154 cm", "88 cm"],
    a: 0,
  },
  {
    q: "Luas segitiga dengan alas 10 cm dan tinggi 6 cm?",
    o: ["60 cm²", "30 cm²", "16 cm²", "36 cm²"],
    a: 1,
  },
  {
    q: "Keliling persegi panjang p=12 cm, l=5 cm?",
    o: ["34 cm", "60 cm", "17 cm", "24 cm"],
    a: 0,
  },
  {
    q: "Luas lingkaran r=7 cm (π=22/7)?",
    o: ["44 cm²", "154 cm²", "308 cm²", "22 cm²"],
    a: 1,
  },
  {
    q: "Luas trapesium dengan sisi sejajar 6 cm dan 10 cm, tinggi 5 cm?",
    o: ["40 cm²", "30 cm²", "50 cm²", "80 cm²"],
    a: 0,
  },
  {
    q: "Keliling segitiga sama sisi dengan sisi 9 cm?",
    o: ["18 cm", "27 cm", "36 cm", "81 cm²"],
    a: 1,
  },
  {
    q: "Luas belah ketupat d1=8 cm, d2=6 cm?",
    o: ["48 cm²", "24 cm²", "14 cm²", "28 cm²"],
    a: 1,
  },
  {
    q: "Keliling jajar genjang sisi 7 cm dan 5 cm?",
    o: ["12 cm", "35 cm", "24 cm", "70 cm²"],
    a: 2,
  },
  {
    q: "Luas persegi dengan sisi 11 cm?",
    o: ["44 cm²", "121 cm²", "22 cm²", "111 cm²"],
    a: 1,
  },
  {
    q: "Diameter lingkaran jika kelilingnya 88 cm (π=22/7)?",
    o: ["14 cm", "28 cm", "7 cm", "44 cm"],
    a: 1,
  },
  {
    q: "Keliling layang-layang dengan sisi 5 cm dan 8 cm?",
    o: ["13 cm", "40 cm", "26 cm", "52 cm"],
    a: 2,
  },
  {
    q: "Luas segitiga siku-siku dengan sisi siku 3 cm dan 4 cm?",
    o: ["12 cm²", "6 cm²", "7 cm²", "24 cm²"],
    a: 1,
  },
  {
    q: "Jika luas persegi 64 cm², berapa sisinya?",
    o: ["6 cm", "8 cm", "16 cm", "32 cm"],
    a: 1,
  },
  {
    q: "Keliling setengah lingkaran r=14 cm (π=22/7)?",
    o: ["44 cm", "72 cm", "36 cm", "88 cm"],
    a: 1,
  },
  {
    q: "Luas jajargenjang alas 9 cm, tinggi 4 cm?",
    o: ["36 cm²", "13 cm²", "18 cm²", "72 cm²"],
    a: 0,
  },
  {
    q: "Berapa luas persegi panjang p=15 cm, l=3 cm?",
    o: ["36 cm²", "45 cm²", "18 cm²", "90 cm²"],
    a: 1,
  },
  {
    q: "Keliling persegi jika luasnya 49 cm²?",
    o: ["14 cm", "28 cm", "49 cm", "7 cm"],
    a: 1,
  },
  {
    q: "Luas layang-layang d1=10 cm, d2=12 cm?",
    o: ["60 cm²", "120 cm²", "22 cm²", "44 cm²"],
    a: 0,
  },
  {
    q: "Keliling segitiga sisi 5, 7, dan 10 cm?",
    o: ["22 cm", "35 cm", "12 cm", "50 cm"],
    a: 0,
  },
  {
    q: "Luas trapesium sisi sejajar 8 cm, 12 cm, tinggi 7 cm?",
    o: ["70 cm²", "56 cm²", "84 cm²", "140 cm²"],
    a: 0,
  },
  {
    q: "Jika keliling persegi panjang 30 cm dan p=10 cm, berapa l?",
    o: ["5 cm", "10 cm", "20 cm", "15 cm"],
    a: 0,
  },
  {
    q: "Luas segitiga sama sisi sisi 6 cm? (gunakan t≈5.2 cm)",
    o: ["15.6 cm²", "36 cm²", "18 cm²", "31.2 cm²"],
    a: 0,
  },
  {
    q: "Berapakah π (pi) yang umum digunakan?",
    o: ["3.14", "3.41", "2.14", "4.13"],
    a: 0,
  },
  { q: "Rumus luas lingkaran adalah?", o: ["πr²", "2πr", "πd", "2πr²"], a: 0 },
  {
    q: "Rumus keliling persegi adalah?",
    o: ["s×s", "4×s", "2×s", "s+s"],
    a: 1,
  },
  { q: "Satuan luas yang benar adalah?", o: ["cm", "cm²", "cm³", "m"], a: 1 },
  {
    q: "Luas segitiga = ½ × alas × ?",
    o: ["sisi", "tinggi", "keliling", "diagonal"],
    a: 1,
  },
  {
    q: "Bangun datar yang memiliki 4 sisi sama panjang dan 4 sudut siku-siku?",
    o: ["Persegi panjang", "Persegi", "Belah ketupat", "Trapesium"],
    a: 1,
  },
  {
    q: "Keliling segitiga dengan sisi 6 cm, 8 cm, 10 cm?",
    o: ["24 cm", "48 cm", "80 cm", "14 cm"],
    a: 0,
  },
  {
    q: "Jika jari-jari lingkaran 21 cm, berapakah kelilingnya? (π=22/7)",
    o: ["66 cm", "132 cm", "44 cm", "154 cm"],
    a: 1,
  },
  {
    q: "Luas persegi panjang p=20 cm, l=7 cm?",
    o: ["54 cm²", "27 cm²", "140 cm²", "270 cm²"],
    a: 2,
  },
  {
    q: "Sebuah taman berbentuk persegi sisi 25 m. Berapa keliling pagarnya?",
    o: ["50 m", "625 m", "100 m", "75 m"],
    a: 2,
  },
  {
    q: "Luas segitiga alas 14 cm, tinggi 8 cm?",
    o: ["112 cm²", "22 cm²", "56 cm²", "44 cm²"],
    a: 2,
  },
  {
    q: "Keliling belah ketupat sisi 13 cm?",
    o: ["26 cm", "52 cm", "169 cm²", "39 cm"],
    a: 1,
  },
];

function getQuestion(cellNum) {
  return questions[(cellNum - 1) % questions.length];
}

function getCellColor(num) {
  if (snakes[num]) return "snake-cell";
  if (ladders[num]) return "ladder-cell";
  const row = Math.floor((num - 1) / 10);
  const col = (num - 1) % 10;
  return (row + col) % 2 === 0 ? "bg-emerald-50" : "bg-white";
}

function getCellPosition(num) {
  // Board is numbered bottom-left to top-right, zigzag
  const row = Math.floor((num - 1) / 10);
  const col = (num - 1) % 10;
  const displayRow = 9 - Math.floor((num - 1) / 10); // for a 10x10 we use smaller
  // For 6x6 board (36 cells)
  const r = Math.floor((num - 1) / 6);
  const c = r % 2 === 0 ? (num - 1) % 6 : 5 - ((num - 1) % 6);
  return { row: 5 - r, col: c };
}

function buildBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";
  board.style.gridTemplateColumns = "repeat(6, 1fr)";

  const cellPositions = {}; // Store cell center positions for snake/ladder lines

  // Build from top-left, but numbering goes bottom-left zigzag
  for (let displayRow = 0; displayRow < 6; displayRow++) {
    for (let displayCol = 0; displayCol < 6; displayCol++) {
      const actualRow = 5 - displayRow;
      const num =
        actualRow % 2 === 0
          ? actualRow * 6 + displayCol + 1
          : actualRow * 6 + (5 - displayCol) + 1;

      const cell = document.createElement("div");
      cell.className = `board-cell ${getCellColor(num)}`;
      cell.id = `cell-${num}`;
      cell.style.position = "relative";
      cell.innerHTML = `<span class="relative z-[5]">${num}</span>`;

      board.appendChild(cell);
    }
  }

  // Draw snakes and ladders on SVG
  drawSnakesAndLadders();

  // Add player tokens
  players.forEach((p, i) => {
    const token = document.createElement("div");
    token.className = "player-token";
    token.id = `token-${i}`;
    token.style.backgroundColor = playerColors[i];
    token.style.left = `${5 + i * 14}px`;
    token.style.bottom = "2px";
    token.style.zIndex = "10";
    document.getElementById(`cell-${p.position}`).appendChild(token);
  });
}

function getCellCenterInSVG() {
  const boardContainer = document.getElementById("board-container");
  const board = document.getElementById("board");
  const boardRect = boardContainer.getBoundingClientRect();
  const cells = board.querySelectorAll(".board-cell");
  const cellPositions = {};

  cells.forEach((cell) => {
    const cellNum = parseInt(cell.id.replace("cell-", ""));
    const rect = cell.getBoundingClientRect();
    const x = rect.left - boardRect.left + rect.width / 2;
    const y = rect.top - boardRect.top + rect.height / 2;
    cellPositions[cellNum] = { x, y };
  });

  return cellPositions;
}

function drawSnakesAndLadders() {
  const svg = document.getElementById("board-svg");
  svg.innerHTML = "";

  // Wait for DOM to render
  setTimeout(() => {
    const cellPositions = getCellCenterInSVG();
    const boardContainer = document.getElementById("board-container");
    const boardRect = boardContainer.getBoundingClientRect();

    svg.setAttribute("viewBox", `0 0 ${boardRect.width} ${boardRect.height}`);
    svg.setAttribute("width", boardRect.width);
    svg.setAttribute("height", boardRect.height);

    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");

    // Snake gradient
    const snakeGrad = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "linearGradient",
    );
    snakeGrad.setAttribute("id", "snake-gradient");
    snakeGrad.setAttribute("x1", "0%");
    snakeGrad.setAttribute("y1", "0%");
    snakeGrad.setAttribute("x2", "100%");
    snakeGrad.setAttribute("y2", "100%");
    snakeGrad.innerHTML = `
      <stop offset="0%" style="stop-color:#ef4444;stop-opacity:0.9" />
      <stop offset="100%" style="stop-color:#dc2626;stop-opacity:1" />
    `;

    // Ladder gradient
    const ladderGrad = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "linearGradient",
    );
    ladderGrad.setAttribute("id", "ladder-gradient");
    ladderGrad.setAttribute("x1", "0%");
    ladderGrad.setAttribute("y1", "0%");
    ladderGrad.setAttribute("x2", "100%");
    ladderGrad.setAttribute("y2", "100%");
    ladderGrad.innerHTML = `
      <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:0.85" />
      <stop offset="100%" style="stop-color:#6d28d9;stop-opacity:1" />
    `;

    defs.appendChild(snakeGrad);
    defs.appendChild(ladderGrad);
    svg.appendChild(defs);

    // Draw snakes
    Object.entries(snakes).forEach(([from, to]) => {
      const startPos = cellPositions[from];
      const endPos = cellPositions[to];

      if (startPos && endPos) {
        const snakePath = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "path",
        );
        const dx = endPos.x - startPos.x;
        const dy = endPos.y - startPos.y;
        const cx = startPos.x + dx * 0.5 + (Math.random() - 0.5) * 60;
        const cy = startPos.y + dy * 0.5 - 40;

        snakePath.setAttribute(
          "d",
          `M ${startPos.x} ${startPos.y} Q ${cx} ${cy} ${endPos.x} ${endPos.y}`,
        );
        snakePath.setAttribute("fill", "none");
        snakePath.setAttribute("stroke", "url(#snake-gradient)");
        snakePath.setAttribute("stroke-width", "8");
        snakePath.setAttribute("stroke-linecap", "round");
        snakePath.setAttribute("stroke-linejoin", "round");
        snakePath.setAttribute(
          "filter",
          "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
        );

        svg.appendChild(snakePath);

        // Snake head (circle at the start)
        const head = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "circle",
        );
        head.setAttribute("cx", startPos.x);
        head.setAttribute("cy", startPos.y);
        head.setAttribute("r", "6");
        head.setAttribute("fill", "#dc2626");
        head.setAttribute("stroke", "#991b1b");
        head.setAttribute("stroke-width", "1");
        svg.appendChild(head);

        // Snake eyes
        const eyeOffset = 4;
        const eye1 = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "circle",
        );
        eye1.setAttribute("cx", startPos.x - eyeOffset);
        eye1.setAttribute("cy", startPos.y - eyeOffset);
        eye1.setAttribute("r", "1.5");
        eye1.setAttribute("fill", "#fca5a5");
        svg.appendChild(eye1);

        const eye2 = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "circle",
        );
        eye2.setAttribute("cx", startPos.x + eyeOffset);
        eye2.setAttribute("cy", startPos.y - eyeOffset);
        eye2.setAttribute("r", "1.5");
        eye2.setAttribute("fill", "#fca5a5");
        svg.appendChild(eye2);
      }
    });

    // Draw ladders
    Object.entries(ladders).forEach(([from, to]) => {
      const startPos = cellPositions[from];
      const endPos = cellPositions[to];

      if (startPos && endPos) {
        const dx = endPos.x - startPos.x;
        const dy = endPos.y - startPos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const rungs = Math.ceil(Math.abs(parseInt(to) - parseInt(from)) / 2);

        // Left rail
        const leftRail = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "line",
        );
        leftRail.setAttribute("x1", startPos.x - 8);
        leftRail.setAttribute("y1", startPos.y);
        leftRail.setAttribute("x2", endPos.x - 8);
        leftRail.setAttribute("y2", endPos.y);
        leftRail.setAttribute("stroke", "url(#ladder-gradient)");
        leftRail.setAttribute("stroke-width", "6");
        leftRail.setAttribute("stroke-linecap", "round");
        leftRail.setAttribute(
          "filter",
          "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
        );
        svg.appendChild(leftRail);

        // Right rail
        const rightRail = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "line",
        );
        rightRail.setAttribute("x1", startPos.x + 8);
        rightRail.setAttribute("y1", startPos.y);
        rightRail.setAttribute("x2", endPos.x + 8);
        rightRail.setAttribute("y2", endPos.y);
        rightRail.setAttribute("stroke", "url(#ladder-gradient)");
        rightRail.setAttribute("stroke-width", "6");
        rightRail.setAttribute("stroke-linecap", "round");
        rightRail.setAttribute(
          "filter",
          "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
        );
        svg.appendChild(rightRail);

        // Rungs (horizontal steps)
        for (let i = 0; i <= rungs; i++) {
          const t = rungs > 0 ? i / rungs : 0;
          const rungX1 = startPos.x - 8 + dx * t;
          const rungY = startPos.y + dy * t;
          const rungX2 = startPos.x + 8 + dx * t;

          const rung = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          rung.setAttribute("x1", rungX1);
          rung.setAttribute("y1", rungY);
          rung.setAttribute("x2", rungX2);
          rung.setAttribute("y2", rungY);
          rung.setAttribute("stroke", "#d4af37");
          rung.setAttribute("stroke-width", "4");
          rung.setAttribute("stroke-linecap", "round");
          rung.setAttribute("opacity", "0.9");
          svg.appendChild(rung);
        }

        // Decorative circle at bottom of ladder
        const base = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "circle",
        );
        base.setAttribute("cx", startPos.x);
        base.setAttribute("cy", startPos.y);
        base.setAttribute("r", "5");
        base.setAttribute("fill", "#d4af37");
        base.setAttribute("opacity", "0.7");
        svg.appendChild(base);
      }
    });
  }, 100);
}

function moveToken(playerIdx, newPos) {
  const token = document.getElementById(`token-${playerIdx}`);
  if (token) token.remove();

  const newToken = document.createElement("div");
  newToken.className = "player-token";
  newToken.id = `token-${playerIdx}`;
  newToken.style.backgroundColor = playerColors[playerIdx];
  newToken.style.left = `${5 + playerIdx * 14}px`;
  newToken.style.bottom = "2px";

  const targetCell = document.getElementById(`cell-${newPos}`);
  if (targetCell) targetCell.appendChild(newToken);
}

function updateScoreboard() {
  const sb = document.getElementById("scoreboard");
  sb.innerHTML = players
    .map(
      (p, i) => `
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 rounded-full" style="background:${playerColors[i]}"></div>
        <span class="font-semibold text-sm">${p.name}</span>
      </div>
      <div class="text-right">
        <span class="text-xs text-gray-500">Kotak ${p.position}</span>
        <span class="ml-2 font-bold text-emerald-600">${p.score} ⭐</span>
      </div>
    </div>
  `,
    )
    .join("");

  // Ranking
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const rk = document.getElementById("ranking");
  rk.innerHTML = sorted
    .map((p, i) => {
      const medals = ["🥇", "🥈", "🥉"];
      return `<div class="flex items-center justify-between text-sm">
      <span>${medals[i]} ${p.name}</span>
      <span class="font-bold">${p.score} poin</span>
    </div>`;
    })
    .join("");
}

function updateCurrentPlayer() {
  const p = players[currentPlayerIndex];
  document.getElementById("current-player-name").textContent = p.name;
  document.getElementById("current-player-card").style.borderLeft =
    `4px solid ${playerColors[currentPlayerIndex]}`;
}

function rollDice() {
  if (!gameActive || diceRolling) return;
  diceRolling = true;

  const dice = document.getElementById("dice");
  dice.classList.add("rolling");

  let rolls = 0;
  const interval = setInterval(() => {
    dice.textContent = Math.floor(Math.random() * 6) + 1;
    rolls++;
    if (rolls > 8) {
      clearInterval(interval);
      const result = Math.floor(Math.random() * 6) + 1;
      dice.textContent = result;
      dice.classList.remove("rolling");
      document.getElementById("dice-result").textContent =
        `${players[currentPlayerIndex].name} mendapat ${result}`;

      setTimeout(() => processMove(result), 400);
    }
  }, 80);
}

function processMove(steps) {
  const p = players[currentPlayerIndex];
  let newPos = p.position + steps;

  if (newPos > BOARD_SIZE) {
    newPos = p.position; // stay
    document.getElementById("dice-result").textContent += " (terlalu jauh!)";
    diceRolling = false;
    setTimeout(nextTurn, 1000);
    return;
  }

  if (newPos === BOARD_SIZE) {
    p.position = newPos;
    moveToken(currentPlayerIndex, newPos);
    updateScoreboard();
    gameActive = false;
    document.getElementById("winner-name").textContent = p.name;
    document.getElementById("winner-modal").classList.remove("hidden");
    diceRolling = false;
    return;
  }

  p.position = newPos;
  moveToken(currentPlayerIndex, newPos);

  // Show question
  setTimeout(() => showQuestion(newPos), 500);
}

function showQuestion(cellNum) {
  const qData = getQuestion(cellNum);
  document.getElementById("question-text").textContent = qData.q;
  const optDiv = document.getElementById("question-options");
  optDiv.innerHTML = "";
  document.getElementById("question-feedback").classList.add("hidden");

  qData.o.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className =
      "w-full text-left px-4 py-3 rounded-lg border-2 border-gray-200 hover:border-emerald-400 hover:bg-emerald-50 transition font-semibold text-sm";
    btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
    btn.onclick = () => answerQuestion(i, qData.a, cellNum);
    optDiv.appendChild(btn);
  });

  document.getElementById("question-modal").classList.remove("hidden");
}

function answerQuestion(selected, correct, cellNum) {
  const fb = document.getElementById("question-feedback");
  fb.classList.remove("hidden");
  const p = players[currentPlayerIndex];

  // Disable buttons
  document
    .querySelectorAll("#question-options button")
    .forEach((b) => (b.disabled = true));

  if (selected === correct) {
    fb.className =
      "rounded-lg p-3 text-sm font-semibold bg-green-100 text-green-700";
    fb.textContent = "✅ Benar! +10 poin";
    p.score += 10;
  } else {
    fb.className =
      "rounded-lg p-3 text-sm font-semibold bg-red-100 text-red-700";
    fb.textContent = `❌ Salah! Mundur 3 langkah. Jawaban: ${String.fromCharCode(65 + correct)}`;
    p.position = Math.max(1, p.position - 3);
  }

  updateScoreboard();

  setTimeout(() => {
    document.getElementById("question-modal").classList.add("hidden");

    // Check snake or ladder only if answer is correct
    if (selected === correct) {
      if (snakes[cellNum]) {
        p.position = snakes[cellNum];
        moveToken(currentPlayerIndex, p.position);
        document.getElementById("dice-result").textContent =
          `🐍 Ular! Turun ke kotak ${p.position}`;
      } else if (ladders[cellNum]) {
        p.position = ladders[cellNum];
        moveToken(currentPlayerIndex, p.position);
        document.getElementById("dice-result").textContent =
          `🪜 Tangga! Naik ke kotak ${p.position}`;
      }
    } else {
      // Update position after wrong answer
      moveToken(currentPlayerIndex, p.position);
      document.getElementById("dice-result").textContent +=
        ` (sekarang di kotak ${p.position})`;
    }

    updateScoreboard();
    diceRolling = false;
    setTimeout(nextTurn, 800);
  }, 1500);
}

function nextTurn() {
  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
  updateCurrentPlayer();
}

function startGame() {
  const names = [
    document.getElementById("p1-name").value || "Pemain 1",
    document.getElementById("p2-name").value || "Pemain 2",
    document.getElementById("p3-name").value || "Pemain 3",
  ];

  players = names.map((name) => ({ name, position: 1, score: 0 }));
  currentPlayerIndex = 0;
  gameActive = true;

  document.getElementById("home-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");

  buildBoard();
  updateScoreboard();
  updateCurrentPlayer();
  lucide.createIcons();
}

function goHome() {
  document.getElementById("game-screen").classList.add("hidden");
  document.getElementById("winner-modal").classList.add("hidden");
  document.getElementById("home-screen").classList.remove("hidden");
  gameActive = false;
}

// Element SDK
const defaultConfig = {
  game_title: "Ular Tangga Geometri",
  background_color: "#1a1a2e",
  surface_color: "#ffffff",
  text_color: "#1f2937",
  primary_action: "#10b981",
  secondary_action: "#6b7280",
};

window.elementSdk.init({
  defaultConfig,
  onConfigChange: async (config) => {
    const title = config.game_title || defaultConfig.game_title;
    const el = document.getElementById("main-title");
    if (el) el.textContent = title;

    const bg = config.background_color || defaultConfig.background_color;
    const home = document.getElementById("home-screen");
    if (home) home.style.background = bg;

    const primary = config.primary_action || defaultConfig.primary_action;
    document.querySelectorAll(".btn-primary").forEach((btn) => {
      btn.style.background = primary;
    });
  },
  mapToCapabilities: (config) => ({
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (v) => {
          config.background_color = v;
          window.elementSdk.setConfig({ background_color: v });
        },
      },
      {
        get: () => config.surface_color || defaultConfig.surface_color,
        set: (v) => {
          config.surface_color = v;
          window.elementSdk.setConfig({ surface_color: v });
        },
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (v) => {
          config.text_color = v;
          window.elementSdk.setConfig({ text_color: v });
        },
      },
      {
        get: () => config.primary_action || defaultConfig.primary_action,
        set: (v) => {
          config.primary_action = v;
          window.elementSdk.setConfig({ primary_action: v });
        },
      },
      {
        get: () => config.secondary_action || defaultConfig.secondary_action,
        set: (v) => {
          config.secondary_action = v;
          window.elementSdk.setConfig({ secondary_action: v });
        },
      },
    ],
    borderables: [],
    fontEditable: undefined,
    fontSizeable: undefined,
  }),
  mapToEditPanelValues: (config) =>
    new Map([["game_title", config.game_title || defaultConfig.game_title]]),
});

lucide.createIcons();
(function () {
  function c() {
    var b = a.contentDocument || a.contentWindow.document;
    if (b) {
      var d = b.createElement("script");
      d.innerHTML =
        "window.__CF$cv$params={r:'9fe4ac18e0edd515',t:'MTc3OTIxMDE3Ny4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";
      b.getElementsByTagName("head")[0].appendChild(d);
    }
  }
  if (document.body) {
    var a = document.createElement("iframe");
    a.height = 1;
    a.width = 1;
    a.style.position = "absolute";
    a.style.top = 0;
    a.style.left = 0;
    a.style.border = "none";
    a.style.visibility = "hidden";
    document.body.appendChild(a);
    if ("loading" !== document.readyState) c();
    else if (window.addEventListener)
      document.addEventListener("DOMContentLoaded", c);
    else {
      var e = document.onreadystatechange || function () {};
      document.onreadystatechange = function (b) {
        e(b);
        "loading" !== document.readyState &&
          ((document.onreadystatechange = e), c());
      };
    }
  }
})();
