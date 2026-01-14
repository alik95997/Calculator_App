function insert(input) {
    displayNumber = document.querySelector("#display");
    displayNumber.value = displayNumber.value + input;
}

function calculate() {
    displayNumber.value = eval(displayNumber.value);
}

function clearAll() {
    displayNumber.value = "";
}

function clearEachNumber() {
    displayNumber.value = displayNumber.value.slice(0, -1)
}
