import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc } from 'firebase/firestore';

// Configuration de sécurité
const EXECUTE_DELETION = true; // ✅ Exécution réelle activée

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

async function cleanFirestoreDuplicates() {
    console.log('🔥 NETTOYAGE FIRESTORE - SUPPRESSION DES DOUBLONS');
    console.log(EXECUTE_DELETION ? '🚨 MODE: EXÉCUTION RÉELLE' : '🛡️  Mode: SIMULATION SEULEMENT');

    try {
        // Récupérer tous les produits
        const snapshot = await getDocs(collection(db, 'products'));
        const products = [];

        snapshot.forEach(doc => {
            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        console.log(`📦 ${products.length} produits récupérés`);

        // Grouper par clé unique (nom + catégorie + prix + supplier)
        const productGroups = {};

        products.forEach(product => {
            // Extraire le nom français
            let productName = 'produit_sans_nom';
            if (product.name && typeof product.name === 'object' && product.name.fr) {
                productName = product.name.fr.toLowerCase();
            } else if (typeof product.name === 'string') {
                productName = product.name.toLowerCase();
            }

            // Créer une clé unique basée sur les propriétés importantes
            const key = `${productName}-${product.category || ''}-${JSON.stringify(product.price || {})}-${product.supplierId || ''}`;

            if (!productGroups[key]) {
                productGroups[key] = [];
            }
            productGroups[key].push(product);
        });

        console.log('🔍 ANALYSE DES DOUBLONS:');
        const uniqueProducts = Object.keys(productGroups).length;
        const duplicateGroups = Object.values(productGroups).filter(group => group.length > 1);

        console.log(`- Produits uniques: ${uniqueProducts}`);
        console.log(`- Groupes avec doublons: ${duplicateGroups.length}`);

        let totalToDelete = 0;
        let actuallyDeleted = 0;

        // Traiter chaque groupe de doublons
        for (const group of duplicateGroups) {
            if (group.length > 1) {
                const product = group[0];
                let productName = 'Produit sans nom';

                if (product.name && typeof product.name === 'object' && product.name.fr) {
                    productName = product.name.fr;
                } else if (typeof product.name === 'string') {
                    productName = product.name;
                }

                console.log(`📋 "${productName.toLowerCase()}" - ${group.length} exemplaires:`);

                // Garder le premier, supprimer les autres
                const toKeep = group[0];
                const toDelete = group.slice(1);

                console.log(`   ✅ GARDER - ID: ${toKeep.id} | Prix: ${JSON.stringify(toKeep.price)} | Fournisseur: ${toKeep.supplierId}`);

                totalToDelete += toDelete.length;

                for (const product of toDelete) {
                    console.log(`   🗑️  SUPPRIMER - ID: ${product.id} | Prix: ${JSON.stringify(product.price)} | Fournisseur: ${product.supplierId}`);

                    if (EXECUTE_DELETION) {
                        try {
                            await deleteDoc(doc(db, 'products', product.id));
                            actuallyDeleted++;

                            // Pause pour éviter la surcharge
                            if (actuallyDeleted % 100 === 0) {
                                console.log(`   ⏳ ${actuallyDeleted} produits supprimés...`);
                                await new Promise(resolve => setTimeout(resolve, 1000));
                            }
                        } catch (error) {
                            console.error(`   ❌ Erreur lors de la suppression de ${product.id}:`, error.message);
                        }
                    }
                }
            }
        }

        console.log('\n📊 RÉSUMÉ DE L\'OPÉRATION:');
        console.log(`- Total produits actuels: ${products.length}`);
        console.log(`- Doublons à supprimer: ${totalToDelete}`);
        console.log(`- Produits après nettoyage: ${products.length - totalToDelete}`);

        if (EXECUTE_DELETION) {
            console.log(`✅ SUPPRESSION RÉELLE EXÉCUTÉE`);
            console.log(`🗑️  ${actuallyDeleted} produits supprimés avec succès`);
            if (actuallyDeleted !== totalToDelete) {
                console.log(`⚠️  ${totalToDelete - actuallyDeleted} suppressions ont échoué`);
            }

            // Vérification finale
            const finalSnapshot = await getDocs(collection(db, 'products'));
            console.log(`🔍 Vérification finale: ${finalSnapshot.size} produits restants dans la base`);
        } else {
            console.log('🛡️  MODE SIMULATION ACTIVÉ');
            console.log('ℹ️  Pour exécuter réellement la suppression:');
            console.log('   1. Changez EXECUTE_DELETION = true dans le script');
            console.log('   2. Relancez le script');
        }

        console.log('✨ Opération terminée.');

    } catch (error) {
        console.error('❌ Erreur lors du nettoyage:', error);
    } finally {
        process.exit(0);
    }
}

// Exécuter le nettoyage
cleanFirestoreDuplicates();
