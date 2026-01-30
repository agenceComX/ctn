const fs = require('fs');
const path = require('path');

// Charger les traductions de l'ancien système
const oldContextPath = path.join(__dirname, 'src/context/LanguageContext.old.tsx');
const oldContextContent = fs.readFileSync(oldContextPath, 'utf8');

// Extraire les traductions avec une regex
const translationsMatch = oldContextContent.match(/const translations: Record<UserLanguage, Record<string, string>> = \{([\s\S]*?)\};/);

if (!translationsMatch) {
    console.error('Impossible de trouver les traductions dans l\'ancien contexte');
    process.exit(1);
}

// Fonction pour extraire les traductions d'une langue
function extractLanguageTranslations(content, language) {
    const regex = new RegExp(`"${language}": \\{([\\s\\S]*?)\\}`);
    const match = content.match(regex);

    if (!match) {
        console.warn(`Langue ${language} non trouvée`);
        return {};
    }

    const translationsStr = match[1];
    const translations = {};

    // Parser les lignes de traductions
    const lines = translationsStr.split('\n');
    for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('"') && trimmed.includes(': "')) {
            const [key, ...valueParts] = trimmed.split(': "');
            const keyClean = key.replace(/"/g, '');
            const valueClean = valueParts.join(': "').replace(/",?$/, '').replace(/"$/, '');

            if (keyClean && valueClean) {
                translations[keyClean] = valueClean;
            }
        }
    }

    return translations;
}

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

// Migrer chaque langue
for (const lang of languages) {
    const translations = extractLanguageTranslations(translationsMatch[1], lang);

    // Charger le fichier existant
    const filePath = path.join(__dirname, `src/locales/${lang}.json`);
    let existingTranslations = {};

    try {
        existingTranslations = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
        console.warn(`Impossible de charger ${filePath}, création d'un nouveau fichier`);
    }

    // Fusionner les traductions (garder celles existantes en priorité)
    const mergedTranslations = {
        translation: {
            ...translations,
            ...existingTranslations.translation
        }
    };

    // Écrire le fichier mis à jour
    fs.writeFileSync(filePath, JSON.stringify(mergedTranslations, null, 2), 'utf8');
    console.log(`✅ Fichier ${lang}.json mis à jour avec ${Object.keys(translations).length} traductions`);
}

console.log('✅ Migration des traductions terminée !');
