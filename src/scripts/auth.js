const API_URL = "https://everyday.wispbyte.app";

const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");
const verifyForm = document.getElementById("verify-form");
const verifyMessage = document.getElementById("verify-message");
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");
const resendButton = document.getElementById("resend-code");
const toRegister = document.getElementById("to-register");


async function checkSession() {
    const response = await fetch(`${API_URL}/api/accounts/session`, {
        method: "GET",
        credentials: "include"
    });
    const result = await response.json()
    const currentPage = window.location.pathname;
    if (result.status === "logged_in" &&
        (currentPage.endsWith("/pages/login.html") || currentPage.endsWith("/"))
       ) {
        window.location.href = "home.html"
    } else if (result.status === "not_logged_in" && currentPage.endsWith("/home.html")) {
        window.location.href = "login.html"
    }
}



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

        registerMessage.classList.remove(
            "message-success",
            "message-error"
        );

        if (result.status === "pending_verification") {
            sessionStorage.setItem("registration_token", result.registration_token)
            sessionStorage.setItem("registration_email", email)
            window.location.href = "verify.html";
            registerMessage.classList.add("message-success");
        } else if (result.status === "error") {
            registerMessage.classList.add("message-error");
        }
    });
}



const codeInputs = document.querySelectorAll("#code-inputs input");

codeInputs.forEach((input, index) => {
    
    input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "")
        if (input.value && index < codeInputs.length - 1) {
            codeInputs[index + 1].focus();
        }
    });
    input.addEventListener("keydown", (event) => {
        if (event.key === "Backspace" && !input.value && index > 0) {
            codeInputs[index - 1].focus();
        }
    });
    input.addEventListener("paste", (event) => {
        event.preventDefault()
        const pastedText = event.clipboardData.getData("text");
        const digits = pastedText.replace(/\D/g, "");
        const code = digits.slice(0, 6);
        let j = 0;
        for (let i = index; j < code.length && i < codeInputs.length; i++, j++) {
            codeInputs[i].value = code[j]
        };
        if (j > 0) {
            codeInputs[index + j - 1].focus();
        };
    });
});
const email = sessionStorage.getItem("registration_email");
const registrationToken = sessionStorage.getItem("registration_token");

if (resendButton) {
    resendButton.addEventListener("click", async () => {
        const response = await fetch(`${API_URL}/api/accounts/resend`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                registration_token: registrationToken
            })
        });
        const result = await response.json();

        verifyMessage.textContent = result.message;

        verifyMessage.classList.remove(
            "message-success",
            "message-error"
        );
        if (result.status === "success") {
            verifyMessage.classList.add("message-success");
        } else if (result.status === "error") {
            verifyMessage.classList.add("message-error");
        }
    });
}

if (verifyForm) {
    verifyForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const code = Array.from(codeInputs).map(number => number.value).join("");
        if (code.length !== 6) {
            verifyMessage.textContent = "Please enter the 6-digit verification code."
            return
        }

        const response = await fetch(`${API_URL}/api/accounts/verify`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                registration_token: registrationToken,
                code: code
            })
        });
        const result = await response.json()

        verifyMessage.textContent = result.message;

        verifyMessage.classList.remove(
            "message-success",
            "message-error"
        );
        
        if (result.status === "registered") {
            sessionStorage.removeItem("registration_token");
            sessionStorage.removeItem("registration_email");
            window.location.href = "login.html";
            verifyMessage.classList.add("message-success");
        } else if (result.status === "error") {
            verifyMessage.classList.add("message-error");
        }
    })
}



if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const response = await fetch(`${API_URL}/api/accounts/login`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });
        const result = await response.json();

        loginMessage.textContent = result.message;

        loginMessage.classList.remove(
            "message-success",
            "message-error"
        );
        
        if (result.status === "logged_in") {
            window.location.href = "home.html";
            loginMessage.classList.add("message-success");
        } else if (result.status === "error") {
            loginMessage.classList.add("message-error");
        }
    });
    toRegister.addEventListener("click", () => {
        window.location.href = "register.html"
    })

}


if (
    window.location.pathname.endsWith("/pages/login.html") ||
    window.location.pathname.endsWith("/") ||
    window.location.pathname.endsWith("/home.html")
) {
    checkSession();
}