// Saving initial value
const numberElement = document.getElementById("value");
const initialValue = numberElement.textContent;

// Generating Random Number
function generateNumber () {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    numberElement.textContent = `Your lucky number is ${randomNumber}`;
}

// Reseting 
function reset() {
    numberElement.textContent = initialValue;
}

// Add event Listener
document.getElementById("click-btn").addEventListener("click", generateNumber);
document.getElementById("reset-btn").addEventListener("click", reset);