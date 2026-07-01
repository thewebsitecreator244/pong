// Допиши код везде, где стоит "..."

const map = document.querySelector(...);
const canvas = map.getContext('2d');
canvas.fillStyle = 'rgb(228, 164, 87)';

const grid = 15;
const paddleHeight = grid * 5;
const maxPaddleY = map.height - grid - paddleHeight;

let ballSpeed = 5;
let paddleSpeed = 5;

const leftPaddle = {
    x: grid * 2,
    y: map.height / 2 - paddleHeight / 2,
    width: 10,
    height: 5,
    dy: 2,
}

const rightPaddle = {
    x: map.width - grid * 3,
    y: map.height / 2 - paddleHeight / 2,
    width: 10,
    height: 5,
    dy: 2,
}

const ball = {
    x: map.width / 2,
    y: map.height / 2,
    width: 3,
    height: 3,
    dx: 3,
    dy: -ballSpeed,
    isResetted: false,
}