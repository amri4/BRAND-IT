const message = document.getElementById("click-output")
const button = document.getElementById("click")

button.addEventListener("click", function() {
    message.textContent = "Button Clicked!";
});