const fs = require('fs');
const path = require('path');

// Liste complète des clés de traduction pour la page produits
const requiredProductKeys = [
    'erreur', 'ressayer', 'filtres', 'catgorie', 'min', 'max',
    'vrifi', 'quantit', 'total', 'contacter',
    'aucun.produit.trouv', 'effacer.les.filtres', 'prix.unitaire', 'moq',
    'voir.dtails', 'ajouter.au.devis', 'voir.dtail', 'voir.liste',
    'produits.disponibles', 'unite', 'stock', 'prix.par.unite',
    'disponible.en.stock', 'rupture.stock', 'ajouter.panier', 'commander.maintenant',
    'categories.toutes', 'categories.electronique', 'categories.mode',
    'categories.bagagerie', 'categories.maison', 'categories.accessoires',
    'produits.b2b', 'produits.disponibles.firebase', 'id.firebase'
];

function checkAllLanguagesTranslations() {
    const localesDir = path.join(__dirname, 'src', 'locales');
    const languages = {
        fr: 'Français',
        en: 'Anglais',
        es: 'Espagnol',
        ar: 'Arabe',
        zh: 'Chinois',
        pt: 'Portugais',
        nl: 'Néerlandais'
    };

    console.log('🌍 VÉRIFICATION COMPLÈTE - TRADUCTIONS PAGE PRODUITS 🌍\n');
    console.log('====================================================\n');

    let allLanguagesComplete = true;

    Object.keys(languages).forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);

                console.log(`📋 ${languages[lang]} (${lang.toUpperCase()})`);
                console.log('='.repeat(35));

                let foundTranslations = 0;
                const missingKeys = [];

                requiredProductKeys.forEach(key => {
                    if (data.translation && data.translation[key]) {
                        foundTranslations++;
                    } else {
                        missingKeys.push(key);
                    }
                });

                const percentage = Math.round((foundTranslations / requiredProductKeys.length) * 100);
                console.log(`📊 Couverture: ${foundTranslations}/${requiredProductKeys.length} (${percentage}%)`);

                if (missingKeys.length > 0) {
                    console.log(`❌ Clés manquantes: ${missingKeys.slice(0, 5).join(', ')}${missingKeys.length > 5 ? '...' : ''}`);
                    allLanguagesComplete = false;
                } else {
                    console.log('✅ Toutes les clés sont présentes !');
                }

                // Afficher quelques traductions clés
                const keyTranslations = ['filtres', 'contacter', 'ajouter.au.devis'];
                console.log('\n🔑 Traductions clés:');
                keyTranslations.forEach(key => {
                    if (data.translation && data.translation[key]) {
                        console.log(`   ${key}: "${data.translation[key]}"`);
                    } else {
                        console.log(`   ${key}: ❌ MANQUANTE`);
                    }
                });

                console.log('\n' + '-'.repeat(50) + '\n');

            } catch (error) {
                console.error(`❌ Erreur lecture ${lang}.json:`, error);
                allLanguagesComplete = false;
            }
        } else {
            console.log(`⚠️ Fichier ${lang}.json non trouvé\n`);
            allLanguagesComplete = false;
        }
    });

    console.log('🎯 STATUT FINAL:');
    if (allLanguagesComplete) {
        console.log('✅ TOUTES LES LANGUES SONT COMPLÈTES !');
        console.log('🚀 La page /products fonctionne dans toutes les langues !');
    } else {
        console.log('⚠️ Certaines traductions sont encore manquantes.');
        console.log('🔧 Utilisez les scripts individuels pour compléter.');
    }
}

checkAllLanguagesTranslations();
