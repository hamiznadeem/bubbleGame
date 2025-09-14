let gameArea = document.getElementById('gameArea');
function createBubble() {
    for (let i = 0; i < 297; i++) {
        let rndm = Math.floor(Math.random() * 10);
        gameArea.innerHTML += ` <div class="bg-emerald-600 flex w-10 h-13 items-center justify-center px-6 py-2.5 rounded-full text-xl font-semibold cursor-pointer ">${rndm}</div>`
    }
}



let hitNum = document.getElementById('hitNum');
function hitNumGen() {
    let numGen = Math.floor(Math.random() * 10);
    hitNum.innerText = numGen;
}



let timer = document.getElementById('timer');
function startTimer() {
    let timeLeft = 60;
    let timeID = setInterval(() =>{
        if(timeLeft <= 0){
            clearInterval(timeID);
            gameArea.innerHTML = "";
            gameArea.innerHTML = `<h1 class="text-2xl font-bold text-emerald-600 m-auto">Game Over Your Score ${scoreCount}</h1>`;
            startBtn.classList.remove('hidden');
            scoreCount = 0;
            score.innerText = scoreCount;
            timer.innerText = 60;
            hitNum.innerText = "";
        }else{
            timer.innerText = timeLeft
            timeLeft--;
        }
    },1000);
    
}


let score = document.getElementById('score');
let scoreCount = 0;
function updateScore() {
    gameArea.addEventListener('click', (det) => {
        if (det.target.innerText == hitNum.innerText) {
            scoreCount += 10;
            score.innerText = scoreCount;
            gameArea.innerHTML = "";
            hitNumGen();
            createBubble();
        }else if( det.target.innerText != hitNum.innerText){
            scoreCount -= 5;
            score.innerText = scoreCount;
            gameArea.innerHTML = "";
            hitNumGen();
            createBubble();
        }
    });
}


let startBtn = document.getElementById('startBtn');
function startGame() {
    startBtn.addEventListener('click', () => {
        gameArea.innerHTML = "";    
        hitNumGen();
        createBubble();
        startTimer();
        updateScore();
        startBtn.classList.add('hidden');
    });
}
startGame();




