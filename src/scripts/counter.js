alert("COUNTER JS LOADED!");
const input = document.getElementById("textInput");
const output = document.getElementById("count");

input.addEventListener("input", async () => {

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

        if (!response.ok) {
            throw new Error("Backend error");
        }

        const data = await response.json();

        output.textContent = data.count;

    } catch (error) {
        console.error(error);
    }
});