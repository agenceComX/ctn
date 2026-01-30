const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Le nom de la marque reste le même dans toutes les langues
const brandName = "Chine ton usine";

// Fonction pour corriger les clés liées au nom de marque
function fixBrandKeys(filePath, language) {
    try {
        // Lire le fichier existant
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let modified = false;

        // Corriger "chinetonusine" (sans points) pour qu'elle soit identique partout
        if (data.translation["chinetonusine"] && data.translation["chinetonusine"] !== brandName) {
            data.translation["chinetonusine"] = brandName;
            modified = true;
            console.log(`🔄 Corrigé ${language}: chinetonusine = "${brandName}"`);
        } else if (data.translation["chinetonusine"] === brandName) {
            console.log(`✅ ${language}: chinetonusine déjà correct = "${brandName}"`);
        }

        // Vérifier que "chine.ton.usine" est aussi correct
        if (data.translation["chine.ton.usine"] && data.translation["chine.ton.usine"] !== brandName) {
            data.translation["chine.ton.usine"] = brandName;
            modified = true;
            console.log(`🔄 Corrigé ${language}: chine.ton.usine = "${brandName}"`);
        } else if (data.translation["chine.ton.usine"] === brandName) {
            console.log(`✅ ${language}: chine.ton.usine déjà correct = "${brandName}"`);
        }

        if (modified) {
            // Sauvegarder avec indentation propre
            fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
            console.log(`📝 Fichier mis à jour: ${path.basename(filePath)}`);
        }

        return modified;
    } catch (error) {
        console.error(`❌ Erreur lors du traitement de ${filePath}:`, error.message);
        return false;
    }
}

// Traiter tous les fichiers de traduction
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
let totalModifications = 0;

console.log('🏷️  Correction de TOUTES les clés du nom de marque "Chine ton usine"...\n');

languages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        console.log(`\n📂 Traitement de ${lang}.json:`);
        const modified = fixBrandKeys(filePath, lang);
        if (modified) totalModifications++;
    } else {
        console.log(`⚠️  Fichier non trouvé: ${lang}.json`);
    }
});

console.log(`\n✨ Terminé! ${totalModifications} fichiers modifiés.`);
console.log('\n🏷️  Les clés "chinetonusine" et "chine.ton.usine" sont maintenant identiques dans toutes les langues.');
