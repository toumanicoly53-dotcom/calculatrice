let display = document.getElementById('display');

function clearDisplay() {
    display.value = '';
}

function appendToDisplay(value) {
    display.value += value;
}

function calculateResult() {
    try {
        const result = eval(display.value.replace(/×/g, '*').replace(/÷/g, '/'));
        if (result === Infinity || isNaN(result)) {
            display.value = "Erreur";
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = "Erreur";
    }
}