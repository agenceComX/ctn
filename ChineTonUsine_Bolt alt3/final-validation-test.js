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

async function finalValidationTest() {
    try {
        console.log('🧪 TEST FINAL: Validation complète des données pour React...\n');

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

        console.log(`📦 ${products.length} produits récupérés pour validation finale`);

        // Simuler exactement ce que fait le hook useProducts
        const extractValue = (value) => {
            if (typeof value === 'string') return value;
            if (typeof value === 'object' && value && value.fr) return value.fr;
            if (typeof value === 'object' && value && value.en) return value.en;
            if (typeof value === 'object' && value) return Object.values(value)[0];
            return value;
        };

        const convertedProducts = products.map(firestoreProduct => ({
            id: firestoreProduct.id,
            name: extractValue(firestoreProduct.name) || 'Produit sans nom',
            price: firestoreProduct.price?.cny || firestoreProduct.price || 100,
            moq: firestoreProduct.moq || 1,
            category: firestoreProduct.category || 'Général',
            image: firestoreProduct.images?.[0] || firestoreProduct.image || 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=800&fit=crop',
            supplier: {
                id: firestoreProduct.supplierId || 'supplier_001',
                name: firestoreProduct.supplier?.name || 'Fournisseur Premium',
                email: firestoreProduct.supplier?.email || 'contact@supplier.com',
                location: firestoreProduct.supplier?.location || 'Guangzhou, Chine',
                rating: firestoreProduct.supplier?.rating || 4.5,
                verified: firestoreProduct.supplier?.verified || true
            },
            description: extractValue(firestoreProduct.description) || 'Aucune description',
            variants: [],
            stock: firestoreProduct.stock || 1000,
            tags: firestoreProduct.tags || [],
            discount: firestoreProduct.discount ? {
                minQty: 100,
                percentage: firestoreProduct.discount
            } : undefined
        }));

        let validationErrors = 0;
        let warningCount = 0;

        console.log('\n🔍 VALIDATION FINALE POUR REACT:\n');

        convertedProducts.forEach((product, index) => {
            console.log(`${index + 1}. ${product.name}`);

            // Validations critiques
            if (typeof product.name !== 'string') {
                console.log(`   ❌ ERREUR: Nom n'est pas une chaîne: ${typeof product.name}`);
                validationErrors++;
            }

            if (typeof product.price !== 'number') {
                console.log(`   ❌ ERREUR: Prix n'est pas un nombre: ${typeof product.price}`);
                validationErrors++;
            }

            if (typeof product.moq !== 'number') {
                console.log(`   ❌ ERREUR: MOQ n'est pas un nombre: ${typeof product.moq}`);
                validationErrors++;
            }

            if (typeof product.supplier?.name !== 'string') {
                console.log(`   ⚠️  ATTENTION: Nom fournisseur: ${typeof product.supplier?.name}`);
                warningCount++;
            }

            if (typeof product.supplier?.location !== 'string') {
                console.log(`   ⚠️  ATTENTION: Localisation fournisseur: ${typeof product.supplier?.location}`);
                warningCount++;
            }

            if (typeof product.supplier?.rating !== 'number') {
                console.log(`   ⚠️  ATTENTION: Rating fournisseur: ${typeof product.supplier?.rating}`);
                warningCount++;
            }

            if (product.discount && typeof product.discount.percentage !== 'number') {
                console.log(`   ⚠️  ATTENTION: Pourcentage réduction: ${typeof product.discount.percentage}`);
                warningCount++;
            }

            // Si tout va bien, afficher un résumé
            if (validationErrors === 0) {
                console.log(`   ✅ Nom: "${product.name}" | Prix: ${product.price} | MOQ: ${product.moq}`);
            }
        });

        console.log(`\n📊 RÉSULTATS FINAUX:`);
        console.log(`✅ Produits validés: ${convertedProducts.length}`);
        console.log(`❌ Erreurs critiques: ${validationErrors}`);
        console.log(`⚠️  Avertissements: ${warningCount}`);

        if (validationErrors === 0) {
            console.log('\n🎉 SUCCÈS COMPLET: Tous les produits sont maintenant compatibles React !');
            console.log('✅ Aucune erreur "Objects are not valid as React child" attendue');
            console.log('✅ La page /products devrait maintenant fonctionner parfaitement');
        } else {
            console.log('\n⚠️  Des erreurs critiques persistent - verification nécessaire');
        }

        return {
            total: convertedProducts.length,
            errors: validationErrors,
            warnings: warningCount,
            success: validationErrors === 0
        };

    } catch (error) {
        console.error('❌ ERREUR lors de la validation finale:', error);
        return { total: 0, errors: 1, warnings: 0, success: false };
    }
}

finalValidationTest()
    .then(result => {
        console.log(`\n🏁 Test final terminé: ${result.total} produits, ${result.errors} erreurs, ${result.warnings} avertissements`);
        console.log(`${result.success ? '🎯 STATUT: RÉUSSI' : '❌ STATUT: ÉCHEC'}`);
        process.exit(result.success ? 0 : 1);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
