const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Nouvelle traduction pour la phrase
const newTranslation = {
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

// Fonction pour ajouter la traduction à un fichier
function addTranslationToFile(filePath, language) {
    try {
        // Lire le fichier existant
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let modified = false;

        // Ajouter la nouvelle traduction
        const key = "rejoignez.milliers.entreprises.confiance";
        if (!data.translation[key]) {
            data.translation[key] = newTranslation[key][language];
            modified = true;
            console.log(`✅ Ajouté ${language}: ${key} = "${newTranslation[key][language]}"`);
        } else {
            console.log(`ℹ️  ${language}: ${key} existe déjà = "${data.translation[key]}"`);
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

console.log('🌍 Ajout de la traduction "Rejoignez des milliers d\'entreprises qui nous font confiance"...\n');

languages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        console.log(`\n📂 Traitement de ${lang}.json:`);
        const modified = addTranslationToFile(filePath, lang);
        if (modified) totalModifications++;
    } else {
        console.log(`⚠️  Fichier non trouvé: ${lang}.json`);
    }
});

console.log(`\n✨ Terminé! ${totalModifications} fichiers modifiés.`);
console.log('\n📋 Nouvelle clé de traduction ajoutée:');
console.log('🔑 "rejoignez.milliers.entreprises.confiance"');
console.log('\n🌍 Traductions disponibles:');
Object.keys(newTranslation["rejoignez.milliers.entreprises.confiance"]).forEach(lang => {
    console.log(`  ${lang.toUpperCase()}: "${newTranslation["rejoignez.milliers.entreprises.confiance"][lang]}"`);
});
