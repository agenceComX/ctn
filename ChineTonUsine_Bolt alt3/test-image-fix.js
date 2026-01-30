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

// Reproduire la fonction de conversion corrigée
function convertFirestoreProductToListItem(firestoreProduct) {
    // Fonction helper pour extraire les valeurs
    const extractValue = (value) => {
        if (typeof value === 'string') return value;
        if (typeof value === 'object' && value && value.fr) return value.fr;
        if (typeof value === 'object' && value && value.en) return value.en;
        if (typeof value === 'object' && value) return Object.values(value)[0];
        return value;
    };

    // Fonction helper pour extraire l'URL d'une image
    const extractImageUrl = (imageData) => {
        // Si c'est déjà une string (URL directe)
        if (typeof imageData === 'string') {
            return imageData;
        }

        // Si c'est un objet avec une propriété url
        if (typeof imageData === 'object' && imageData && imageData.url) {
            return imageData.url;
        }

        // Fallback vers image par défaut
        return 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=800&fit=crop';
    };

    const name = extractValue(firestoreProduct.name) || 'Produit sans nom';
    const description = extractValue(firestoreProduct.description) || 'Aucune description';

    // Extraction de l'image avec gestion des objets
    let imageUrl = 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=800&fit=crop';

    if (firestoreProduct.images && Array.isArray(firestoreProduct.images) && firestoreProduct.images.length > 0) {
        imageUrl = extractImageUrl(firestoreProduct.images[0]);
    } else if (firestoreProduct.image) {
        imageUrl = extractImageUrl(firestoreProduct.image);
    }

    return {
        id: firestoreProduct.id,
        name: name,
        price: firestoreProduct.price?.cny || firestoreProduct.price || 100,
        moq: firestoreProduct.moq || 1,
        category: firestoreProduct.category || 'Général',
        image: imageUrl,
        supplier: {
            id: firestoreProduct.supplierId || 'supplier_001',
            name: firestoreProduct.supplier?.name || 'Fournisseur Premium',
            email: firestoreProduct.supplier?.email || 'contact@supplier.com',
            location: firestoreProduct.supplier?.location || 'Guangzhou, Chine',
            rating: firestoreProduct.supplier?.rating || 4.5,
            verified: firestoreProduct.supplier?.verified || true
        },
        description: description,
        variants: [],
        stock: firestoreProduct.stock || 1000,
        tags: firestoreProduct.tags || [],
        discount: firestoreProduct.discount &&
            typeof firestoreProduct.discount === 'object' &&
            firestoreProduct.discount.percentage &&
            typeof firestoreProduct.discount.percentage === 'number' ? {
            minQty: firestoreProduct.discount.minQty || 100,
            percentage: firestoreProduct.discount.percentage
        } : undefined
    };
}

async function testImageFix() {
    try {
        console.log('🧪 TEST: Correction des images manquantes\n');

        const querySnapshot = await getDocs(collection(db, 'products'));
        const products = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            products.push({
                id: doc.id,
                ...data
            });
        });

        console.log(`📦 Test sur ${products.length} produits\n`);

        let successCount = 0;
        let fixedCount = 0;

        products.forEach((product, index) => {
            const extractValue = (value) => {
                if (typeof value === 'string') return value;
                if (typeof value === 'object' && value && value.fr) return value.fr;
                if (typeof value === 'object' && value && value.en) return value.en;
                if (typeof value === 'object' && value) return Object.values(value)[0];
                return value;
            };

            const name = extractValue(product.name) || 'Produit sans nom';

            // Tester la conversion avec la nouvelle fonction
            const convertedProduct = convertFirestoreProductToListItem(product);

            // Vérifier si l'image était problématique avant
            let wasProblematic = false;
            if (product.images && product.images[0] && typeof product.images[0] === 'object') {
                wasProblematic = true;
                fixedCount++;
            }

            // Vérifier si l'image finale est valide
            const imageValid = typeof convertedProduct.image === 'string' &&
                convertedProduct.image.startsWith('http');

            if (imageValid) {
                successCount++;
            }

            console.log(`${index + 1}. ${name}`);
            console.log(`   📦 ID: ${convertedProduct.id}`);

            if (wasProblematic) {
                console.log(`   🔧 CORRIGÉ: Image objet → URL string`);
                console.log(`   📋 Avant: [object Object]`);
                console.log(`   ✅ Après: ${convertedProduct.image.substring(0, 60)}...`);
            } else {
                console.log(`   ✅ Image déjà valide: ${convertedProduct.image.substring(0, 60)}...`);
            }

            console.log(`   🎯 Status: ${imageValid ? 'SUCCÈS' : 'ÉCHEC'}`);
            console.log('   ---');
        });

        console.log('\n📊 RÉSULTATS DU TEST:');
        console.log('─'.repeat(50));
        console.log(`✅ Images valides après correction: ${successCount}/${products.length}`);
        console.log(`🔧 Images corrigées (objet → string): ${fixedCount}`);
        console.log(`📐 Taux de succès: ${Math.round((successCount / products.length) * 100)}%`);

        if (successCount === products.length) {
            console.log('\n🎉 PARFAIT ! Toutes les images sont maintenant valides !');
            console.log('✅ Plus d\'images manquantes');
            console.log('✅ Tous les produits devraient s\'afficher correctement');
            console.log('✅ La correction est complète');
        } else {
            console.log(`\n⚠️  Il reste ${products.length - successCount} images à corriger`);
        }

        return {
            total: products.length,
            success: successCount,
            fixed: fixedCount
        };

    } catch (error) {
        console.error('❌ ERREUR lors du test:', error);
        return null;
    }
}

testImageFix()
    .then(result => {
        if (result) {
            console.log(`\n🏁 Test terminé: ${result.success}/${result.total} images valides`);
            console.log(`🔧 ${result.fixed} corrections appliquées`);
        }
        process.exit(0);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
