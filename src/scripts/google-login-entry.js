
import { Capacitor } from "@capacitor/core";
import {
    GoogleSignIn,
    ErrorCode
} from "@capawesome/capacitor-google-sign-in";

const GOOGLE_CLIENT_ID =
    "3806002998-v2idmk9sok0futk7b18gm0sn2mi09eoh.apps.googleusercontent.com";

const API_URL = "https://everyday.wispbyte.app";

const message = document.getElementById("loginMessage");
const buttonContainer = document.getElementById("googleSignIn");

function showMessage(text) {
    message.textContent = text;
}

async function sendToken(token) {
    showMessage("Signing in...");

    const response = await fetch(`${API_URL}/api/auth/google`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ token })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Login failed.");
    }

    if (data.status === "registration_required") {
        window.location.href = "src/pages/register.html";
    } else if (data.status === "authenticated") {
        window.location.href = "src/pages/home.html";
    } else {
        throw new Error("Unexpected server response.");
    }
}

async function nativeLogin() {
    try {
        const result = await GoogleSignIn.signIn();

        if (!result.idToken) {
            throw new Error("Google did not return an ID token.");
        }

        await sendToken(result.idToken);

    } catch (error) {
        console.error(error);

        if (error.code === ErrorCode.SignInCanceled) {
            showMessage("Sign-in cancelled.");
        } else if (error.code === ErrorCode.NoCredentialAvailable) {
            showMessage("No Google account is available.");
        } else {
            showMessage(error.message || "Google sign-in failed.");
        }
    }
}

async function initializeNativeLogin() {
    await GoogleSignIn.initialize({
        clientId: GOOGLE_CLIENT_ID
    });

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = "Continue with Google";
    button.className = "google-native-button";

    button.addEventListener("click", nativeLogin);

    buttonContainer.appendChild(button);
}

function initializeWebLogin() {
    if (!window.google?.accounts?.id) {
        showMessage("Google sign-in couldn't load.");
        return;
    }

    google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
            try {
                await sendToken(response.credential);
            } catch (error) {
                console.error(error);
                showMessage(error.message);
            }
        }
    });

    google.accounts.id.renderButton(buttonContainer, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "signin_with",
        width: 280
    });
}

async function initializeLogin() {
    if (Capacitor.isNativePlatform()) {
        try {
            await initializeNativeLogin();
        } catch (error) {
            console.error(error);
            showMessage("Unable to initialize Google sign-in.");
        }
    } else {
        initializeWebLogin();
    }
}

console.log("Google login script loaded");

window.addEventListener("DOMContentLoaded", initializeLogin);
