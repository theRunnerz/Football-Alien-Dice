let randomNumber; // Declare without immediate assignment
let attempt = 1; // Give more attempts for a proper game, or set dynamically
let min = 1; // Default min
let max = 100; // Default max

function generateRandomNumber() {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function checkGuess() { 
  const inputElement = document.getElementById("guess");
  const feedbackElement = document.getElementById("feedback");
  const guess = parseInt(inputElement.value);

  if (isNaN(guess)) {
    feedbackElement.innerHTML = "Please enter a valid number.";
    feedbackElement.style.color = "orange";
    return;
  }

  attempt--; // Decrement attempts after a guess is made

  if (guess === randomNumber) {
    feedbackElement.innerHTML = "Congratulations! You guessed the number!";
    feedbackElement.style.color = "green";
    disableGameInput(true); // Prevent further guesses
  } else if (attempt === 0) {
    feedbackElement.innerHTML = `Sorry, you're out of attempts! The correct number was ${randomNumber}.`;
    feedbackElement.style.color = "red";
    disableGameInput(true); // Prevent further guesses
  } else if (guess < randomNumber) {
    feedbackElement.innerHTML = `Too low! You have ${attempt} attempts left.`;
    feedbackElement.style.color = "red";
  } else { // guess > randomNumber
    feedbackElement.innerHTML = `Too high! You have ${attempt} attempts left.`;
    feedbackElement.style.color = "red";
  }
}

function restartGame() {
  min = parseInt(document.getElementById("minRange").value);
  max = parseInt(document.getElementById("maxRange").value);

  // Validate range inputs
  if (isNaN(min) || isNaN(max) || min >= max) {
    alert("Please enter valid minimum and maximum numbers where Min < Max.");
    document.getElementById("minRange").value = 1;
    document.getElementById("maxRange").value = 100;
    min = 1;
    max = 100;
  }

  randomNumber = generateRandomNumber();
  attempts = 1; // Reset attempts for a new game
  document.getElementById("guess").value = "";
  document.getElementById("feedback").innerHTML = `Guess a number between ${min} and ${max}. You have ${attempts} attempts.`;
  document.getElementById("feedback").style.color = ""; // Reset color
  disableGameInput(false); // Enable input and button
  console.log(`New game started. Number is ${randomNumber} (between ${min} and ${max})`); // For debugging
}

function disableGameInput(disabled) {
  document.getElementById("guess").disabled = disabled;
  document.querySelector("button[onclick='checkGuess()']").disabled = disabled;
}

// Initial setup to ensure randomNumber is calculated with initial range and game starts correctly
document.addEventListener('DOMContentLoaded', restartGame);
