const API_URL = "https://everyday.wispbyte.app";

const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");


if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const firstName = document.getElementById("first-name").value.trim();
        const lastName = document.getElementById("last-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value();
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            registerMessage.textContent = "password do not match.";
            return;
        const response = await fetch(`${API_URL}/api/accounts/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body:
        })
        }
    });
}