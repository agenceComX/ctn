const fs = require('fs');
const path = require('path');

// Clés critiques pour les conteneurs vues dans la capture
const containerKeys = [
    'containers.status',
    'Containers.Status.Active',
    'Containers.Status.Closed',
    'containers.capacity',
    'containers.availableMessage',
    'containers.closedMessage',
    'containers.departure',
    'containers.arrival',
    'containers.estimatedDeparture',
    'preorder.button',
    'containers.reserveSpace',
    'containers.loading',
    'containers.error',
    'containers.almostFullMessage'
];

const checkContainerKeys = () => {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];

    console.log('🔍 Vérification des clés de traduction pour les conteneurs...\n');

    let allLanguagesComplete = true;

    languages.forEach(lang => {
        console.log(`📁 ${lang.toUpperCase()}:`);

        try {
            const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
            const content = fs.readFileSync(filePath, 'utf8');
            const translations = JSON.parse(content);

            const missingKeys = [];
            const presentKeys = [];

            containerKeys.forEach(key => {
                if (translations.translation[key]) {
                    presentKeys.push(key);
                } else {
                    missingKeys.push(key);
                    allLanguagesComplete = false;
                }
            });

            console.log(`  ✅ Clés présentes: ${presentKeys.length}/${containerKeys.length}`);

            if (missingKeys.length > 0) {
                console.log(`  ⚠️  Clés manquantes (${missingKeys.length}):`);
                missingKeys.forEach(key => console.log(`    - ${key}`));
            } else {
                console.log(`  🎉 Toutes les clés conteneurs sont présentes !`);
            }

        } catch (error) {
            console.log(`  ❌ Erreur: ${error.message}`);
            allLanguagesComplete = false;
        }

        console.log('');
    });

    if (allLanguagesComplete) {
        console.log('🎊 SUCCÈS: Toutes les clés de la page conteneurs sont maintenant disponibles dans toutes les langues !');
    } else {
        console.log('⚠️  Des clés manquent encore dans certaines langues.');
    }
};

checkContainerKeys();
