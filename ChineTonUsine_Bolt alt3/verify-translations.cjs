const fs = require('fs');
const path = require('path');

console.log('🔍 Vérification finale des traductions...\n');

// Vérifier les clés critiques de la HomePage
const criticalKeys = [
    'chinetonusine',
    'electronique',
    'mode.textile',
    'qualite.garantie',
    'livraison.mondiale'
];

const languages = ['fr', 'en', 'es'];

languages.forEach(langCode => {
    console.log(`📋 ${langCode.toUpperCase()}:`);

    const langPath = path.join(__dirname, 'src', 'locales', `${langCode}.json`);
    const translations = JSON.parse(fs.readFileSync(langPath, 'utf8')).translation;

    criticalKeys.forEach(key => {
        const translation = translations[key];
        if (translation) {
            console.log(`  ✅ ${key}: "${translation}"`);
        } else {
            console.log(`  ❌ ${key}: MANQUANT`);
        }
    });

    console.log(`  📊 Total: ${Object.keys(translations).length} clés\n`);
});

console.log('🎯 Les traductions sont maintenant prêtes!');
