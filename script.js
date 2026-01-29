let order = [];
let clickedOrder = [];

let score = 0;
let level = 1;
let playerName = "";

// elementos
const green = document.querySelector('.green');
const red = document.querySelector('.red');
const yellow = document.querySelector('.yellow');
const blue = document.querySelector('.blue');

const startScreen = document.getElementById('startScreen');
const startBtn = document.getElementById('startBtn');
const nameInput = document.getElementById('playerName');

const scoreDisplay = document.getElementById('scoreDisplay');
const levelDisplay = document.getElementById('levelDisplay');
const nameDisplay = document.getElementById('nameDisplay');
const message = document.getElementById('message');

// =======================
// INÍCIO
// =======================

startBtn.onclick = () => {
    playerName = nameInput.value || "Jogador";
    nameDisplay.textContent = playerName;

    startScreen.style.display = "none";
    playGame();
};

// =======================
// LÓGICA DO JOGO
// =======================

function playGame() {
    score = 0;
    level = 1;
    order = [];
    message.textContent = "Prepare-se...";
    updateHud();
    nextLevel();
}

function nextLevel() {
    message.textContent = "Memorize a sequência";
    clickedOrder = [];

    score += 10;
    level++;

    updateHud();
    shuffleOrder();
}

function shuffleOrder() {
    const randomColor = Math.floor(Math.random() * 4);
    order.push(randomColor);

    order.forEach((color, i) => {
        const element = createColorElement(color);
        lightColor(element, i * 600);
    });
}

function lightColor(element, delay) {
    setTimeout(() => element.classList.add('selected'), delay);
    setTimeout(() => element.classList.remove('selected'), delay + 300);
}

function click(color) {
    clickedOrder.push(color);

    const element = createColorElement(color);
    element.classList.add('selected');

    setTimeout(() => element.classList.remove('selected'), 200);

    checkOrder();
}

function checkOrder() {
    for (let i in clickedOrder) {
        if (clickedOrder[i] !== order[i]) {
            gameOver();
            return;
        }
    }

    if (clickedOrder.length === order.length) {
        message.textContent = "Boa! Próximo nível 🚀";
        setTimeout(nextLevel, 800);
    }
}

function gameOver() {
    message.textContent = `Game Over 😢 Pontos: ${score}`;

    const record = localStorage.getItem("record") || 0;
    if (score > record) {
        localStorage.setItem("record", score);
        message.textContent += " | 🏆 Novo recorde!";
    }

    setTimeout(() => startScreen.style.display = "flex", 1500);
}

function updateHud() {
    scoreDisplay.textContent = score;
    levelDisplay.textContent = level;
}

function createColorElement(color) {
    return [green, red, yellow, blue][color];
}

// cliques
green.onclick = () => click(0);
red.onclick = () => click(1);
yellow.onclick = () => click(2);
blue.onclick = () => click(3);
