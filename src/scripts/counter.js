const API_URL = "https://everyday.wispbyte.app";
console.log("APP ORIGIN:", window.location.origin);
console.log("APP URL:", window.location.href);
console.log("API URL:", API_URL);


const input = document.getElementById("textInput");
const count = document.getElementById("count");

async function updateCount() {
    try {
        const response = await fetch(`${API_URL}/api/count`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: input.value
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        count.textContent = data.count;

    } catch (error) {
        console.error("Backend connection failed:", error);
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        count.textContent = "Error";
    }
}

input.addEventListener("input", updateCount);
