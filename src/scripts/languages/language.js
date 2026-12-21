
function changeTheme(language) {
    document.querySelectorAll("[data-lang-css]").forEach(link => {
        link.disabled = link.dataset.langCss !== language;
    });

    console.log("Theme selected:", language);
}

async function initializeLanguage() {
    console.log("Language script started");

    try {
        const en = await fetch("./scripts/languages/en.json").then(r => r.json());
        const ar = await fetch("./scripts/languages/ar.json").then(r => r.json());

        await i18next.init({
            lng: localStorage.getItem("appLanguage") || "en",
            fallbackLng: "en",
            resources: {
                en: { translation: en },
                ar: { translation: ar }
            }
        });

        changeTheme(i18next.language);
        updateLanguage();

        console.log("Language initialized:", i18next.language);

    } catch (error) {
        console.error("Language error:", error);
    }
}

function updateLanguage() {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = i18next.t(element.dataset.i18n);
    });

    document.documentElement.lang = i18next.language;
}

async function changeLanguage(language) {
    if (!["en", "ar"].includes(language)) return;

    await i18next.changeLanguage(language);

    localStorage.setItem("appLanguage", language);
    changeTheme(language);
    updateLanguage();
}

initializeLanguage();
