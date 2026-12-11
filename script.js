const game = document.getElementById("game");
const player = document.getElementById("player");

const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const hitSound = document.getElementById("hitSound");
const damageSound = document.getElementById("damageSound");

let firstRoundFinished = false;
let score = 100;
let seconds = 0;

let gameStarted = false;

let playerX = game.offsetWidth / 2;
let spawnInterval;
let timerInterval;

const goodItems = [
    "img/present.png",
    "img/bell.png",
    "img/gingerbreadman.png"
];

const badItems = [
    "img/coal.png",
    "img/krampus.png",
    "img/damagedPresent.png"
];

const highscoreText = document.getElementById("highscoreValue");
let highscore = 0;

highscoreText.textContent = highscore;
scoreText.textContent = score;
updatePlayer();


function updateHighscore() {
    if (score > highscore) {
        highscore = score;
        highscoreText.textContent = highscore;
    }

}

function startGame() {

    if (gameStarted) {
        return;
    }

    document.getElementById("startScreen").style.display = "none";

    if (firstRoundFinished == false) {

        document.getElementById("roundEndText").style.display =
            "none";

    }

    score = 100;
    seconds = 0;
    scoreText.textContent = score;
    timerText.textContent = seconds;
    updatePlayer();

    gameStarted = true;

    clearInterval(spawnInterval);
    clearInterval(timerInterval);

    spawnInterval = setInterval(spawnItem, 1000);

    timerInterval = setInterval(function () {

        seconds++;

        timerText.textContent = seconds;

        if (seconds == 30) {

            clearInterval(spawnInterval);
            spawnInterval = setInterval(spawnItem, 800);

        }

        else if (seconds == 60) {

            clearInterval(spawnInterval);
            spawnInterval = setInterval(spawnItem, 600);

        }

        else if (seconds == 90) {

            clearInterval(spawnInterval);
            spawnInterval = setInterval(spawnItem, 400);

        }

        else if (seconds == 120) {

            clearInterval(spawnInterval);
            spawnInterval = setInterval(spawnItem, 360);

        }

        else if (seconds == 240) {

            clearInterval(spawnInterval);
            spawnInterval = setInterval(spawnItem, 300);

        }

        else if (seconds == 500) {

            clearInterval(spawnInterval);
            spawnInterval = setInterval(spawnItem, 200);

        }

    }, 1000);
}

function endRound() {

    gameStarted = false;
    clearInterval(spawnInterval);
    clearInterval(timerInterval);

    firstRoundFinished = true;

    if (score >= highscore) {

        document.getElementById("roundEndText").textContent =
            "Neuer Highscore!";

    }
    else {

        document.getElementById("roundEndText").textContent =
            "Kein neuer Highscore";

    }

    document.getElementById("roundEndText").style.display = "block";

    while (game.getElementsByClassName("item").length > 0) {
        game.getElementsByClassName("item")[0].remove();
    }

    document.getElementById("roundEndText").textContent = "Runde beendet! Score: ";
    document.getElementById("roundEndText").style.display = "block";
    document.getElementById("startButton").textContent = "NEUE RUNDE";
    document.getElementById("startScreen").style.display = "flex";

}

game.addEventListener("touchmove", function (event) {

    let x = event.touches[0].clientX - game.getBoundingClientRect().left;

    if (x < player.offsetWidth / 2) {
        x = player.offsetWidth / 2;
    }

    if (x > game.offsetWidth - player.offsetWidth / 2) {
        x = game.offsetWidth - player.offsetWidth / 2;
    }

    if (x < playerX) {
        player.style.transform = "translateX(-50%) scaleX(-1)";
    }
    else if (x > playerX) {
        player.style.transform = "translateX(-50%)";
    }

    player.style.left = x + "px";
    playerX = x;

});

function spawnItem() {

    if (!gameStarted) {
        return;
    }

    const item = document.createElement("img");

    item.classList.add("item");

    let badChance = 0.3 + score / 2000;

    if (badChance > 0.75) {
        badChance = 0.75;
    }

    let positive = Math.random() >= badChance;

    if (positive) {

        item.src = goodItems[Math.floor(Math.random() * 3)];

    }
    else {

        item.src = badItems[Math.floor(Math.random() * 3)];

    }

    item.style.left = Math.random() * (game.offsetWidth - 60) + "px";

    item.style.top = "-60px";

    game.appendChild(item);

    moveItem(item);
}

function moveItem(item) {

    let y = -60;

    let speed = 5 + Math.floor(seconds / 20);

    const interval = setInterval(function () {

        if (!gameStarted || !game.contains(item)) {
            clearInterval(interval);
            return;
        }

        y += speed;

        item.style.top = y + "px";

        const itemRect =
            item.getBoundingClientRect();

        const playerRect =
            player.getBoundingClientRect();

        if (
            itemRect.left < playerRect.right &&
            itemRect.right > playerRect.left &&
            itemRect.top < playerRect.bottom &&
            itemRect.bottom > playerRect.top
        ) {

            let damageMultiplier = 1;

            if (seconds >= 240) {
                damageMultiplier = 5;
            }
            else if (seconds >= 120) {
                damageMultiplier = 4;
            }
            else if (seconds >= 60) {
                damageMultiplier = 3;
            }
            else if (seconds >= 30) {
                damageMultiplier = 2;
            }

            let goodItem = false;

            if (item.src.includes("present.png")) {

                hitSound.currentTime = 0;
                hitSound.play();

                score += 10;

                if (!item.src.includes("damagedPresent.png")) {
                    goodItem = true;
                }

            }
            else if (item.src.includes("bell.png")) {

                hitSound.currentTime = 0;
                hitSound.play();

                score += 20;
                goodItem = true;

            }
            else if (item.src.includes("gingerbreadman.png")) {

                hitSound.currentTime = 0;
                hitSound.play();

                score += 30;
                goodItem = true;

            }
            else if (item.src.includes("coal.png")) {

                damageSound.currentTime = 0;
                damageSound.play();

                score -= 10 * damageMultiplier;

            }
            else if (item.src.includes("damagedPresent.png")) {

                damageSound.currentTime = 0;
                damageSound.play();

                score -= 20 * damageMultiplier;

            }
            else if (item.src.includes("krampus.png")) {

                damageSound.currentTime = 0;
                damageSound.play();

                score -= 50 * damageMultiplier;

            }

            if (goodItem) {

                const snowflake = document.createElement("img");
                snowflake.src = "img/snowflake.png";
                snowflake.classList.add("snowflakeEffect");
                snowflake.style.left = item.style.left;
                snowflake.style.top = item.style.top;
                game.appendChild(snowflake);

                setTimeout(function () {
                    snowflake.remove();
                }, 700);

            }

            if (score < 0) {
                score = 0;
            }
            scoreText.textContent = score;
            updatePlayer();
            updateHighscore();

            item.remove();

            clearInterval(interval);

            if (score === 0) {
                endRound();
            }

            return;

        }

        if (y > game.offsetHeight) {

            item.remove();
            clearInterval(interval);

        }

    }, 20);

}

function updatePlayer() {

    if (score < 50) {
        player.src = "img/player/PlayerImg1.png";
    }
    else if (score < 150) {
        player.src = "img/player/PlayerImg2.png";
    }
    else if (score < 300) {
        player.src = "img/player/PlayerImg3.png";
    }
    else if (score < 600) {
        player.src = "img/player/PlayerImg4.png";
    }
    else if (score < 800) {
        player.src = "img/player/PlayerImg5.png";
    }
    else if (score < 1000) {
        player.src = "img/player/PlayerImg6.png";
    }
    else {
        player.src = "img/player/PlayerImg7.png";
    }

}

const music =
    document.getElementById("music");

const musicBtn =
    document.getElementById("musicBtn");

musicBtn.onclick = function () {

    if (music.paused) {

        music.play();

        musicBtn.src =
            "img/MusicOn.png";

    }
    else {

        music.pause();

        musicBtn.src =
            "img/MusicOff.png";

    }

};