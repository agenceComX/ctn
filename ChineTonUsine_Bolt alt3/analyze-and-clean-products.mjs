import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, deleteDoc, updateDoc } from 'firebase/firestore';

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

function extractProductName(data) {
    // Essayer différentes structures possibles
    if (typeof data.name === 'string') {
        return data.name;
    }
    if (data.name && typeof data.name === 'object' && data.name.fr) {
        return data.name.fr;
    }
    if (data.name && typeof data.name === 'object' && data.name.en) {
        return data.name.en;
    }
    if (data.titre) {
        return data.titre;
    }
    if (data.title) {
        return data.title;
    }
    return 'Nom indéterminé';
}

async function analyzeAndCleanProducts() {
    console.log('🔍 ANALYSE DÉTAILLÉE DE TOUS LES PRODUITS :\n');

    try {
        const productsRef = collection(db, 'products');
        const snapshot = await getDocs(productsRef);

        const productsToDelete = [];
        const corruptedProducts = [];

        snapshot.forEach((docSnapshot) => {
            const data = docSnapshot.data();
            const productName = extractProductName(data);
            const docId = docSnapshot.id;

            console.log(`📦 ID: ${docId}`);
            console.log(`   Nom: "${productName}"`);
            console.log(`   Données brutes:`, JSON.stringify(data, null, 2).substring(0, 200) + '...');
            console.log('   ---');

            // Identifier les produits "Écouteurs Bluetooth" à supprimer
            if (productName.toLowerCase().includes('écouteurs bluetooth')) {
                if (productName === 'Écouteurs Bluetooth Premium' ||
                    (productName.includes('Écouteurs Bluetooth') && !productName.includes('Pro'))) {
                    productsToDelete.push({
                        id: docId,
                        name: productName
                    });
                }
            }

            // Identifier les produits corrompus
            if (productName === 'Nom indéterminé' || productName === '[object Object]') {
                corruptedProducts.push({
                    id: docId,
                    data: data
                });
            }
        });

        console.log('\n🎯 RÉSUMÉ DE L\'ANALYSE :');
        console.log(`📊 Total produits: ${snapshot.size}`);
        console.log(`🗑️ Produits "Écouteurs Bluetooth" à supprimer: ${productsToDelete.length}`);
        console.log(`⚠️ Produits corrompus détectés: ${corruptedProducts.length}`);

        // Afficher les produits à supprimer
        if (productsToDelete.length > 0) {
            console.log('\n🗑️ PRODUITS À SUPPRIMER :');
            productsToDelete.forEach(product => {
                console.log(`   - "${product.name}" (ID: ${product.id})`);
            });

            console.log('\n🚀 Suppression en cours...');
            let deletedCount = 0;

            for (const product of productsToDelete) {
                try {
                    await deleteDoc(doc(db, 'products', product.id));
                    console.log(`✅ "${product.name}" supprimé`);
                    deletedCount++;
                } catch (error) {
                    console.error(`❌ Erreur suppression "${product.name}":`, error.message);
                }
            }

            console.log(`\n🎉 ${deletedCount} produit(s) supprimé(s) !`);
        } else {
            console.log('\n✅ Aucun produit "Écouteurs Bluetooth" en doublon trouvé.');
        }

        // Afficher les produits corrompus
        if (corruptedProducts.length > 0) {
            console.log('\n⚠️ PRODUITS CORROMPUS DÉTECTÉS :');
            corruptedProducts.forEach(product => {
                console.log(`   - ID: ${product.id}`);
                console.log(`     Données: ${JSON.stringify(product.data).substring(0, 100)}...`);
            });
            console.log('\n💡 Ces produits peuvent nécessiter une correction manuelle.');
        }

    } catch (error) {
        console.error('❌ Erreur lors de l\'analyse:', error.message);
    }
}

analyzeAndCleanProducts();
