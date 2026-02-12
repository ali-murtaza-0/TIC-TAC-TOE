let boxes = document.querySelectorAll('.box');
let reset = document.querySelector('.reset');
let win = document.querySelector('.win');
let newgame = document.querySelector('.newgame');
let overlay = document.querySelector('.overlay');
let turnX= true;

// winning pattrens
let winningpattrens = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

// after win other buttons will disable
const disableboxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

// tiggle between X and O
boxes.forEach ( (box) => {
    box.addEventListener('click', () => {
        if(turnX) {
            box.innerText = "X";
            turnX = false;
        } else {
            box.innerText = "O";
            turnX = true;   
        }
        box.disabled = true;

        checkWinner();
    })
});

// show winner
const showwinner = (winner) => {
    win.innerText = `${winner} win the game`;
    overlay.classList.remove('hidden')
}

// new game button/reset button
const enableboxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

// reset game
const resetgame = () => {
    enableboxes();
    turnX = true;
    overlay.classList.add('hidden');
} 

// check winner
let checkWinner = () => {
    for (let pattren of winningpattrens) {
        let pos1val = boxes[pattren[0]].innerText;
        let pos2val = boxes[pattren[1]].innerText;
        let pos3val = boxes[pattren[2]].innerText;
 
        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
        if (pos1val === pos2val && pos2val === pos3val) {
                disableboxes();
               console.log("Winner " + pos1val);
               showwinner (pos1val);
            }
        }
    }
}
reset.addEventListener ('click', resetgame);
newgame.addEventListener ('click', resetgame);