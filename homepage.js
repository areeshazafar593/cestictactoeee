let currentPlayer = "💖";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const statusText = document.getElementById("status");

const winningCombos = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function makeMove(cell, index) {
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWinner()) {
        statusText.textContent = currentPlayer + " wins! 🎀";
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a draw! 🌸";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "💖" ? "🌷" : "💖";
    statusText.textContent = currentPlayer + "'s turn";
}

function checkWinner() {
    return winningCombos.some(combo => {
        const [a, b, c] = combo;
        return board[a] &&
               board[a] === board[b] &&
               board[a] === board[c];
    });
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "💖";

    document.querySelectorAll(".cell").forEach(cell => {
        cell.textContent = "";
    });

    statusText.textContent = "💖's turn";
}
