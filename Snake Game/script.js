const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start')
const blockHeight = 35;
const blockWidth = 35;
const modal = document.querySelector('.modal')
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervalId = null;
let timeIntervalId = null;
const startGameModal = document.querySelector('.start-game')
const gameOverModal = document.querySelector('.game-over')
const restartButton = document.querySelector('.btn-restart')
let highScoreElement = document.querySelector('#High-Score')
let scoreElement = document.querySelector('#Score')
let timeElement = document.querySelector('#Time')

const blocks = [];
let snake = [{
    x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols
)}]

let food = {
    x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)
} 

let highScore = localStorage.getItem('highScore') || 0;
let score = 0;
let time = '00-00';
highScoreElement.innerText = highScore;

let direction = 'up';
/* 
for(i = 0; i < rows * cols; i++){
    const block = document.createElement('div');
    block.classList.add('block');
    board.appendChild(block);
} */

/* Frame Per Second (FPS) */

for(let row = 0; row < rows; row++){
    for(let col = 0; col < cols; col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render(){
    
    let head = null;
    blocks[`${food.x}-${food.y}`].classList.add('food')
    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    }
    else if(direction === 'right'){
        head = { x: snake[0].x, y: snake[0].y + 1}
    }
    else if(direction === 'down'){
        head = { x: snake[0].x + 1, y: snake[0].y}
    }
    else if (direction == 'up'){
        head = { x: snake[0].x - 1, y: snake[0].y}
    }
    if(head.x < 0 || head.x >= rows || head.y >= cols || head.y < 0){
        clearInterval(intervalId);
        modal.style.display = 'flex'
        startGameModal.style.display = 'none';
        gameOverModal.style.display = 'flex'
        return;
    }
    if(head.x == food.x && head.y == food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food')
        food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}
        blocks[`${food.x}-${food.y}`].classList.add('food')
        snake.unshift(head)
        score += 10;
        scoreElement.innerText = score
        if(highScore < score){
            highScore = score;
            localStorage.setItem('highScore', highScore)
        }
    }
    

    snake.forEach((segments) => {
        blocks[`${segments.x}-${segments.y}`].classList.remove('fill')
    })

    snake.unshift(head);
    snake.pop();
    snake.forEach((segments) => {
        blocks[`${segments.x}-${segments.y}`].classList.add('fill')
    })
    /* food.classList.add('food') */
}

/* intervalId = setInterval(() => {
    render(); */
    
/* }, 200); */ 

addEventListener('keydown', (dets) => {
    if(dets.key === 'ArrowUp' || dets.key === 'w'){
        direction = 'up'
    }
    else if(dets.key === 'ArrowDown' || dets.key === 's'){
        direction = 'down'
    }
    else if(dets.key === 'ArrowRight' || dets.key === 'd'){
        direction = 'right'
    }
    else if (dets.key === 'ArrowLeft' || dets.key === 'a'){
        direction = 'left'
    }
})
function restartGame(){
    snake.forEach((segments) => {
        blocks[`${segments.x}-${segments.y}`].classList.remove('fill')
    })
    score = 0;
    time = '00-00';
    highScoreElement.innerText = highScore;
    scoreElement.innerText = score;
    timeElement.innerText = time
    blocks[`${food.x}-${food.y}`].classList.remove('food')
    modal.style.display ='none';
    snake = [{x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}];
    food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};
    intervalId = setInterval(() => {render()}, 100)
}
startButton.addEventListener('click', () => {
    intervalId = setInterval(() => {
        render();
    }, 100);

    modal.style.display = 'none';

    timeIntervalId = setInterval(() => {
        let [min, sec] = time.split('-').map(Number);

        if (sec === 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${String(min).padStart(2, '0')}-${String(sec).padStart(2, '0')}`;
        timeElement.innerText = time;
    }, 1000);
});

restartButton.addEventListener('click', restartGame);
