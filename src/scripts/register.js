const API_URL = "http://78.154.103.30:10730";

const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");
const registerButton = document.getElementById("registerButton");

function showMessage(message) {
    registerMessage.textContent = message;
}
registerForm.addEventListener("submit", async (event) => {
    
    event.preventDefault();

    registerButton.disabled = true;
    showMessage("Creating your family...");

    const formData = {
        family_name: document.getElementById("familyName").value.trim(),
        relationship: document.getElementById("relationship").value,
        birth_date: document.getElementById("birthDate").value
    };
});