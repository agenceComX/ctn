const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Traductions pour "Ready to Start?" / "Prêt à Commencer ?"
const readyToStartTranslations = {
    "pret.commencer": {
        fr: "Prêt à Commencer ?",
        en: "Ready to Start?",
        es: "¿Listo para Comenzar?",
        ar: "هل أنت مستعد للبدء؟",
        zh: "准备开始了吗？",
        pt: "Pronto para Começar?",
        nl: "Klaar om te Beginnen?"
    }
};

// Fonction pour corriger/ajouter la traduction dans un fichier
function fixReadyToStartTranslation(filePath, language) {
    try {
        // Lire le fichier existant
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let modified = false;

        // Corriger/ajouter "pret.commencer"
        const key = "pret.commencer";
        const correctValue = readyToStartTranslations[key][language];

        if (!data.translation[key]) {
            data.translation[key] = correctValue;
            modified = true;
            console.log(`✅ Ajouté ${language}: ${key} = "${correctValue}"`);
        } else if (data.translation[key] !== correctValue) {
            data.translation[key] = correctValue;
            modified = true;
            console.log(`🔄 Corrigé ${language}: ${key} = "${correctValue}"`);
        } else {
            console.log(`✅ ${language}: ${key} déjà correct = "${correctValue}"`);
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

console.log('🚀 Correction des traductions "Ready to Start?" / "Prêt à Commencer ?"...\n');

languages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        console.log(`\n📂 Traitement de ${lang}.json:`);
        const modified = fixReadyToStartTranslation(filePath, lang);
        if (modified) totalModifications++;
    } else {
        console.log(`⚠️  Fichier non trouvé: ${lang}.json`);
    }
});

console.log(`\n✨ Terminé! ${totalModifications} fichiers modifiés.`);
console.log('\n📋 Traductions "Ready to Start?" / "Prêt à Commencer ?" vérifiées/corrigées.');
