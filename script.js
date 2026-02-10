let display = document.getElementById("display");
function valueappend(value) {
    display.value += value;
}
function cleardisplay() {
    display.value = "";
}
function calculate() {
    try {
        let result = Function("return " + display.value)();
        display.value = result;
    } catch (error) {
        display.value = "Error";
    }
}