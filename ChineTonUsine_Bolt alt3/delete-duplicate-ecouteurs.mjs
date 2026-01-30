import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, deleteDoc } from 'firebase/firestore';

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

async function deleteSpecificEcouteurs() {
    console.log('🔍 Recherche des produits "Écouteurs Bluetooth" à supprimer...\n');

    try {
        const productsRef = collection(db, 'products');
        const snapshot = await getDocs(productsRef);

        let deletedCount = 0;
        const productsToDelete = [];

        // Identifier les produits à supprimer
        snapshot.forEach((docSnapshot) => {
            const data = docSnapshot.data();
            const productName = data.name || 'Produit sans nom';

            // Supprimer seulement "Écouteurs Bluetooth" (pas "Pro 5.0")
            if (productName === 'Écouteurs Bluetooth Premium' ||
                (productName === 'Écouteurs Bluetooth' && !productName.includes('Pro'))) {
                productsToDelete.push({
                    id: docSnapshot.id,
                    name: productName
                });
            }
        });

        console.log(`📋 ${productsToDelete.length} produit(s) trouvé(s) à supprimer :`);
        productsToDelete.forEach(product => {
            console.log(`   - "${product.name}" (ID: ${product.id})`);
        });

        if (productsToDelete.length === 0) {
            console.log('\n✅ Aucun produit "Écouteurs Bluetooth" en doublon trouvé.');
            return;
        }

        console.log('\n🗑️ Suppression en cours...\n');

        // Supprimer les produits identifiés
        for (const product of productsToDelete) {
            try {
                await deleteDoc(doc(db, 'products', product.id));
                console.log(`✅ "${product.name}" supprimé avec succès`);
                deletedCount++;
            } catch (error) {
                console.error(`❌ Erreur lors de la suppression de "${product.name}":`, error.message);
            }
        }

        console.log(`\n🎉 ${deletedCount} produit(s) supprimé(s) avec succès !`);
        console.log('✅ Le produit "Écouteurs Bluetooth Pro 5.0" a été conservé.');

    } catch (error) {
        console.error('❌ Erreur lors de la suppression:', error.message);
    }
}

// Fonction pour lister tous les produits d'abord (pour vérification)
async function listAllProducts() {
    console.log('📋 LISTE DE TOUS LES PRODUITS ACTUELS :\n');

    try {
        const productsRef = collection(db, 'products');
        const snapshot = await getDocs(productsRef);

        snapshot.forEach((docSnapshot) => {
            const data = docSnapshot.data();
            const productName = data.name || 'Produit sans nom';
            console.log(`📦 "${productName}" (ID: ${docSnapshot.id})`);
        });

        console.log(`\n📊 Total: ${snapshot.size} produits\n`);
        console.log('=' * 50);

    } catch (error) {
        console.error('❌ Erreur lors de la liste:', error.message);
    }
}

// Exécuter les fonctions
async function main() {
    await listAllProducts();
    await deleteSpecificEcouteurs();
}

main();
