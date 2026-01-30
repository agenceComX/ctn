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

// CONFIGURATION: Mettre à true pour effectuer la suppression réelle
const EXECUTE_DELETION = false; // ⚠️ CHANGEZ EN true POUR SUPPRIMER RÉELLEMENT

async function cleanFirestoreDuplicates() {
    try {
        console.log('🔥 NETTOYAGE FIRESTORE - SUPPRESSION DES DOUBLONS');
        console.log(`🛡️  Mode: ${EXECUTE_DELETION ? 'SUPPRESSION RÉELLE' : 'SIMULATION SEULEMENT'}\n`);

        // Récupérer tous les produits
        const querySnapshot = await getDocs(collection(db, 'products'));
        const products = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            products.push({
                id: doc.id,
                data: data,
                name: extractValue(data.name),
                category: data.category,
                supplierId: data.supplierId,
                price: data.price
            });
        });

        console.log(`📦 ${products.length} produits récupérés\n`);

        // Grouper par nom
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
        console.log(`- Produits uniques: ${Object.keys(productGroups).length}`);
        console.log(`- Groupes avec doublons: ${duplicateGroups.length}\n`);

        let totalToDelete = 0;

        // Afficher les détails des doublons
        duplicateGroups.forEach(([name, products]) => {
            const duplicatesCount = products.length - 1;
            totalToDelete += duplicatesCount;

            console.log(`📋 "${name}" - ${products.length} exemplaires:`);
            products.forEach((product, index) => {
                const status = index === 0 ? '✅ GARDER' : '🗑️  SUPPRIMER';
                const price = product.price ? JSON.stringify(product.price) : 'N/A';
                console.log(`   ${status} - ID: ${product.id} | Prix: ${price} | Fournisseur: ${product.supplierId}`);
            });
            console.log('');
        });

        console.log(`📊 RÉSUMÉ DE L'OPÉRATION:`);
        console.log(`- Total produits actuels: ${products.length}`);
        console.log(`- Doublons à supprimer: ${totalToDelete}`);
        console.log(`- Produits après nettoyage: ${products.length - totalToDelete}\n`);

        // Exécution ou simulation
        if (!EXECUTE_DELETION) {
            console.log('🛡️  MODE SIMULATION ACTIVÉ');
            console.log('ℹ️  Pour exécuter réellement la suppression:');
            console.log('   1. Changez EXECUTE_DELETION = true dans le script');
            console.log('   2. Relancez le script');
            console.log('\n✨ Simulation terminée. Aucune donnée n\'a été modifiée.');
            return;
        }

        // Suppression réelle
        console.log('🚀 DÉBUT DE LA SUPPRESSION RÉELLE...\n');

        let deletedCount = 0;
        let errorCount = 0;

        for (const [name, products] of duplicateGroups) {
            console.log(`🔄 Nettoyage: "${name}"`);

            // Supprimer tous sauf le premier
            const toDelete = products.slice(1);

            for (const product of toDelete) {
                try {
                    await deleteDoc(doc(db, 'products', product.id));
                    deletedCount++;
                    console.log(`   ✅ Supprimé: ${product.id}`);

                    // Pause pour éviter de surcharger Firestore
                    await new Promise(resolve => setTimeout(resolve, 200));

                } catch (error) {
                    errorCount++;
                    console.error(`   ❌ Erreur: ${product.id} - ${error.message}`);
                }
            }
        }

        console.log('\n🎉 NETTOYAGE TERMINÉ!');
        console.log(`✅ Supprimés: ${deletedCount}`);
        console.log(`❌ Erreurs: ${errorCount}`);
        console.log(`🎯 Économie: ${deletedCount} produits en moins\n`);

        // Vérification finale
        const finalSnapshot = await getDocs(collection(db, 'products'));
        console.log(`📊 Vérification: ${finalSnapshot.size} produits dans la base`);

        if (errorCount === 0) {
            console.log('✨ Mission accomplie! Base de données optimisée.');
        }

    } catch (error) {
        console.error('❌ ERREUR:', error);
    }
}

function extractValue(value) {
    if (value === null || value === undefined) return null;
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return value;

    if (typeof value === 'object') {
        if (value.fr) return value.fr;
        if (value.en) return value.en;
        if (value.zh) return value.zh;
        return JSON.stringify(value);
    }

    return value;
}

// Exécuter le nettoyage
cleanFirestoreDuplicates();
