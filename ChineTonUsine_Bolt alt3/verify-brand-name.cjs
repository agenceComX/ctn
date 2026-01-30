const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

function verifyBrandName() {
    const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
    const correctBrandName = "Chine ton usine";

    console.log('🔍 Vérification du nom de marque dans toutes les langues...\n');

    let allCorrect = true;

    languages.forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const brandValue = data.translation["chine.ton.usine"];

            if (brandValue === correctBrandName) {
                console.log(`✅ ${lang.toUpperCase()}: "${brandValue}" ✓`);
            } else {
                console.log(`❌ ${lang.toUpperCase()}: "${brandValue}" (incorrect)`);
                allCorrect = false;
            }
        } else {
            console.log(`❌ Fichier ${lang}.json non trouvé`);
            allCorrect = false;
        }
    });

    console.log('\n' + '='.repeat(50));
    if (allCorrect) {
        console.log('🎉 Parfait ! Le nom de marque "Chine ton usine" est identique dans toutes les langues.');
    } else {
        console.log('⚠️  Il y a des incohérences dans le nom de marque.');
    }
}

verifyBrandName();
