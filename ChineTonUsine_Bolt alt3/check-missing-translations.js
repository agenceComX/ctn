const fs = require('fs');
const path = require('path');

// Charger les fichiers de traduction
const loadTranslations = (lang) => {
    const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(content);
    } catch (error) {
        console.error(`Erreur lors du chargement de ${lang}.json:`, error.message);
        return null;
    }
};

// Extraire toutes les clés d'un objet de traduction
const extractKeys = (obj, prefix = '') => {
    const keys = [];
    for (const [key, value] of Object.entries(obj)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (typeof value === 'object' && value !== null) {
            keys.push(...extractKeys(value, fullKey));
        } else {
            keys.push(fullKey);
        }
    }
    return keys;
};

// Trouver toutes les clés de traduction utilisées dans les fichiers source
const findUsedKeys = () => {
    const usedKeys = new Set();
    const sourceDir = path.join(__dirname, 'src');

    const scanFile = (filePath) => {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            // Chercher les patterns t('key') et t("key")
            const matches = content.match(/t\(['"]([^'"]+)['"]\)/g);
            if (matches) {
                matches.forEach(match => {
                    const key = match.match(/t\(['"]([^'"]+)['"]\)/)[1];
                    usedKeys.add(key);
                });
            }
        } catch (error) {
            // Ignorer les erreurs de lecture de fichier
        }
    };

    const scanDirectory = (dir) => {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);
            if (stat.isDirectory()) {
                scanDirectory(filePath);
            } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
                scanFile(filePath);
            }
        });
    };

    scanDirectory(sourceDir);
    return Array.from(usedKeys);
};

console.log('🔍 Vérification des traductions manquantes...\n');

// Charger toutes les langues
const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
const translations = {};
languages.forEach(lang => {
    translations[lang] = loadTranslations(lang);
});

// Extraire les clés du français (langue de référence)
const frenchKeys = translations.fr ? extractKeys(translations.fr.translation) : [];
console.log(`📊 Clés trouvées en français: ${frenchKeys.length}`);

// Trouver les clés utilisées dans le code
const usedKeys = findUsedKeys();
console.log(`📊 Clés utilisées dans le code: ${usedKeys.length}\n`);

// Vérifier les clés manquantes pour chaque langue
languages.forEach(lang => {
    if (!translations[lang]) {
        console.log(`❌ ${lang.toUpperCase()}: Fichier de traduction non trouvé`);
        return;
    }

    const langKeys = extractKeys(translations[lang].translation);
    const missingKeys = usedKeys.filter(key => !langKeys.includes(key));

    if (missingKeys.length > 0) {
        console.log(`⚠️  ${lang.toUpperCase()}: ${missingKeys.length} clés manquantes`);
        missingKeys.forEach(key => console.log(`   - ${key}`));
    } else {
        console.log(`✅ ${lang.toUpperCase()}: Toutes les clés sont présentes`);
    }
    console.log('');
});

// Vérifier les clés orphelines (définies mais non utilisées)
const orphanKeys = frenchKeys.filter(key => !usedKeys.includes(key));
if (orphanKeys.length > 0) {
    console.log(`🗑️  Clés orphelines (définies mais non utilisées): ${orphanKeys.length}`);
    orphanKeys.slice(0, 10).forEach(key => console.log(`   - ${key}`));
    if (orphanKeys.length > 10) {
        console.log(`   ... et ${orphanKeys.length - 10} autres`);
    }
}

console.log('\n✨ Vérification terminée!');
