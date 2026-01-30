const fs = require('fs');
const path = require('path');

// Clés à corriger avec les bonnes traductions
const translations = {
    fr: {
        "containers.title": "Liste des Conteneurs"
    },
    en: {
        "containers.title": "Containers List"
    },
    es: {
        "containers.title": "Lista de Contenedores"
    },
    zh: {
        "containers.title": "集装箱列表"
    },
    ar: {
        "containers.title": "قائمة الحاويات"
    },
    pt: {
        "containers.title": "Lista de Contêineres"
    },
    nl: {
        "containers.title": "Container Lijst"
    }
};

// Langues supportées
const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];

console.log('🔧 Correction du titre des conteneurs...\n');

languages.forEach(lang => {
    const filePath = path.join('src', 'locales', `${lang}.json`);

    try {
        // Lire le fichier existant
        const content = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(content);

        // Mettre à jour les traductions
        const langTranslations = translations[lang];
        let updated = false;

        Object.keys(langTranslations).forEach(key => {
            if (data[key] !== langTranslations[key]) {
                console.log(`📝 ${lang}.json: "${key}" = "${langTranslations[key]}"`);
                data[key] = langTranslations[key];
                updated = true;
            }
        });

        if (updated) {
            // Écrire le fichier mis à jour
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
            console.log(`✅ ${lang}.json mis à jour\n`);
        } else {
            console.log(`ℹ️  ${lang}.json déjà à jour\n`);
        }

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

console.log('🎉 Correction terminée !');
