const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Fonction pour corriger la clé chinetonusine
function fixChinetonusineKey() {
    const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
    const correctBrandName = "Chine ton usine";
    let totalModified = 0;

    console.log('🏷️  Correction de la clé "chinetonusine" dans toutes les langues...\n');

    languages.forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

            if (data.translation["chinetonusine"] && data.translation["chinetonusine"] !== correctBrandName) {
                data.translation["chinetonusine"] = correctBrandName;
                fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
                totalModified++;
                console.log(`🔄 Corrigé ${lang.toUpperCase()}: chinetonusine = "${correctBrandName}"`);
            } else if (data.translation["chinetonusine"] === correctBrandName) {
                console.log(`✅ ${lang.toUpperCase()}: chinetonusine déjà correct = "${correctBrandName}"`);
            }
        }
    });

    console.log(`\n✨ Terminé! ${totalModified} fichiers modifiés.`);
    console.log('🏷️  La clé "chinetonusine" est maintenant identique dans toutes les langues.');
}

fixChinetonusineKey();
