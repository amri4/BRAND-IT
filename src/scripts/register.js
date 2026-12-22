const API_URL = "http://78.154.103.30:10730";

const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");
const registerButton = document.getElementById("registerButton");

function showMessage(message) {
    registerMessage.textContent = message;
}
async function checkAuthentication() {

    try {
        const response = await fetch(
            `${API_URL}/api/auth/me`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        if (!response.ok) {
            window.location.href = "../index.html";
            return;
        }
        const data = await response.json();

        if (data.registered) {
            window.location.href = "home.html";
            return;
        }

    }
    catch (error) {
        console.error(error);
        showMessage("Unable to verify your session. Please try again.");
    }
}

checkAuthentication();

registerForm.addEventListener("submit", async (event) => {
    
    event.preventDefault();

    registerButton.disabled = true;
    showMessage("Creating your family...");

    const formData = {
        family_name: document.getElementById("familyName").value.trim(),
        relationship: document.getElementById("relationship").value,
        birth_date: document.getElementById("birthDate").value
    };
    try {
        const response = await fetch(
            `${API_URL}/api/auth/register`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }
        );
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Registration failed.");
        }
        showMessage(`Family created! Your invite code: ${data.invite_code}`);
    }
    catch (error) {
        console.error(error);
        showMessage(error.message || "Something went wrong.");
    }
    finally {
        registerButton.disabled = false;
    }
});