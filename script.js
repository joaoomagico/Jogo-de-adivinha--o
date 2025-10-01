let correctNumber = null;
let attempts = 0;
const maxAttempts = 10;

function startGame() {
    correctNumber = Math.floor(Math.random() * 100) + 1; 
    attempts = 0;
    document.getElementById("errado").textContent = "";
    document.getElementById("correto").textContent = "";
    document.getElementById("number").value = "";
}

function algoritmo() {
    if (correctNumber === null) startGame();

    const input = document.getElementById("number").value;
    const guess = Number(input);

    if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        document.getElementById("errado").textContent = "It must be an integer between 1 and 100.";
        return;
    }

    if (guess === correctNumber) {
        document.getElementById("correto").textContent = `Bingo!!! You Won in ${attempts} attempt${attempts > 1 ? 's' : ''}!`;
        correctNumber = null;
        return;
    }

        if (attempts >= maxAttempts) {
        document.getElementById("errado").textContent += ` Game over! The number was ${correctNumber}.`;
        correctNumber = null;
        return;
    }
    
    const diff = Math.abs(guess - correctNumber);
    if (guess > correctNumber) {
        if (diff <= 10) document.getElementById("errado").textContent = "You are hot! lower!!!";
        else document.getElementById("errado").textContent = "The right number is lower!";
    } else {
        if (diff <= 10) document.getElementById("errado").textContent = "You are hot! higher!!!";
        else document.getElementById("errado").textContent = "The right number is higher!";
    }

    document.getElementById("correto").textContent = "";

    attempts++;

    if (attempts >= maxAttempts) {
        document.getElementById("errado").textContent += ` Game over! The number was ${correctNumber}.`;
        correctNumber = null;
        return;

    } else {
        document.getElementById("errado").textContent += ` Attempts left: ${maxAttempts - attempts}.`;
    }
}