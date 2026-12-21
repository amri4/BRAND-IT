const GOOGLE_CLIENT_ID = "3806002998-v2idmk9sok0futk7b18gm0sn2mi09eoh.apps.googleusercontent.com";

window.onload = function () {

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
            text: "signin_with"
        }
    );
};


async function handleGoogleLogin(response) {

    try {

        const result = await fetch(
            "http://127.0.0.1:5000/api/auth/google",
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

        console.log(data);

        if (data.status === "new_user") {
            window.location.href = "/register.html";
        }

        else if (data.status === "existing_user") {
            window.location.href = "/home.html";
        }

    } catch (error) {

        console.error("Google login failed:", error);

    }
}