const fs = require('fs');
const path = require('path');

// Script pour vérifier les traductions françaises après correction
function checkFrenchTranslations() {
    console.log('🔍 VÉRIFICATION DES TRADUCTIONS FRANÇAISES');
    console.log('='.repeat(50));

    const frPath = path.join(__dirname, 'src', 'locales', 'fr.json');

    try {
        const frContent = JSON.parse(fs.readFileSync(frPath, 'utf8'));

        if (!frContent.translation) {
            console.log('❌ Section translation manquante dans fr.json');
            return;
        }

        // Vérifier les clés spécifiques mentionnées dans l'erreur
        const problemKeys = ['filtres', 'contacter'];
        console.log('🎯 VÉRIFICATION DES CLÉS SPÉCIFIQUES:');

        problemKeys.forEach(key => {
            if (frContent.translation[key]) {
                console.log(`✅ "${key}": "${frContent.translation[key]}"`);
            } else {
                console.log(`❌ "${key}": MANQUANTE`);
            }
        });

        // Vérifier d'autres clés produits importantes
        const productKeys = [
            'catgorie', 'min', 'max', 'vrifi', 'quantit',
            'aucun.produit.trouv', 'effacer.les.filtres',
            'prix.unitaire', 'moq', 'voir.dtails', 'ajouter.au.devis',
            'voir.dtail', 'voir.liste', 'produits.disponibles',
            'unite', 'stock', 'prix.par.unite', 'disponible.en.stock',
            'rupture.stock', 'ajouter.panier', 'commander.maintenant'
        ];

        console.log('\n🛍️ VÉRIFICATION DES CLÉS PRODUITS:');
        let missingKeys = [];
        let foundKeys = 0;

        productKeys.forEach(key => {
            if (frContent.translation[key]) {
                foundKeys++;
                if (foundKeys <= 5) { // Afficher les 5 premières
                    console.log(`✅ "${key}": "${frContent.translation[key]}"`);
                }
            } else {
                missingKeys.push(key);
            }
        });

        if (foundKeys > 5) {
            console.log(`   ... et ${foundKeys - 5} autres clés trouvées`);
        }

        if (missingKeys.length > 0) {
            console.log('\n⚠️ CLÉS MANQUANTES:');
            missingKeys.forEach(key => {
                console.log(`❌ "${key}"`);
            });
        }

        console.log('\n📊 RÉSUMÉ:');
        console.log(`- Clés produits trouvées: ${foundKeys}/${productKeys.length}`);
        console.log(`- Clés manquantes: ${missingKeys.length}`);
        console.log(`- Total des clés: ${Object.keys(frContent.translation).length}`);

        if (missingKeys.length === 0) {
            console.log('\n🎉 Toutes les clés produits sont présentes !');
        } else {
            console.log('\n⚠️ Certaines clés produits sont manquantes');
        }

    } catch (error) {
        console.error('❌ Erreur lors de la vérification:', error.message);
    }
}

// Exécuter la vérification
checkFrenchTranslations();
