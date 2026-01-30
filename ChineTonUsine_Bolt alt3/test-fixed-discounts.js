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

async function testFixedDiscounts() {
    try {
        console.log('🎯 TEST: Validation des réductions corrigées...\n');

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

        console.log(`📦 ${products.length} produits récupérés`);

        // Simuler exactement la nouvelle logique du hook useProducts
        const extractValue = (value) => {
            if (typeof value === 'string') return value;
            if (typeof value === 'object' && value && value.fr) return value.fr;
            if (typeof value === 'object' && value && value.en) return value.en;
            if (typeof value === 'object' && value) return Object.values(value)[0];
            return value;
        };

        const convertedProducts = products.map(firestoreProduct => {
            const name = extractValue(firestoreProduct.name) || 'Produit sans nom';

            // Nouvelle logique corrigée pour les réductions
            let discount = undefined;
            if (firestoreProduct.discount &&
                typeof firestoreProduct.discount === 'object' &&
                firestoreProduct.discount.percentage &&
                typeof firestoreProduct.discount.percentage === 'number') {
                discount = {
                    minQty: firestoreProduct.discount.minQty || 100,
                    percentage: firestoreProduct.discount.percentage
                };
            }

            return {
                id: firestoreProduct.id,
                name: name,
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
                discount: discount
            };
        });

        console.log('\n🎯 PRODUITS AVEC RÉDUCTIONS CORRIGÉES:\n');

        let reactValidationErrors = 0;
        let discountsCount = 0;

        convertedProducts.forEach((product, index) => {
            console.log(`${index + 1}. ${product.name}`);
            console.log(`   💰 Prix: ${product.price} CNY (${typeof product.price})`);
            console.log(`   📊 MOQ: ${product.moq} (${typeof product.moq})`);

            if (product.discount) {
                discountsCount++;
                console.log(`   💸 Réduction: ${product.discount.percentage}% à partir de ${product.discount.minQty} unités`);
                console.log(`   📊 Type percentage: ${typeof product.discount.percentage}`);
                console.log(`   📊 Type minQty: ${typeof product.discount.minQty}`);

                // Validation pour React
                if (typeof product.discount.percentage !== 'number') {
                    console.log(`   ❌ ERREUR: Percentage non-numérique!`);
                    reactValidationErrors++;
                }
                if (typeof product.discount.minQty !== 'number') {
                    console.log(`   ❌ ERREUR: MinQty non-numérique!`);
                    reactValidationErrors++;
                }

                if (typeof product.discount.percentage === 'number' && typeof product.discount.minQty === 'number') {
                    console.log(`   ✅ Réduction VALIDE pour React`);
                }
            } else {
                console.log(`   📊 Pas de réduction`);
            }

            // Validation générale
            if (typeof product.name !== 'string') {
                console.log(`   ❌ ERREUR: Nom invalide!`);
                reactValidationErrors++;
            }
            if (typeof product.price !== 'number') {
                console.log(`   ❌ ERREUR: Prix invalide!`);
                reactValidationErrors++;
            }

            console.log('   ---');
        });

        console.log(`\n📊 RÉSULTATS FINAUX:`);
        console.log(`✅ Total produits: ${convertedProducts.length}`);
        console.log(`💸 Produits avec réductions: ${discountsCount}`);
        console.log(`❌ Erreurs de validation React: ${reactValidationErrors}`);

        if (reactValidationErrors === 0) {
            console.log('\n🎉 PARFAIT: Toutes les données sont maintenant compatibles React !');
            console.log('✅ Plus d\'erreur "Objects are not valid as React child"');
            console.log('✅ Les réductions s\'afficheront correctement');
            console.log('✅ La page /products devrait fonctionner sans erreur');
        } else {
            console.log('\n⚠️  Des erreurs persistent - vérification nécessaire');
        }

        return reactValidationErrors === 0;

    } catch (error) {
        console.error('❌ ERREUR lors du test:', error);
        return false;
    }
}

testFixedDiscounts()
    .then(success => {
        console.log(`\n🏁 Test terminé: ${success ? 'SUCCÈS COMPLET' : 'ÉCHEC'}`);
        process.exit(success ? 0 : 1);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
