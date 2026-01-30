const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

function verifyTrustPhrase() {
    const languages = ['fr', 'en', 'es'];

    console.log('🔍 Vérification de la phrase de confiance dans les langues principales...\n');

    languages.forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const phrase = data.translation["rejoignez.milliers.entreprises.confiance"];

            console.log(`🌍 ${lang.toUpperCase()}:`);
            console.log(`   "${phrase}"`);
            console.log('');
        }
    });
}

verifyTrustPhrase();
