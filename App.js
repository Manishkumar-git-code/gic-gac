let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let gameContainer = document.querySelector(".game");
let turn0 = true; // player X , player )
let count = 0;
const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];
const resetGame = () => {
    turn0 = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
    // gameContainer.classList.remove("hide");


}
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.innerText = "0";
            box.classList.add("o");
            turn0 = false
        } else {
            box.innerText = "x";
            box.classList.add("x");
            turn0 = true;
        }
        box.disabled = true;
        count++;
        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
            gameDraw();
        }

    });
});
const gameDraw = () => {
    msg.innerText = 'game was  a draw.'
    msg.classList.add("draw-animate");
    msgContainer.classList.remove("hide");
    // gameContainer.classList.add("hide");
    disableBoxes();
};
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("x");
        box.classList.remove("o");
        box.classList.remove("win");
    }
    msg.classList.remove("draw-animate");
};

const showWinner = (winner) => {
    msg.innerText = `congrutulations, winner is ${winner}`;
    msgContainer.classList.remove("hide");
    // gameContainer.classList.add("hide");

    disableBoxes();
};
const checkWinner = () => {
    for (let pattern of winpatterns) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                //winning boxes highlight
                boxes[pattern[0]].classList.add("win");
                boxes[pattern[1]].classList.add("win");
                boxes[pattern[2]].classList.add("win");
                showWinner(pos1val);
                return true;
            }
        }
    }
    return false;
};
newGameBtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);