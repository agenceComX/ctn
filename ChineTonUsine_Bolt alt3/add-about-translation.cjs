const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Traduction manquante pour "À propos"
const aboutTranslation = {
    "a.propos": {
        fr: "À propos",
        en: "About",
        es: "Acerca de",
        ar: "حول",
        zh: "关于",
        pt: "Sobre",
        nl: "Over ons"
    }
};

// Fonction pour ajouter la traduction à un fichier
function addAboutTranslation(filePath, language) {
    try {
        // Lire le fichier existant
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let modified = false;

        // Ajouter la traduction "à propos" si elle n'existe pas
        if (!data.translation["a.propos"]) {
            data.translation["a.propos"] = aboutTranslation["a.propos"][language];
            modified = true;
            console.log(`✅ Ajouté ${language}: a.propos = "${aboutTranslation["a.propos"][language]}"`);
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

console.log('🚀 Ajout de la traduction "À propos"...\n');

languages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        console.log(`\n📂 Traitement de ${lang}.json:`);
        const modified = addAboutTranslation(filePath, lang);
        if (modified) totalModifications++;
    } else {
        console.log(`⚠️  Fichier non trouvé: ${lang}.json`);
    }
});

console.log(`\n✨ Terminé! ${totalModifications} fichiers modifiés.`);
