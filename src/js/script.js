const output = document.getElementById("click-output")
const button = document.getElementById("click")

button.addEventListener("click", function() {
    output.textContent = "Button Clicked!";
});