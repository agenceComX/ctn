const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Correction de la traduction avec la bonne apostrophe
const correctedTranslation = {
    "rejoignez.milliers.entreprises.confiance": {
        fr: "Rejoignez des milliers d'entreprises qui nous font confiance",
        en: "Join thousands of companies who trust us",
        es: "Únete a miles de empresas que confían en nosotros",
        ar: "انضم إلى آلاف الشركات التي تثق بنا",
        zh: "加入信任我们的数千家企业",
        pt: "Junte-se a milhares de empresas que confiam em nós",
        nl: "Sluit je aan bij duizenden bedrijven die ons vertrouwen"
    }
};

// Fonction pour corriger la traduction dans un fichier
function correctTranslationInFile(filePath, language) {
    try {
        // Lire le fichier existant
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let modified = false;

        // Corriger la traduction
        const key = "rejoignez.milliers.entreprises.confiance";
        const correctValue = correctedTranslation[key][language];

        if (data.translation[key] && data.translation[key] !== correctValue) {
            data.translation[key] = correctValue;
            modified = true;
            console.log(`🔄 Corrigé ${language}: ${key} = "${correctValue}"`);
        } else if (!data.translation[key]) {
            data.translation[key] = correctValue;
            modified = true;
            console.log(`✅ Ajouté ${language}: ${key} = "${correctValue}"`);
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

console.log('✏️  Correction de la phrase "Rejoignez des milliers d\'entreprises qui nous font confiance"...\n');

languages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        console.log(`\n📂 Traitement de ${lang}.json:`);
        const modified = correctTranslationInFile(filePath, lang);
        if (modified) totalModifications++;
    } else {
        console.log(`⚠️  Fichier non trouvé: ${lang}.json`);
    }
});

console.log(`\n✨ Terminé! ${totalModifications} fichiers modifiés.`);
console.log('\n📝 Phrase corrigée avec la bonne ponctuation.');
