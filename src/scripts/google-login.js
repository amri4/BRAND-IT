
const GOOGLE_CLIENT_ID = "3806002998-v2idmk9sok0futk7b18gm0sn2mi09eoh.apps.googleusercontent.com";

// Your Flask backend address
const API_URL = "http://78.154.103.30:10730";


function showMessage(message) {
    document.getElementById("loginMessage").textContent = message;
}


function initializeGoogleLogin() {

    if (!window.google?.accounts?.id) {
        showMessage("Google sign-in couldn't load. Please try again.");
        return;
    }

    google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleLogin
    });

    google.accounts.id.renderButton(
        document.getElementById("googleSignIn"),
        {
            theme: "outline",
            size: "large",
            shape: "pill",
            text: "signin_with",
            width: 280
        }
    );
}


async function handleGoogleLogin(response) {

    showMessage("Signing in...");

    try {

        const result = await fetch(
            `${API_URL}/api/auth/google`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    token: response.credential
                })
            }
        );

        const data = await result.json();

        if (!result.ok) {
            throw new Error(data.error || "Login failed.");
        }

        if (data.status === "new_user") {
            window.location.href = "pages/register.html";
        }

        else if (data.status === "existing_user") {
            window.location.href = "pages/home.html";
        }

        else {
            throw new Error("Unexpected server response.");
        }

    } catch (error) {

        console.error(error);
        showMessage(error.message || "Something went wrong.");

    }
}


// Wait until Google's library is available
window.addEventListener("load", initializeGoogleLogin);
