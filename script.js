let display = document.getElementById("display");



function appendToDisplay(value) {
    const operators = ['+', '-', '*', '/'];
    const lastChar = display.value.slice(-1);
    if(operators.includes(value) && display.value === "") {
        if(value=== "-"){
            display.value += value;
        }
        return;
    }
    if(value=== "." && lastChar === ".") {
        return;
    }
    if(value=== "." && lastChar === "") {
        display.value += "0.";
        return;
    }
    if(value=== "." && operators.includes(lastChar)) {
        display.value += "0.";
        return;
    }
    if(value=== "." && display.value.includes(".")) {
        const lastOperatorIndex = Math.max(display.value.lastIndexOf('+'), display.value.lastIndexOf('-'), display.value.lastIndexOf('*'), display.value.lastIndexOf('/')); 
        if (lastOperatorIndex === -1 || display.value.slice(lastOperatorIndex).includes(".")) {
            return;
        }
    }
    if (operators.includes(value) && lastChar === ".") {
        display.value = display.value.slice(0, -1) + value; 
        return;
    }
    if (operators.includes(value) && operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + value; 
        return;
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLastCharacter() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        if (display.value === "") return;

        let result = eval(display.value);

        if (result === Infinity || result === -Infinity) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch(error) {
        display.value = "Error";
    }
}
function toggleTheme() {
    const body = document.body;
    const themeToggleButton = document.getElementById("theme-toggle");
    if(body.classList.contains("light-theme")) {
        body.classList.remove("light-theme");
        body.classList.add("dark-theme");
        themeToggleButton.textContent = "🌞 Light Mode";
    } else {
        body.classList.remove("dark-theme");
        body.classList.add("light-theme");
        themeToggleButton.textContent = "🌙 Dark Mode";
    }   
}