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

async function validateProductsForReact() {
    try {
        console.log('🧪 VALIDATION: Vérification que les produits Firestore sont compatibles React...\n');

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

        console.log(`📦 ${products.length} produits récupérés pour validation`);

        // Simuler la conversion comme dans le hook modifié
        const extractValue = (value) => {
            if (typeof value === 'string') return value;
            if (typeof value === 'object' && value && value.fr) return value.fr;
            if (typeof value === 'object' && value && value.en) return value.en;
            if (typeof value === 'object' && value) return Object.values(value)[0];
            return value;
        };

        let validationErrors = 0;

        console.log('\n🔍 VALIDATION DES DONNÉES POUR REACT:\n');

        products.forEach((product, index) => {
            const name = extractValue(product.name) || 'Produit sans nom';
            const price = product.price?.cny || product.price || 100;

            console.log(`${index + 1}. Produit ID: ${product.id}`);
            console.log(`   📝 Nom extrait: "${name}" (type: ${typeof name})`);
            console.log(`   💰 Prix extrait: ${price} (type: ${typeof price})`);

            // Vérifier les types pour éviter les erreurs React
            if (typeof name !== 'string') {
                console.log(`   ❌ ERREUR: Le nom n'est pas une chaîne!`);
                validationErrors++;
            }

            if (typeof price !== 'number') {
                console.log(`   ❌ ERREUR: Le prix n'est pas un nombre!`);
                validationErrors++;
            }

            console.log('   ---');
        });

        console.log(`\n📊 RÉSULTATS DE VALIDATION:`);
        console.log(`✅ Produits validés: ${products.length}`);
        console.log(`❌ Erreurs détectées: ${validationErrors}`);

        if (validationErrors === 0) {
            console.log('\n🎉 SUCCÈS: Tous les produits sont compatibles React !');
            console.log('✅ Aucune erreur "Objects are not valid as React child" attendue');
        } else {
            console.log('\n⚠️  ATTENTION: Des erreurs de type ont été détectées');
            console.log('🔧 Les corrections dans ProductsPageB2B.tsx devraient les résoudre');
        }

        return { total: products.length, errors: validationErrors };

    } catch (error) {
        console.error('❌ ERREUR lors de la validation:', error);
        return { total: 0, errors: 1 };
    }
}

validateProductsForReact()
    .then(result => {
        console.log(`\n🏁 Validation terminée: ${result.total} produits, ${result.errors} erreurs`);
        process.exit(result.errors === 0 ? 0 : 1);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
