
const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const historyDisplay = document.getElementById("history");
const historyList = document.getElementById("historyList");

let expression = "";
let history = [];

function updateDisplay() {
    expressionDisplay.textContent = expression || "0";

    try {
        if (!expression || !/[0-9)]$/.test(expression)) {
            resultDisplay.textContent = "0";
            return;
        }

        const result = CalculatorMain.safeCalculate(expression);
        resultDisplay.textContent = CalculatorMain.format(result);
    } catch {
        resultDisplay.textContent = "0";
    }
}

function addValue(value) {
    if (expression.length >= 60) return;

    if (value === ".") {
        const current = expression.split(/[+\-*/()]/).pop();

        if (current.includes(".")) return;

        if (!current) value = "0.";
    }

    if (["+", "*", "/"].includes(value) &&
        (!expression || /[+\-*/.]$/.test(expression))) {
        return;
    }

    expression += value;
    updateDisplay();
}

function calculate() {
    if (!expression) return;

    try {
        const result = CalculatorMain.safeCalculate(expression);

        historyDisplay.textContent = expression + " =";

        history.unshift({
            expression,
            result: CalculatorMain.format(result)
        });

        history = history.slice(0, 10);

        renderHistory();

        expression = String(result);
        updateDisplay();
    } catch {
        resultDisplay.textContent = "Ошибка";
    }
}

function clearAll() {
    expression = "";
    historyDisplay.textContent = "";
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function percent() {
    const match = expression.match(/(\d*\.?\d+)$/);

    if (!match) return;

    const number = Number(match[0]) / 100;

    expression = expression.slice(0, -match[0].length) + number;
    updateDisplay();
}

function brackets() {
    const opens = (expression.match(/\(/g) || []).length;
    const closes = (expression.match(/\)/g) || []).length;

    if (opens > closes && /[0-9)]$/.test(expression)) {
        expression += ")";
    } else if (!expression || /[+\-*/(]$/.test(expression)) {
        expression += "(";
    } else {
        expression += "*(";
    }

    updateDisplay();
}

function renderHistory() {
    if (!history.length) {
        historyList.innerHTML = "<p>Пока нет вычислений</p>";
        return;
    }

    historyList.innerHTML = "";

    history.forEach(item => {
        const element = document.createElement("div");
        element.className = "history-item";

        const left = document.createElement("span");
        const right = document.createElement("strong");

        left.textContent = item.expression;
        right.textContent = item.result;

        element.append(left, right);
        historyList.appendChild(element);
    });
}

document.querySelector(".buttons").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "clear") clearAll();
    else if (action === "delete") deleteLast();
    else if (action === "percent") percent();
    else if (action === "calculate") calculate();
    else if (action === "bracket") brackets();
    else if (value !== undefined) addValue(value);
});

document.addEventListener("keydown", event => {
    if (/^[0-9.]$/.test(event.key)) addValue(event.key);
    else if (["+", "-", "*", "/"].includes(event.key)) addValue(event.key);
    else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }
    else if (event.key === "Backspace") deleteLast();
    else if (event.key === "Escape") clearAll();
    else if (event.key === "%") percent();
    else if (event.key === "(" || event.key === ")") addValue(event.key);
});

document.getElementById("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("light");

    document.getElementById("themeBtn").textContent =
        document.body.classList.contains("light") ? "☾" : "☀";
});

document.getElementById("clearHistory").addEventListener("click", () => {
    history = [];
    renderHistory();
});

updateDisplay();
