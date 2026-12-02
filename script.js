const puzzles = [
  {
    answer: "SENUKA CAMEO",
    hint: "Should have been voted as TCK's best ship this year (It's fine, long distance works)",
    finalHint: "Bro travelled 7000 kms to see u be grateful senuka"
  },
  {
    answer: "RUBIX",
    hint: "One of your only other passions except for debating (Yes he has other passions!!! Kaveesha could never ofc)",
    finalHint: "Final clue coming soon"
  },
  {
    answer: "TEAM CHERRY",
    hint: "Senuka: A man who’s very performative. Name the founding team of your most favourite indie game.",
    finalHint: "Final clue coming soon"
  },
  {
    answer: "AFRO",
    hint: " The general population is overly saddened by the near funeral of this. The loss of this might just be a direct betrayal of Gavin.",
    finalHint: "Final clue coming soon"
  },
  {
    answer: "TISM",
    hint: "Us and the spectrum heavily ponders for the day you confirm this about yourself (The cap says what)",
    finalHint: "Final clue coming soon"
  },
  {
    answer: "GIRLY POP",
    hint: "You’re now officially indicted as one of the few ________. Still below Gavin ofc (Had to mention him twice) ",
    finalHint: "Final clue coming soon"
  },
  {
    answer: "pokemon",
    hint: "Pokemon (Hang Methira if this is wrong) ",
    finalHint: "Final clue coming soon"
  }
];

let currentPuzzle = 0;
let attempts = 0;
let gameLocked = false;

const board = document.getElementById("game-board");
const input = document.getElementById("guess-input");
const message = document.getElementById("message");

function normalise(word) {
  return word.toUpperCase().replace(/[^A-Z]/g, "");
}

// Create the six empty rows
function createBoard() {
  board.innerHTML = "";

  const answerLength =
    normalise(puzzles[currentPuzzle].answer).length;

  for (let r = 0; r < 6; r++) {
    const row = document.createElement("div");
    row.className = "guess-row";

    for (let c = 0; c < answerLength; c++) {
      const tile = document.createElement("div");
      tile.className = "tile";
      row.appendChild(tile);
    }

    board.appendChild(row);
  }
}

// Start a puzzle
function displayPuzzle() {
  attempts = 0;
  gameLocked = false;

  input.value = "";
  input.disabled = false;
  input.style.display = "block";

  document.getElementById("submit-button").style.display =
    "block";

  document.getElementById("hint-button").style.display =
    "inline-block";

  document.getElementById("progress").textContent =
    "Puzzle " + (currentPuzzle + 1) + " of " + puzzles.length;

  document.getElementById("puzzle-title").textContent =
    "Puzzle " + (currentPuzzle + 1);

  message.textContent = "GL <3";

  createBoard();
}

// Calculate proper Wordle colours, including repeated letters
function getTileColours(guess, answer) {
  const result = Array(guess.length).fill("absent");
  const remaining = answer.split("");

  // First identify all correct letters
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === answer[i]) {
      result[i] = "correct";
      remaining[i] = null;
    }
  }

  // Then identify misplaced letters
  for (let i = 0; i < guess.length; i++) {
    if (result[i] === "correct") continue;

    const index = remaining.indexOf(guess[i]);

    if (index !== -1) {
      result[i] = "present";
      remaining[index] = null;
    }
  }

  return result;
}

// Submit a guess
function submitGuess() {
  if (gameLocked) return;

  const guess = normalise(input.value);
  const answer = normalise(puzzles[currentPuzzle].answer);

  if (!guess) {
    message.textContent = "Enter a guess first!";
    return;
  }

  if (guess.length !== answer.length) {
    message.textContent =
      "You need exactly " + answer.length + " letters!";
    return;
  }

  attempts++;
  gameLocked = true;
  input.disabled = true;

  const row = board.children[attempts - 1];
  const tiles = row.children;

  const colours = getTileColours(guess, answer);

  for (let i = 0; i < answer.length; i++) {
    const tile = tiles[i];

    tile.textContent = guess[i];
    tile.style.animationDelay = (i * 0.12) + "s";

    setTimeout(function() {
      tile.classList.add(colours[i]);
      tile.classList.add("flip");
    }, i * 120);
  }

  const animationTime = answer.length * 120 + 650;

  setTimeout(function() {
    finishGuess(guess, answer);
  }, animationTime);
}

// Check the result after the animation
function finishGuess(guess, answer) {
  if (guess === answer) {
    message.textContent = "YOU GOT IT!";
    setTimeout(nextPuzzle, 1800);
    return;
  }

  if (attempts === 5) {
    message.textContent =
      "ONE LAST TRY! " + puzzles[currentPuzzle].finalHint;

  } else if (attempts === 6) {
    message.textContent =
      "The answer was " + puzzles[currentPuzzle].answer + "!";

    setTimeout(nextPuzzle, 2500);
    return;

  } else {
    message.textContent =
      (6 - attempts) + " attempts remaining.";
  }

  input.disabled = false;
  input.value = "";
  input.focus();
}

// Move to the next puzzle
function nextPuzzle() {
  currentPuzzle++;

  if (currentPuzzle < puzzles.length) {
    displayPuzzle();
  } else {
    finishGame();
  }
}

// Final birthday screen
function finishGame() {
  board.innerHTML = "";

  document.getElementById("progress").textContent =
    "ALL 7 PUZZLES COMPLETED";

  document.getElementById("puzzle-title").textContent =
    "YOU DID IT!";

  message.textContent = "";

  input.style.display = "none";
  document.getElementById("submit-button").style.display = "none";
  document.getElementById("hint-button").style.display = "none";

  const birthday = document.createElement("h1");
  birthday.textContent = "HAPPY BIRTHDAY SENUKA!";
  birthday.style.color = "#6aaa64";
  birthday.style.fontSize = "28px";

  board.appendChild(birthday);
}

// Hint button
document.getElementById("hint-button").addEventListener(
  "click",
  function() {
    if (!gameLocked) {
      message.textContent = puzzles[currentPuzzle].hint;
    }
  }
);

// Guess button
document.getElementById("submit-button").addEventListener(
  "click",
  submitGuess
);

// Press Enter to submit
input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    submitGuess();
  }
});

// Start the game
displayPuzzle();