const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Clés importantes à vérifier
const keysToCheck = [
    'chine.ton.usine',
    'crer.un.compte',
    'se.connecter',
    'a.propos',
    'carrires',
    'actualits',
    'solutions',
    'sourcing',
    'qualit',
    'logistique',
    'ressources',
    'centre.d.aide',
    'blog',
    'guides',
    'lgal',
    'confidentialit',
    'conditions',
    'cookies',
    'contact',
    'nous.contacter',
    'email',
    'tlphone',
    'copyright'
];

function verifyTranslations() {
    const languages = ['fr', 'en', 'es'];

    console.log('🔍 Vérification des traductions du footer et des boutons de login...\n');

    languages.forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            console.log(`📂 ${lang.toUpperCase()}:`);

            let allPresent = true;
            keysToCheck.forEach(key => {
                if (data.translation[key]) {
                    console.log(`  ✅ ${key}: "${data.translation[key]}"`);
                } else {
                    console.log(`  ❌ ${key}: MANQUANT`);
                    allPresent = false;
                }
            });

            if (allPresent) {
                console.log(`  🎉 Toutes les clés sont présentes!\n`);
            } else {
                console.log(`  ⚠️  Des clés manquent!\n`);
            }
        } else {
            console.log(`❌ Fichier ${lang}.json non trouvé\n`);
        }
    });
}

verifyTranslations();
