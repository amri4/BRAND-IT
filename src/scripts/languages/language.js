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
    changeTheme(i18next.language);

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
    changeTheme(language);

    localStorage.setItem("appLanguage", language);

    updateLanguage();
}

function changeTheme(language) {
    const files = [
        "homepage",
        "main",
        "menu"
    ];

    document.querySelectorAll("[data-theme]").forEach(el => {
        el.remove();
    });

    files.forEach(file => {
        const link = document.createElement("link");

        link.rel = "stylesheet";
        link.href = `./styles/${language}/${file}.css`;
        link.dataset.theme = language;

        document.head.appendChild(link);
    });
}

initializeLanguage();