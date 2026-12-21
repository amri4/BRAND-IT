
async function initializeLanguage() {
    const savedLanguage = localStorage.getItem("appLanguage") || "en";

    try {
        await i18next.init({
            lng: savedLanguage,
            fallbackLng: "en",
            resources: {
                en: {
                    translation: await fetch("./scripts/languages/en.json").then(response => {
                        if (!response.ok) throw new Error("English translation failed to load");
                        return response.json();
                    })
                },
                ar: {
                    translation: await fetch("./scripts/languages/ar.json").then(response => {
                        if (!response.ok) throw new Error("Arabic translation failed to load");
                        return response.json();
                    })
                }
            }
        });

        changeTheme(i18next.language);
        updateLanguage();

    } catch (error) {
        console.error("Language initialization failed:", error);
    }
}


// Switch CSS theme
function changeTheme(language) {
    document.querySelectorAll("[data-lang-css]").forEach(link => {
        link.disabled = link.dataset.langCss !== language;
    });
}


// Update translated text
function updateLanguage() {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = i18next.t(element.dataset.i18n);
    });

    document.documentElement.lang = i18next.language;
}


// Change language
async function changeLanguage(language) {
    if (!["en", "ar"].includes(language)) return;

    await i18next.changeLanguage(language);

    localStorage.setItem("appLanguage", language);

    changeTheme(language);
    updateLanguage();
}


// Start language system
initializeLanguage();
