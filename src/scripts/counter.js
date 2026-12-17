alert("COUNTER JS LOADED!");

const input = document.getElementById("textInput");
const output = document.getElementById("count");

console.log("Input:", input);
console.log("Output:", output);

input.addEventListener("input", async () => {

    console.log("Sending:", input.value);

    try {
        const response = await fetch(
            "http://127.0.0.1:5000/api/count",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    text: input.value
                })
            }
        );

        console.log("Status:", response.status);

        const data = await response.json();

        console.log("Response:", data);

        output.textContent = data.count;

    } catch (error) {
        console.error("FETCH ERROR:", error);
        alert("FETCH ERROR: " + error.message);
    }
});