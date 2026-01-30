const fs = require('fs');
const path = require('path');

// Liste complète des clés de traduction utilisées dans les pages produits
const requiredProductKeys = [
    'erreur',
    'ressayer',
    'filtres',
    'catgorie',
    'min',
    'max',
    'vrifi',
    'quantit',
    'total',
    'contacter',
    'aucun.produit.trouv',
    'effacer.les.filtres',
    'prix.unitaire',
    'moq',
    'voir.dtails',
    'ajouter.au.devis',
    'voir.dtail',
    'voir.liste',
    'produits.disponibles',
    'unite',
    'stock',
    'prix.par.unite',
    'disponible.en.stock',
    'rupture.stock',
    'ajouter.panier',
    'commander.maintenant'
];

function checkProductsTranslations() {
    const localesDir = path.join(__dirname, 'src', 'locales');
    const languages = ['ar', 'zh', 'pt', 'nl'];

    console.log('🔍 Vérification des traductions pour la page produits...\n');

    languages.forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);

                console.log(`📋 Langue: ${lang.toUpperCase()}`);

                const missingKeys = [];
                const presentKeys = [];

                requiredProductKeys.forEach(key => {
                    if (data.translation && data.translation[key]) {
                        presentKeys.push(key);
                    } else {
                        missingKeys.push(key);
                    }
                });

                console.log(`✅ Clés présentes: ${presentKeys.length}/${requiredProductKeys.length}`);

                if (missingKeys.length > 0) {
                    console.log(`❌ Clés manquantes: ${missingKeys.join(', ')}`);
                } else {
                    console.log(`🎉 Toutes les traductions sont présentes !`);
                }

                // Afficher quelques exemples de traductions
                console.log('📝 Exemples de traductions:');
                ['filtres', 'ajouter.au.devis', 'voir.dtails'].forEach(key => {
                    if (data.translation && data.translation[key]) {
                        console.log(`   ${key}: "${data.translation[key]}"`);
                    }
                });

                console.log('---\n');

            } catch (error) {
                console.error(`❌ Erreur lors de la lecture de ${lang}.json:`, error);
            }
        } else {
            console.log(`⚠️ Fichier ${lang}.json non trouvé`);
        }
    });

    console.log('🏁 Vérification terminée !');
}

checkProductsTranslations();
