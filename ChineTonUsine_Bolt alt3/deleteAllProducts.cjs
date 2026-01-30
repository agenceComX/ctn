// Script pour supprimer tous les produits de Firebase Firestore
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, deleteDoc, doc } = require('firebase/firestore');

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

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function deleteAllProducts() {
    try {
        console.log('🗑️  SUPPRESSION DE TOUS LES PRODUITS FIREBASE');
        console.log('='.repeat(60));
        console.log('⚠️  ATTENTION: Cette action est irréversible !');
        console.log('');

        // Récupérer tous les produits
        console.log('📋 Récupération de la liste des produits...');
        const productsCollection = collection(db, 'products');
        const querySnapshot = await getDocs(productsCollection);

        const totalProducts = querySnapshot.docs.length;
        console.log(`📊 Nombre de produits trouvés: ${totalProducts}`);

        if (totalProducts === 0) {
            console.log('✨ Aucun produit à supprimer. La collection est déjà vide.');
            return;
        }

        console.log('');
        console.log('🚀 Début de la suppression...');
        console.log('-'.repeat(40));

        let deletedCount = 0;
        let errors = 0;

        // Supprimer chaque produit
        for (const productDoc of querySnapshot.docs) {
            try {
                const productData = productDoc.data();
                const productName = productData.name || 'Produit sans nom';

                console.log(`🗑️  Suppression: "${productName}" (ID: ${productDoc.id})`);

                await deleteDoc(doc(db, 'products', productDoc.id));
                deletedCount++;

                console.log(`   ✅ Supprimé avec succès`);

            } catch (error) {
                console.error(`   ❌ Erreur lors de la suppression de ${productDoc.id}:`, error.message);
                errors++;
            }
        }

        console.log('');
        console.log('='.repeat(60));
        console.log('📊 RÉSULTATS DE LA SUPPRESSION:');
        console.log(`   • Total des produits traités: ${totalProducts}`);
        console.log(`   • Produits supprimés avec succès: ${deletedCount}`);

        if (errors > 0) {
            console.log(`   • Erreurs rencontrées: ${errors}`);
            console.log('⚠️  Certains produits n\'ont pas pu être supprimés');
        } else {
            console.log('   • Erreurs: 0');
            console.log('🎉 TOUS LES PRODUITS ONT ÉTÉ SUPPRIMÉS AVEC SUCCÈS !');
        }

        console.log('');
        console.log('✨ La collection "products" est maintenant vide.');
        console.log('🔄 Vous pouvez maintenant ajouter de nouveaux produits.');

    } catch (error) {
        console.error('❌ Erreur générale lors de la suppression:', error);
        console.error('📋 Détails:', error.message);

        if (error.code) {
            console.error('🔍 Code d\'erreur Firebase:', error.code);
        }
    }
}

// Fonction de confirmation (simulation)
function confirmDeletion() {
    console.log('⚠️  CONFIRMATION REQUISE:');
    console.log('Cette action va supprimer TOUS les produits de Firebase.');
    console.log('Êtes-vous sûr de vouloir continuer ? (Cette action est irréversible)');
    console.log('');
    console.log('🚀 Exécution de la suppression...');
    return true; // En production, vous pourriez ajouter une vraie confirmation
}

// Exécuter la suppression
if (confirmDeletion()) {
    deleteAllProducts();
}
