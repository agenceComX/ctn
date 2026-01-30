const fs = require('fs');
const path = require('path');

// Traductions pour la clé "total" manquante
const totalTranslations = {
    en: "total",
    ar: "المجموع",
    zh: "总计",
    pt: "total",
    nl: "totaal"
};

function fixTotalTranslations() {
    const localesDir = path.join(__dirname, 'src', 'locales');

    Object.keys(totalTranslations).forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);

                // S'assurer que la section translation existe
                if (!data.translation) {
                    data.translation = {};
                }

                // Ajouter "total" dans la section translation si elle n'y est pas
                if (!data.translation.total) {
                    data.translation.total = totalTranslations[lang];
                    console.log(`✅ Clé "total" ajoutée dans translation pour ${lang}.json`);
                } else {
                    console.log(`ℹ️ Clé "total" déjà présente dans translation pour ${lang}.json`);
                }

                // Écrire le fichier mis à jour
                fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');

            } catch (error) {
                console.error(`❌ Erreur lors de la correction de ${lang}.json:`, error);
            }
        } else {
            console.log(`⚠️ Fichier ${lang}.json non trouvé`);
        }
    });
}

console.log('🔧 Correction de la clé "total" dans la section translation...');
fixTotalTranslations();
console.log('✅ Corrections terminées !');
