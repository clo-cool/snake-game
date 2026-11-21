const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d");
const box = 20;

let snake;
let food;
let directions;
let gameOver;
let gameLoop;
let score;

function startGame(){
    snake = [
        {x:200, y:200},
        {x:180, y:200},
        {x:160, y:200}
        {x:140, y:200}
    ]

    food = {x}
}