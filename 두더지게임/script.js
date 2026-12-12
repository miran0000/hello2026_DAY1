const holes = Array.from(document.querySelectorAll(".hole"));
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");
const bestScoreElement = document.querySelector("#best-score");
const messageElement = document.querySelector("#message");
const startButton = document.querySelector("#start-button");

const GAME_LENGTH = 30;
let score = 0;
let timeLeft = GAME_LENGTH;
let activeHole = -1;
let gameTimer;
let moleTimer;
let gameIsRunning = false;
let bestScore = Number(localStorage.getItem("mole-game-best-score")) || 0;

bestScoreElement.textContent = bestScore;

function showMole() {
    if (!gameIsRunning) return;

    const choices = holes.map((_, index) => index).filter((index) => index !== activeHole);
    activeHole = choices[Math.floor(Math.random() * choices.length)];
    holes[activeHole].classList.add("is-active");

    const visibleTime = Math.max(420, 950 - score * 12);
    moleTimer = window.setTimeout(() => {
        holes[activeHole].classList.remove("is-active");
        activeHole = -1;
        showMole();
    }, visibleTime);
}

function finishGame() {
    gameIsRunning = false;
    window.clearInterval(gameTimer);
    window.clearTimeout(moleTimer);
    holes.forEach((hole) => hole.classList.remove("is-active", "is-hit"));
    activeHole = -1;
    timeElement.textContent = "0";
    startButton.disabled = false;
    startButton.textContent = "다시 하기";
    messageElement.textContent = `게임 끝! ${score}점을 획득했어요.`;
}

function startGame() {
    window.clearInterval(gameTimer);
    window.clearTimeout(moleTimer);
    holes.forEach((hole) => hole.classList.remove("is-active", "is-hit"));
    score = 0;
    timeLeft = GAME_LENGTH;
    activeHole = -1;
    gameIsRunning = true;
    scoreElement.textContent = score;
    timeElement.textContent = timeLeft;
    messageElement.textContent = "두더지를 잡아 보세요!";
    startButton.disabled = true;
    startButton.textContent = "게임 중...";

    showMole();
    gameTimer = window.setInterval(() => {
        timeLeft -= 1;
        timeElement.textContent = timeLeft;
        if (timeLeft <= 0) finishGame();
    }, 1000);
}

holes.forEach((hole, index) => {
    hole.addEventListener("click", () => {
        if (!gameIsRunning || index !== activeHole) return;

        window.clearTimeout(moleTimer);
        hole.classList.remove("is-active");
        hole.classList.add("is-hit");
        score += 1;
        scoreElement.textContent = score;
        messageElement.textContent = "잘했어요! 하나 더 잡아 볼까요?";

        if (score > bestScore) {
            bestScore = score;
            bestScoreElement.textContent = bestScore;
            localStorage.setItem("mole-game-best-score", bestScore);
        }

        activeHole = -1;
        window.setTimeout(() => hole.classList.remove("is-hit"), 160);
        moleTimer = window.setTimeout(showMole, 180);
    });
});

startButton.addEventListener("click", startGame);
