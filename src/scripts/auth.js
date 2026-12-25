const API_URL = "https://everyday.wispbyte.app";

const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");


if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const firstName = document.getElementById("first-name").value.trim();
        const lastName = document.getElementById("last-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            registerMessage.textContent = "password do not match.";
            return;
        }
        const response = await fetch(`${API_URL}/api/accounts/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                first_name: firstName,
                last_name: lastName,
                email: email,
                password: password
            })
        });
        const result = await response.json();

        registerMessage.textContent = result.message;

        if (result.status === "pending_verification") {
            window.location.href = `verify.html?email=${encodeURIComponent(email)}`;
        }
    });
}
