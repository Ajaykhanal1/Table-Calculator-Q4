let display = document.getElementById('result');

function appendValue(val) {
    display.innerText += val; // Use innerText instead of value
}

function clearDisplay() {
    display.innerText = ""; // Clear text properly
}

function calculate() {
    try {
        display.innerText = eval(display.innerText); // Evaluate the string
    } catch {
        display.innerText = "Error"; // Show error if invalid
    }
}
