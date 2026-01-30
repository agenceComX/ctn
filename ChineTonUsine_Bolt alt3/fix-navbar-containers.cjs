const fs = require('fs');
const path = require('path');

// Clés à ajouter pour la navbar containers
const translations = {
    fr: {
        "containers": "Conteneurs"
    },
    en: {
        "containers": "Containers"
    },
    es: {
        "containers": "Contenedores"
    },
    zh: {
        "containers": "集装箱"
    },
    ar: {
        "containers": "الحاويات"
    },
    pt: {
        "containers": "Contêineres"
    },
    nl: {
        "containers": "Containers"
    }
};

// Langues supportées
const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];

console.log('🔧 Ajout de la clé navbar containers...\n');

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
            if (!data[key]) {
                console.log(`📝 ${lang}.json: ajout de "${key}" = "${langTranslations[key]}"`);
                data[key] = langTranslations[key];
                updated = true;
            } else if (data[key] !== langTranslations[key]) {
                console.log(`📝 ${lang}.json: mise à jour de "${key}" = "${langTranslations[key]}"`);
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

console.log('🎉 Ajout terminé !');
