import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc } from 'firebase/firestore';

// Configuration Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAPg7G0QumifGQmMJGTlToNUrw0epPL4X8",
    authDomain: "chine-ton-usine-2c999.firebaseapp.com",
    projectId: "chine-ton-usine-2c999",
    storageBucket: "chine-ton-usine-2c999.firebasestorage.app",
    messagingSenderId: "528021984213",
    appId: "1:528021984213:web:9d5e249e7c6c2ddcd1635c",
    measurementId: "G-23BQZPXP86"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function cleanDuplicateProducts() {
    try {
        console.log('🔥 DÉBUT DU NETTOYAGE FIRESTORE - SUPPRESSION DES DOUBLONS\n');

        // Récupérer tous les produits
        console.log('📦 Récupération de tous les produits...');
        const querySnapshot = await getDocs(collection(db, 'products'));

        const products = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            products.push({
                id: doc.id,
                data: data,
                name: extractValue(data.name),
                category: data.category,
                supplierId: data.supplierId
            });
        });

        console.log(`✅ ${products.length} produits récupérés\n`);

        // Grouper les produits par nom
        const productGroups = {};
        products.forEach(product => {
            const key = product.name ? product.name.toLowerCase().trim() : 'unnamed';
            if (!productGroups[key]) {
                productGroups[key] = [];
            }
            productGroups[key].push(product);
        });

        // Identifier les doublons
        const duplicateGroups = Object.entries(productGroups).filter(([_, products]) => products.length > 1);

        console.log('🔍 ANALYSE DES DOUBLONS:');
        console.log(`- Groupes de produits uniques: ${Object.keys(productGroups).length}`);
        console.log(`- Groupes avec doublons: ${duplicateGroups.length}`);

        let totalDuplicatesToDelete = 0;

        duplicateGroups.forEach(([name, products]) => {
            const duplicatesCount = products.length - 1; // Garder 1, supprimer le reste
            totalDuplicatesToDelete += duplicatesCount;
            console.log(`  "${name}": ${products.length} produits (${duplicatesCount} à supprimer)`);
        });

        console.log(`\n📊 RÉSUMÉ:`);
        console.log(`- Total produits: ${products.length}`);
        console.log(`- Doublons à supprimer: ${totalDuplicatesToDelete}`);
        console.log(`- Produits finaux après nettoyage: ${products.length - totalDuplicatesToDelete}\n`);

        // Demander confirmation (simulation - dans un vrai cas, vous pourriez ajouter une pause)
        console.log('⚠️  ATTENTION: Cette opération va SUPPRIMER définitivement les doublons de Firestore!');
        console.log('🚀 Début de la suppression des doublons...\n');

        let deletedCount = 0;
        let errors = 0;

        // Supprimer les doublons (garder le premier de chaque groupe)
        for (const [name, products] of duplicateGroups) {
            console.log(`🔄 Traitement: "${name}" (${products.length} produits)`);

            // Garder le premier produit, supprimer les autres
            const productsToDelete = products.slice(1); // Garde index 0, supprime 1+

            console.log(`  ✅ Garder: ${products[0].id}`);

            for (const product of productsToDelete) {
                try {
                    await deleteDoc(doc(db, 'products', product.id));
                    deletedCount++;
                    console.log(`  🗑️  Supprimé: ${product.id}`);

                    // Pause courte pour éviter de surcharger Firestore
                    await new Promise(resolve => setTimeout(resolve, 100));

                } catch (error) {
                    errors++;
                    console.error(`  ❌ Erreur suppression ${product.id}:`, error.message);
                }
            }

            console.log(`  ✅ Groupe "${name}" nettoyé: ${productsToDelete.length} doublons supprimés\n`);
        }

        // Résultats finaux
        console.log('🎉 NETTOYAGE TERMINÉ!\n');
        console.log('📊 RÉSULTATS FINAUX:');
        console.log(`✅ Produits supprimés avec succès: ${deletedCount}`);
        console.log(`❌ Erreurs de suppression: ${errors}`);
        console.log(`🎯 Produits uniques conservés: ${products.length - deletedCount}`);

        if (errors === 0) {
            console.log('\n✨ Nettoyage réussi! Votre base de données Firestore est maintenant optimisée.');
        } else {
            console.log(`\n⚠️  Nettoyage partiellement réussi. ${errors} erreurs rencontrées.`);
        }

        // Vérification finale
        console.log('\n🔍 VÉRIFICATION FINALE...');
        const finalQuerySnapshot = await getDocs(collection(db, 'products'));
        console.log(`📦 Nombre final de produits dans Firestore: ${finalQuerySnapshot.size}`);

    } catch (error) {
        console.error('❌ ERREUR LORS DU NETTOYAGE:', error);
    }
}

// Fonction pour extraire les valeurs des objets Firestore
function extractValue(value) {
    if (value === null || value === undefined) {
        return null;
    }

    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        return value;
    }

    // Si c'est un objet avec des traductions
    if (typeof value === 'object') {
        if (value.fr) return value.fr;
        if (value.en) return value.en;
        if (value.zh) return value.zh;
        return JSON.stringify(value);
    }

    return value;
}

// Fonction de sécurité pour éviter les suppressions accidentelles
function confirmDeletion() {
    console.log('\n⚠️  SÉCURITÉ: Êtes-vous sûr de vouloir supprimer les doublons?');
    console.log('Cette action est IRRÉVERSIBLE!');
    console.log('Pour continuer, modifiez le script et décommentez la ligne d\'exécution.\n');
}

// SÉCURITÉ: Décommenter la ligne suivante pour exécuter le nettoyage
console.log('🛡️  SCRIPT DE NETTOYAGE PRÊT');
console.log('⚠️  Pour des raisons de sécurité, décommentez la ligne suivante pour exécuter:');
console.log('// cleanDuplicateProducts();');
console.log('\nCeci évite les suppressions accidentelles.\n');

// Décommenter cette ligne pour exécuter le nettoyage:
// cleanDuplicateProducts();
