const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Clés de traduction importantes pour cette section
const keysToCheck = [
    'pret.commencer',
    'rejoignez.milliers.entreprises.confiance',
    'crer.un.compte',
    'se.connecter'
];

function verifyCallToActionTranslations() {
    const languages = ['fr', 'en', 'es'];

    console.log('🔍 Vérification des traductions de la section Call-to-Action...\n');

    languages.forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            console.log(`🌍 ${lang.toUpperCase()}:`);

            keysToCheck.forEach(key => {
                if (data.translation[key]) {
                    console.log(`   ✅ ${key}: "${data.translation[key]}"`);
                } else {
                    console.log(`   ❌ ${key}: MANQUANT`);
                }
            });
            console.log('');
        }
    });

    console.log('📝 Cette section devrait maintenant afficher :');
    console.log('   🇫🇷 FR: "Prêt à Commencer ?" + "Rejoignez des milliers..." + boutons FR');
    console.log('   🇬🇧 EN: "Ready to Start?" + "Join thousands..." + boutons EN');
    console.log('   🇪🇸 ES: "¿Listo para Comenzar?" + "Únete a miles..." + boutons ES');
}

verifyCallToActionTranslations();
