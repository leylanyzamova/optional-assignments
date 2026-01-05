// Game state
const words = ["table", "chair", "piano", "mouse", "house", "plant", "brain", "cloud", "beach", "fruit"];
let targetWord = words[Math.floor(Math.random() * words.length)];
let currentRow = 0;
let gameOver = false;
let gamesPlayed = 0;
let gamesWon = 0;
let currentStreak = 0;

// DOM elements
const board = document.getElementById("board");
const guessInput = document.getElementById("guess-input");
const submitBtn = document.getElementById("submit-btn");
const newGameBtn = document.getElementById("new-game-btn");
const gamesPlayedSpan = document.getElementById("games-played");
const winPercentageSpan = document.getElementById("win-percentage");
const currentStreakSpan = document.getElementById("current-streak");

// Initialize the board
function initializeBoard() {
  for (let row = 0; row < 6; row++) {
    const rowDiv = document.createElement("div");
    rowDiv.className = "row";
    for (let col = 0; col < 5; col++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.setAttribute("row", row);
      cell.setAttribute("col", col);
      rowDiv.appendChild(cell);
    }
    board.appendChild(rowDiv);
  }
}

// Validate guess
function validateGuess(guess) {
  if (guess.length !== 5) {
    alert("Please enter a 5-letter word.");
    return false;
  }
  return true;
}

// Update cell colors
function updateCellColors(guess) {
  const guessLetters = guess.split('');
  const targetLetters = targetWord.split('');
  const letterCounts = {};

  // Count occurrences of each letter in the target word
  targetLetters.forEach(letter => {
    letterCounts[letter] = (letterCounts[letter] || 0) + 1;
  });

  // First pass: mark correct letters
  guessLetters.forEach((letter, index) => {
    const cell = document.querySelector(`.cell[row="${currentRow}"][col="${index}"]`);
    if (letter === targetLetters[index]) {
      cell.style.backgroundColor = 'green';
      letterCounts[letter]--;
    }
  });

  // Second pass: mark present letters
  guessLetters.forEach((letter, index) => {
    const cell = document.querySelector(`.cell[row="${currentRow}"][col="${index}"]`);
    if (cell.style.backgroundColor !== 'green' && targetLetters.includes(letter) && letterCounts[letter] > 0) {
      cell.style.backgroundColor = 'yellow';
      letterCounts[letter]--;
    } else if (cell.style.backgroundColor !== 'green') {
      cell.style.backgroundColor = 'gray';
    }
  });
}

// Submit guess
function submitGuess() {
  if (gameOver) return;

  const guess = guessInput.value.toLowerCase();
  if (!validateGuess(guess)) return;

  const rowDiv = document.querySelector(`.row:nth-child(${currentRow + 1})`);
  const cells = rowDiv.querySelectorAll('.cell');

  cells.forEach((cell, index) => {
    cell.textContent = guess[index];
  });

  updateCellColors(guess);

  if (guess === targetWord) {
    gameOver = true;
    gamesWon++;
    currentStreak++;
    alert("You won!");
    newGameBtn.style.display = "block";
  } else if (currentRow === 5) {
    gameOver = true;
    currentStreak = 0;
    alert(`You lost! The word was: ${targetWord}`);
    newGameBtn.style.display = "block";
  } else {
    currentRow++;
  }

  gamesPlayed++;
  updateStats();
  guessInput.value = "";
}

// Update game stats
function updateStats() {
  gamesPlayedSpan.textContent = gamesPlayed;
  winPercentageSpan.textContent = gamesPlayed > 0 ? `${Math.round((gamesWon / gamesPlayed) * 100)}%` : "0%";
  currentStreakSpan.textContent = currentStreak;
}

// New game
function newGame() {
  targetWord = words[Math.floor(Math.random() * words.length)];
  currentRow = 0;
  gameOver = false;
  newGameBtn.style.display = "none";

  document.querySelectorAll('.cell').forEach(cell => {
    cell.textContent = '';
    cell.style.backgroundColor = 'white';
  });
}

// Event listeners
submitBtn.addEventListener("click", submitGuess);
newGameBtn.addEventListener("click", newGame);
guessInput.addEventListener("keypress", function(e) {
  if (e.key === 'Enter') submitGuess();
});

// Initialize the game
initializeBoard();
