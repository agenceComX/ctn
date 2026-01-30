import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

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

async function debugDiscountIssue() {
    try {
        console.log('🔧 DEBUG: Analyse des données de réduction problématiques...\n');

        // Récupérer tous les produits
        const querySnapshot = await getDocs(collection(db, 'products'));
        const products = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            products.push({
                id: doc.id,
                ...data
            });
        });

        console.log(`📦 ${products.length} produits récupérés pour debug`);

        console.log('\n🔍 ANALYSE DES RÉDUCTIONS BRUTES:\n');

        products.forEach((product, index) => {
            console.log(`${index + 1}. Produit ID: ${product.id}`);
            console.log(`   🏷️  Nom: ${typeof product.name === 'object' ? product.name.fr : product.name}`);
            console.log(`   💸 Réduction brute:`, product.discount);
            console.log(`   📊 Type réduction: ${typeof product.discount}`);

            if (product.discount) {
                if (typeof product.discount === 'object') {
                    console.log(`   🔍 Contenu objet:`, JSON.stringify(product.discount, null, 2));
                }
            }

            console.log('   ---');
        });

        // Test de la conversion comme dans le hook
        const extractValue = (value) => {
            if (typeof value === 'string') return value;
            if (typeof value === 'object' && value && value.fr) return value.fr;
            if (typeof value === 'object' && value && value.en) return value.en;
            if (typeof value === 'object' && value) return Object.values(value)[0];
            return value;
        };

        console.log('\n🔄 CONVERSION AVEC NOUVELLE LOGIQUE:\n');

        const convertedProducts = products.map(firestoreProduct => {
            const name = extractValue(firestoreProduct.name) || 'Produit sans nom';

            // Nouvelle logique de conversion des réductions
            let discount = undefined;
            if (firestoreProduct.discount && typeof firestoreProduct.discount === 'number') {
                discount = {
                    minQty: 100,
                    percentage: firestoreProduct.discount
                };
            }

            return {
                id: firestoreProduct.id,
                name: name,
                price: firestoreProduct.price?.cny || firestoreProduct.price || 100,
                discount: discount
            };
        });

        convertedProducts.forEach((product, index) => {
            console.log(`${index + 1}. ${product.name}`);
            console.log(`   💰 Prix: ${product.price} (${typeof product.price})`);
            console.log(`   💸 Réduction convertie:`, product.discount);

            if (product.discount) {
                console.log(`   📊 Type percentage: ${typeof product.discount.percentage}`);
                console.log(`   ✅ Validation: ${typeof product.discount.percentage === 'number' ? 'VALIDE' : 'INVALIDE'}`);
            } else {
                console.log(`   📊 Pas de réduction`);
            }

            console.log('   ---');
        });

        const validDiscounts = convertedProducts.filter(p => p.discount && typeof p.discount.percentage === 'number');
        const invalidDiscounts = convertedProducts.filter(p => p.discount && typeof p.discount.percentage !== 'number');

        console.log(`\n📊 RÉSULTATS:`);
        console.log(`✅ Réductions valides: ${validDiscounts.length}`);
        console.log(`❌ Réductions invalides: ${invalidDiscounts.length}`);
        console.log(`⚪ Sans réduction: ${convertedProducts.filter(p => !p.discount).length}`);

        if (invalidDiscounts.length === 0) {
            console.log('\n🎉 SUCCÈS: Toutes les réductions sont maintenant valides !');
            console.log('✅ Plus d\'erreur "Objects are not valid as React child" attendue');
        } else {
            console.log('\n⚠️  Réductions invalides détectées - vérification nécessaire');
        }

        return invalidDiscounts.length === 0;

    } catch (error) {
        console.error('❌ ERREUR lors du debug:', error);
        return false;
    }
}

debugDiscountIssue()
    .then(success => {
        console.log(`\n🏁 Debug terminé: ${success ? 'SUCCÈS' : 'ÉCHEC'}`);
        process.exit(success ? 0 : 1);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
