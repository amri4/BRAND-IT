const resources = {
    en: {
        translation: await fetch("./scripts/languages/en.json").then(r => r.json())
    },
    ar: {
        translation: await fetch("./scripts/languages/ar.json").then(r => r.json())
    }
};