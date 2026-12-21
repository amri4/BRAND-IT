async function initializeLanguage() {
    const savedLanguage = localStorage.getItem("appLanguage") || "en";

    await i18next.init({
        lng: savedLanguage,
        fallbackLng: "en",
        resources: {
            en: {
                translation: await fetch("./scripts/languages/en.json").then(r => r.json())
            },
            ar: {
                translation: await fetch("./scripts/languages/ar.json").then(r => r.json())
            }
        }
    });

    updateLanguage();
}

function updateLanguage() {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = i18next.t(element.dataset.i18n);
    });

    document.documentElement.lang = i18next.language;
    document.documentElement.lang = i18next.language;
    document.documentElement.dir = i18next.language === "ar" ? "rtl" : "ltr";
    
    document.body.style.textAlign =
        i18next.language === "ar" ? "right" : "left";}

async function changeLanguage(language) {
    await i18next.changeLanguage(language);

    localStorage.setItem("appLanguage", language);

    updateLanguage();
}

initializeLanguage();