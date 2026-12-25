const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");


if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();
    });
}