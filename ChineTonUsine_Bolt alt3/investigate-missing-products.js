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

async function investigateMissingProducts() {
    try {
        console.log('🔍 INVESTIGATION: Pourquoi seulement 8 produits au lieu de 10 ?...\n');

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

        console.log(`📦 Total produits en Firestore: ${products.length}`);
        console.log(`👀 Affichés sur la page: 8`);
        console.log(`❓ Produits manquants: ${products.length - 8}\n`);

        // Simuler exactement la logique du hook useProducts corrigé
        const extractValue = (value) => {
            if (typeof value === 'string') return value;
            if (typeof value === 'object' && value && value.fr) return value.fr;
            if (typeof value === 'object' && value && value.en) return value.en;
            if (typeof value === 'object' && value) return Object.values(value)[0];
            return value;
        };

        const convertedProducts = products.map((firestoreProduct, index) => {
            const name = extractValue(firestoreProduct.name) || 'Produit sans nom';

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

            const converted = {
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

            console.log(`${index + 1}. ${converted.name}`);
            console.log(`   📦 ID: ${converted.id}`);
            console.log(`   💰 Prix: ${converted.price} CNY`);
            console.log(`   📊 MOQ: ${converted.moq}`);
            console.log(`   🏷️  Catégorie: ${converted.category}`);
            console.log(`   🖼️  Image: ${typeof converted.image === 'string' ? converted.image.substring(0, 50) + '...' : 'Image invalide: ' + converted.image}`);
            console.log(`   🏢 Fournisseur: ${converted.supplier.name}`);

            if (converted.discount) {
                console.log(`   💸 Réduction: ${converted.discount.percentage}% (${converted.discount.minQty}+ unités)`);
            } else {
                console.log(`   💸 Aucune réduction`);
            }

            // Vérifications pour filtrage potentiel
            let potentialIssues = [];

            if (!converted.name || converted.name === 'Produit sans nom') {
                potentialIssues.push('Nom manquant');
            }
            if (!converted.price || converted.price <= 0) {
                potentialIssues.push('Prix invalide');
            }
            if (!converted.image || typeof converted.image !== 'string' || converted.image.includes('placeholder')) {
                potentialIssues.push('Image invalide/par défaut');
            }
            if (!converted.category || converted.category === 'Général') {
                potentialIssues.push('Catégorie générique');
            }

            if (potentialIssues.length > 0) {
                console.log(`   ⚠️  Problèmes potentiels: ${potentialIssues.join(', ')}`);
            } else {
                console.log(`   ✅ Produit complet`);
            }

            console.log('   ---');
            return converted;
        });

        // Analyser les doublons potentiels
        console.log('\n🔍 ANALYSE DES DOUBLONS POTENTIELS:\n');

        const nameGroups = {};
        convertedProducts.forEach(product => {
            const key = product.name.toLowerCase().trim();
            if (!nameGroups[key]) {
                nameGroups[key] = [];
            }
            nameGroups[key].push(product);
        });

        Object.entries(nameGroups).forEach(([name, products]) => {
            if (products.length > 1) {
                console.log(`🔄 "${name}" - ${products.length} exemplaires:`);
                products.forEach(p => {
                    console.log(`   - ID: ${p.id} | Prix: ${p.price} CNY | MOQ: ${p.moq}`);
                });
                console.log('');
            }
        });

        const uniqueNames = Object.keys(nameGroups).length;
        console.log(`📊 RÉSULTATS:`);
        console.log(`✅ Produits uniques par nom: ${uniqueNames}`);
        console.log(`📦 Total produits convertis: ${convertedProducts.length}`);
        console.log(`👀 Affichés sur la page: 8`);

        if (uniqueNames === 8) {
            console.log('\n💡 HYPOTHÈSE: La page filtre probablement les doublons par nom');
            console.log('✅ C\'est normal d\'avoir 8 produits uniques affichés');
        } else if (convertedProducts.length === 8) {
            console.log('\n💡 HYPOTHÈSE: Certains produits sont filtrés pendant la conversion');
        } else {
            console.log('\n❓ MYSTÈRE: La différence nécessite une investigation plus poussée');
        }

        return {
            total: products.length,
            converted: convertedProducts.length,
            unique: uniqueNames,
            displayed: 8
        };

    } catch (error) {
        console.error('❌ ERREUR lors de l\'investigation:', error);
        return null;
    }
}

investigateMissingProducts()
    .then(result => {
        if (result) {
            console.log(`\n🏁 Investigation terminée:`);
            console.log(`📦 Firestore: ${result.total} → Convertis: ${result.converted} → Uniques: ${result.unique} → Affichés: ${result.displayed}`);
        }
        process.exit(0);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
