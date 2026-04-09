const gameBoard = document.querySelector('.game-board'); 
const mario = document.querySelector('.mario');
const enemy = document.querySelector('.enemy');
const cloud = document.querySelector('.cloud');
const coin = document.querySelector('.coin');

const scoreElement = document.getElementById('score');
const coinsElement = document.getElementById('coins');
const gameOverScreen = document.querySelector('.game-over');
const startScreen = document.getElementById('start-screen');
const charScreen = document.getElementById('char-screen'); 
const restartButton = document.querySelector('.restart');
const finalScore = document.getElementById('final-score');
const finalCoins = document.getElementById('final-coins');
const plusOneText = document.getElementById('plus-one');

const coinSound = new Audio('assets/sounds/coin.mp3');
const deathSound = new Audio('assets/sounds/game-over.mp3');
const themeSound = new Audio('assets/sounds/theme.mp3');
themeSound.loop = true; 
themeSound.volume = 0.5; 

let score = 0;
let coinsCount = 0;
let isGameOver = false;
let isGameStarted = false;
let isCharacterSelected = false; 
let currentLevel = 0; 
let loop;
let currentDeathImage = 'assets/imgs/game-over.png'; 

let currentSpeed = 1.0; 
let targetSpeed = 1.0;  

function selectCharacter(name, imgUrl, size, deathImg) {
    mario.src = imgUrl;
    mario.style.width = `${size}px`; 
    currentDeathImage = deathImg;
    isCharacterSelected = true;
    
    charScreen.style.display = 'none';
    startScreen.style.display = 'flex';
}

const startGame = () => {
    if (isGameStarted) return;
    
    isGameStarted = true;
    startScreen.style.display = 'none'; 

    themeSound.play();

    enemy.style.animationPlayState = 'running';
    coin.style.animationPlayState = 'running';
    cloud.style.animationPlayState = 'running';

    loop = setInterval(() => {
        if (isGameOver) return;

        const enemyPosition = enemy.offsetLeft;
        const coinPosition = coin.offsetLeft;
        const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

        if (score > 1000 && currentLevel === 0) {
            currentLevel = 1;
            gameBoard.classList.add('bg-afternoon');
            targetSpeed = 1.3; 
        }
        
        if (score > 2500 && currentLevel === 1) {
            currentLevel = 2;
            gameBoard.classList.remove('bg-afternoon');
            gameBoard.classList.add('bg-night');
            targetSpeed = 1.6; 
        }

        if (score > 4000 && currentLevel === 2) {
            currentLevel = 3;
            targetSpeed = 2.0; 
        }

        if (currentSpeed < targetSpeed) {
            currentSpeed += 0.002; 
            const enemyAnim = enemy.getAnimations();
            if (enemyAnim.length > 0) enemyAnim[0].playbackRate = currentSpeed;
            
            const cloudAnim = cloud.getAnimations();
            if (cloudAnim.length > 0) cloudAnim[0].playbackRate = currentSpeed;
        }

        if (enemyPosition <= 150 && enemyPosition > 50 && marioPosition < 150) {
            
            themeSound.pause();
            deathSound.play();

            enemy.style.animation = 'none';
            enemy.style.left = `${enemyPosition}px`;

            mario.style.animation = 'none';
            mario.style.bottom = `${marioPosition}px`;
            mario.src = currentDeathImage; 
            mario.style.width = '70px';
            mario.style.marginLeft = '50px';

            cloud.style.animationPlayState = 'paused';
            coin.style.animationPlayState = 'paused';

            finalScore.innerText = score;
            finalCoins.innerText = coinsCount;
            gameOverScreen.style.visibility = 'visible';

            isGameOver = true;
            clearInterval(loop);
        }

        if (coinPosition <= 150 && coinPosition > 50 && marioPosition >= 150) {
            if (coin.style.display !== 'none') {
                
                coinSound.currentTime = 0; 
                coinSound.play();

                coinsCount++;
                score += 50; 
                coinsElement.innerText = coinsCount;
                
                coin.style.display = 'none';

                showPlusOne(coinPosition, marioPosition);

                setTimeout(() => {
                    coin.style.display = 'block';
                }, 1000);
            }
        }

        score++;
        scoreElement.innerText = score;

    }, 20);
}

const jump = () => {
    if (isGameOver) return; 

    if (!isCharacterSelected) return;

    if (!isGameStarted) {
        startGame();
    }

    if (!mario.classList.contains('jump')) {
        mario.classList.add('jump');

        setTimeout(() => {
            mario.classList.remove('jump');
        }, 500);
    }
}

function showPlusOne(x, y) {
    plusOneText.style.left = `${x}px`;
    plusOneText.style.bottom = `${y + 80}px`; 
    
    plusOneText.classList.remove('show-plus-one');
    void plusOneText.offsetWidth; 
    plusOneText.classList.add('show-plus-one');
}

const restart = () => {
    location.reload(); 
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        jump();
    }
});

document.addEventListener('touchstart', jump); 
restartButton.addEventListener('click', restart);