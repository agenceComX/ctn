const fs = require('fs');
const path = require('path');

// Clés à vérifier
const keysToCheck = [
    'containers', // navbar
    'containers.title' // page title
];

// Langues supportées
const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];

console.log('🔍 Vérification des clés containers navbar et title...\n');

let allKeysPresent = true;

languages.forEach(lang => {
    const filePath = path.join('src', 'locales', `${lang}.json`);

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(content);

        console.log(`📋 ${lang}.json:`);

        keysToCheck.forEach(key => {
            if (data[key]) {
                console.log(`  ✅ "${key}": "${data[key]}"`);
            } else {
                console.log(`  ❌ "${key}": MANQUANT`);
                allKeysPresent = false;
            }
        });

        console.log('');

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
        allKeysPresent = false;
    }
});

if (allKeysPresent) {
    console.log('🎉 Toutes les clés containers sont présentes dans tous les fichiers de langue !');
} else {
    console.log('⚠️  Il manque encore des clés containers dans certains fichiers.');
}
