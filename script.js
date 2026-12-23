"use strict";

// Select webpage elements
const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess-input");
const feedback = document.getElementById("feedback");
const attemptCount = document.getElementById("attempt-count");
const restartButton = document.getElementById("restart-button");
const guessButton = document.getElementById("guess-button");

// Game variables
let secretNumber;
let attempts;
let gameFinished;

// Start or restart the game
function startGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    gameFinished = false;

    attemptCount.textContent = attempts;

    feedback.textContent =
        "Your game starts here. Make your first guess!";

    feedback.className = "";

    guessInput.value = "";
    guessInput.disabled = false;
    guessButton.disabled = false;

    guessInput.focus();
}

// Check the user's guess
function checkGuess(event) {

    event.preventDefault();

    if (gameFinished) {
        return;
    }

    const userGuess = Number(guessInput.value);

    // Validate the entered number
    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(userGuess) ||
        userGuess < 1 ||
        userGuess > 100
    ) {

        feedback.textContent =
            "Please enter a valid whole number between 1 and 100.";

        feedback.className = "error";
        return;
    }

    // Count valid guesses
    attempts++;

    attemptCount.textContent = attempts;

    // Compare the guess with the secret number
    if (userGuess === secretNumber) {

        feedback.textContent =
            "🎉 Congratulations! You guessed the correct number in " +
            attempts + (attempts === 1 ? " attempt!" : " attempts!");

        feedback.className = "success";

        gameFinished = true;

        guessInput.disabled = true;
        guessButton.disabled = true;

    } else if (userGuess > secretNumber) {

        feedback.textContent =
            "📉 Too High! Try a smaller number.";

        feedback.className = "error";

    } else {

        feedback.textContent =
            "📈 Too Low! Try a bigger number.";

        feedback.className = "error";
    }

    // Clear the input for the next guess
    guessInput.value = "";

    if (!gameFinished) {
        guessInput.focus();
    }
}

// Connect form and restart button
guessForm.addEventListener("submit", checkGuess);

restartButton.addEventListener("click", startGame);

// Initialize the first game
startGame();