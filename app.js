let boxes = document.querySelectorAll(".box");
let reserbtn = document.querySelector("#reset_button");
let statusText = document.querySelector("#turn_status");
let winLine = document.querySelector(".win-line");

let turn = true;
let count = 0;
let isWinner = false;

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
  // Rows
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

  // Columns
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

  // Diagonals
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

const resetGame = () => {
  turn = true;
  count = 0;
  isWinner = false;
  statusText.innerText = "Move: Player 1";
  hideWinLine();

  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("win-box");
  }
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turn) {
      box.innerText = "X";
      statusText.innerText = "Move: Player 2";
      turn = false;
    } else {
      box.innerText = "O";
      statusText.innerText = "Move: Player 1";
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

    if (posval1 != "" && posval2 != "" && posval3 != "") {
      if (posval1 === posval2 && posval2 === posval3) {
        let winnerName = posval1 === "X" ? "Player 1" : "Player 2";
        statusText.innerText = `Winner: ${winnerName}`;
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

reserbtn.addEventListener("click", resetGame);
