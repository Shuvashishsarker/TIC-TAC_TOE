let boxes = document.querySelectorAll(".box");
let reserbtn = document.querySelector("#reset_button");
let statusText = document.querySelector("#turn_status");
let winLine = document.querySelector(".win-line");

let turn = true;
let startingTurn = true;
let count = 0;
let isWinner = false;

let player1Symbol = "X";
let player2Symbol = "O";

let player1Score = 0;
let player2Score = 0;

const player1El = document.getElementById("player1-label");
const player2El = document.getElementById("player2-label");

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

const winLineStyles = {
  "0,1,2": {
    transform: "translate(-50%, calc(-50% - 19.5vmin)) rotate(0deg)",
    width: "52vmin",
  },
  "3,4,5": {
    transform: "translate(-50%, -50%) rotate(0deg)",
    width: "52vmin",
  },
  "6,7,8": {
    transform: "translate(-50%, calc(-50% + 19.5vmin)) rotate(0deg)",
    width: "52vmin",
  },
  "0,3,6": {
    transform: "translate(calc(-50% - 19.5vmin), -50%) rotate(90deg)",
    width: "52vmin",
  },
  "1,4,7": {
    transform: "translate(-50%, -50%) rotate(90deg)",
    width: "52vmin",
  },
  "2,5,8": {
    transform: "translate(calc(-50% + 19.5vmin), -50%) rotate(90deg)",
    width: "52vmin",
  },
  "0,4,8": {
    transform: "translate(-50%, -50%) rotate(45deg)",
    width: "68vmin",
  },
  "2,4,6": {
    transform: "translate(-50%, -50%) rotate(-45deg)",
    width: "68vmin",
  },
};

const showWinLine = (pattern) => {
  const key = pattern.join(",");
  const style = winLineStyles[key];

  if (!style || !winLine) return;

  winLine.style.transform = style.transform;
  winLine.style.width = style.width;
  winLine.classList.add("show");
};

const hideWinLine = () => {
  if (!winLine) return;

  winLine.classList.remove("show");
  winLine.style.width = "0";
};

const disableAllBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const highlightWinner = (pattern) => {
  pattern.forEach((index) => {
    boxes[index].classList.add("win-box");
  });
};

function updatePlayerLabels() {
  player1El.textContent = `Player 1: ${player1Symbol}`;
  player2El.textContent = `Player 2: ${player2Symbol}`;
}

function updateScores() {
  document.getElementById("player1").innerText = player1Score;
  document.getElementById("player2").innerText = player2Score;
}

const resetGame = () => {
  startingTurn = !startingTurn;
  turn = startingTurn;

  [player1Symbol, player2Symbol] = [player2Symbol, player1Symbol];

  count = 0;
  isWinner = false;

  updatePlayerLabels();

  let firstPlayer = turn ? "Player 1" : "Player 2";
  let firstSymbol = turn ? player1Symbol : player2Symbol;

  statusText.innerText = `Move: ${firstPlayer} (${firstSymbol})`;

  hideWinLine();

  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("win-box");
  }

  updateScores();
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (isWinner || box.disabled) return;

    if (turn) {
      box.innerText = player1Symbol;
      statusText.innerText = `Move: Player 2 (${player2Symbol})`;
      turn = false;
    } else {
      box.innerText = player2Symbol;
      statusText.innerText = `Move: Player 1 (${player1Symbol})`;
      turn = true;
    }

    box.disabled = true;
    count++;
    checkWinner();
  });
});

const checkWinner = () => {
  for (let pattern of winpatterns) {
    let posval1 = boxes[pattern[0]].innerText;
    let posval2 = boxes[pattern[1]].innerText;
    let posval3 = boxes[pattern[2]].innerText;

    if (posval1 !== "" && posval2 !== "" && posval3 !== "") {
      if (posval1 === posval2 && posval2 === posval3) {
        let winnerName;

        if (posval1 === player1Symbol) {
          winnerName = "Player 1";
          player1Score++;
        } else {
          winnerName = "Player 2";
          player2Score++;
        }

        updateScores();

        statusText.innerText = `Winner: ${winnerName} (${posval1})`;

        console.log("winner is ", winnerName);

        highlightWinner(pattern);
        showWinLine(pattern);

        isWinner = true;
        disableAllBoxes();
        return;
      }
    }
  }

  if (count === 9 && !isWinner) {
    statusText.innerText = "There is no winner";
  }
};

updatePlayerLabels();
updateScores();

statusText.innerText = `Move: Player 1 (${player1Symbol})`;

reserbtn.addEventListener("click", resetGame);
