const fs = require('fs');

// Fonction pour nettoyer un fichier JSON et éliminer les doublons
function cleanJsonFile(filePath) {
    try {
        console.log(`\n🧹 Nettoyage de ${filePath}...`);

        // Lire le fichier
        const content = fs.readFileSync(filePath, 'utf-8');
        const data = JSON.parse(content);

        // Vérifier la structure
        if (!data.translation) {
            console.log(`❌ Structure invalide dans ${filePath}`);
            return false;
        }

        // Compter les clés avant
        const keysBefore = Object.keys(data.translation).length;

        // Recréer l'objet pour éliminer les doublons (JavaScript garde la dernière valeur)
        const cleanedTranslation = { ...data.translation };
        const keysAfter = Object.keys(cleanedTranslation).length;

        // Sauvegarder le fichier nettoyé
        const cleanedData = {
            translation: cleanedTranslation
        };

        fs.writeFileSync(filePath, JSON.stringify(cleanedData, null, 2), 'utf-8');

        if (keysBefore !== keysAfter) {
            console.log(`⚠️  ${keysBefore - keysAfter} doublons supprimés`);
        }
        console.log(`✅ ${filePath} nettoyé: ${keysAfter} clés`);

        return true;

    } catch (error) {
        console.error(`❌ Erreur pour ${filePath}:`, error.message);
        return false;
    }
}

// Nettoyer tous les fichiers de traduction
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
const filesToClean = languages.map(lang => `src/locales/${lang}.json`);

console.log('🚀 NETTOYAGE DES FICHIERS DE TRADUCTION');
console.log('=====================================');

let allSuccess = true;
filesToClean.forEach(filePath => {
    const success = cleanJsonFile(filePath);
    allSuccess = allSuccess && success;
});

if (allSuccess) {
    console.log('\n✅ Tous les fichiers ont été nettoyés avec succès !');
    console.log('\n🔄 Actions recommandées:');
    console.log('1. Redémarrez le serveur de développement');
    console.log('2. Videz le cache du navigateur (Ctrl+Shift+R)');
    console.log('3. Vérifiez que les erreurs de traduction ont disparu');
} else {
    console.log('\n❌ Certains fichiers n\'ont pas pu être nettoyés');
}
