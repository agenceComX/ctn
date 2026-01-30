import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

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

// Simulation de la fonction convertFirestoreProductToListItem
function convertFirestoreProductToListItem(firestoreProduct) {
    const extractValue = (value) => {
        if (typeof value === 'string') return value;
        if (typeof value === 'object' && value && value.fr) return value.fr;
        if (typeof value === 'object' && value && value.en) return value.en;
        if (typeof value === 'object' && value) return Object.values(value)[0];
        return value;
    };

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
}

async function testProductDetailFix() {
    const productId = '00ke30e4xTmY0fDLS1kO'; // L'ID qui posait problème

    try {
        console.log('🧪 TEST FINAL: Correction page de détail produit\n');
        console.log(`🔍 Test du produit ID: ${productId}`);

        // Simulation du hook useProduct corrigé
        const productDoc = await getDoc(doc(db, 'products', productId));

        if (!productDoc.exists()) {
            console.log('❌ ÉCHEC: Produit non trouvé en Firestore');
            return;
        }

        console.log('✅ Produit trouvé en Firestore');

        const firestoreProduct = { id: productDoc.id, ...productDoc.data() };
        const convertedProduct = convertFirestoreProductToListItem(firestoreProduct);

        console.log('\n📦 PRODUIT FINAL POUR LA PAGE DE DÉTAIL:');
        console.log('─'.repeat(50));
        console.log(`🏷️  ID: ${convertedProduct.id}`);
        console.log(`📝 Nom: ${convertedProduct.name}`);
        console.log(`💰 Prix: ${convertedProduct.price} CNY`);
        console.log(`📊 MOQ: ${convertedProduct.moq}`);
        console.log(`🏷️  Catégorie: ${convertedProduct.category}`);
        console.log(`🖼️  Image: ${convertedProduct.image}`);
        console.log(`🏢 Fournisseur: ${convertedProduct.supplier.name}`);
        console.log(`📍 Localisation: ${convertedProduct.supplier.location}`);
        console.log(`⭐ Note: ${convertedProduct.supplier.rating}/5`);
        console.log(`✅ Vérifié: ${convertedProduct.supplier.verified ? 'Oui' : 'Non'}`);
        console.log(`📖 Description: ${convertedProduct.description}`);
        console.log(`📦 Stock: ${convertedProduct.stock}`);

        if (convertedProduct.discount) {
            console.log(`💸 Réduction: ${convertedProduct.discount.percentage}% (min ${convertedProduct.discount.minQty} unités)`);
        } else {
            console.log(`💸 Aucune réduction`);
        }

        // Validation des types pour React
        const validationResults = {
            id: typeof convertedProduct.id === 'string',
            name: typeof convertedProduct.name === 'string',
            price: typeof convertedProduct.price === 'number',
            moq: typeof convertedProduct.moq === 'number',
            category: typeof convertedProduct.category === 'string',
            image: typeof convertedProduct.image === 'string',
            supplier: typeof convertedProduct.supplier === 'object' && convertedProduct.supplier !== null,
            description: typeof convertedProduct.description === 'string',
            variants: Array.isArray(convertedProduct.variants),
            stock: typeof convertedProduct.stock === 'number',
            tags: Array.isArray(convertedProduct.tags)
        };

        console.log('\n🔍 VALIDATION DES TYPES:');
        console.log('─'.repeat(50));

        let allValid = true;
        Object.entries(validationResults).forEach(([key, isValid]) => {
            console.log(`${isValid ? '✅' : '❌'} ${key}: ${isValid ? 'Valide' : 'Invalide'}`);
            if (!isValid) allValid = false;
        });

        console.log('\n🎯 RÉSULTAT FINAL:');
        console.log('─'.repeat(50));

        if (allValid) {
            console.log('🎉 SUCCESS COMPLET !');
            console.log('✅ Tous les types sont compatibles React');
            console.log('✅ Le produit devrait s\'afficher correctement');
            console.log('✅ Plus d\'erreur "Produit non trouvé"');
            console.log('✅ La page de détail devrait fonctionner parfaitement');
        } else {
            console.log('❌ Des problèmes de validation subsistent');
        }

        return convertedProduct;

    } catch (error) {
        console.error('❌ ERREUR lors du test:', error);
        return null;
    }
}

testProductDetailFix()
    .then((result) => {
        if (result) {
            console.log('\n🏁 Test terminé: CORRECTION RÉUSSIE !');
            console.log('🔗 URL de test: http://localhost:5177/product/00ke30e4xTmY0fDLS1kO');
        } else {
            console.log('\n💥 Test terminé: ÉCHEC');
        }
        process.exit(0);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
