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

async function testProductById() {
    const productId = '00ke30e4xTmY0fDLS1kO'; // L'ID de l'URL qui pose problème

    try {
        console.log(`🔍 Test récupération du produit: ${productId}\n`);

        const productDoc = await getDoc(doc(db, 'products', productId));

        if (!productDoc.exists()) {
            console.log('❌ ERREUR: Produit non trouvé en Firestore');
            console.log('🔍 Vérification si l\'ID existe...');
            return;
        }

        console.log('✅ Produit trouvé en Firestore !');
        const data = productDoc.data();

        console.log('📦 Données brutes:');
        console.log('   ID:', productDoc.id);
        console.log('   Nom:', data.name);
        console.log('   Prix:', data.price);
        console.log('   MOQ:', data.moq);
        console.log('   Catégorie:', data.category);
        console.log('   Images:', data.images);
        console.log('   Description:', data.description);
        console.log('   Fournisseur:', data.supplier);

        // Simuler la conversion comme dans useProduct
        const extractValue = (value) => {
            if (typeof value === 'string') return value;
            if (typeof value === 'object' && value && value.fr) return value.fr;
            if (typeof value === 'object' && value && value.en) return value.en;
            if (typeof value === 'object' && value) return Object.values(value)[0];
            return value;
        };

        const convertedProduct = {
            id: productDoc.id,
            name: extractValue(data.name) || 'Produit sans nom',
            price: data.price?.cny || data.price || 100,
            moq: data.moq || 1,
            category: data.category || 'Général',
            image: data.images?.[0] || data.image || 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=800&fit=crop',
            description: extractValue(data.description) || 'Aucune description'
        };

        console.log('\n🔄 Produit converti pour React:');
        console.log('   ID:', convertedProduct.id);
        console.log('   Nom:', convertedProduct.name);
        console.log('   Prix:', convertedProduct.price, 'CNY');
        console.log('   MOQ:', convertedProduct.moq);
        console.log('   Catégorie:', convertedProduct.category);
        console.log('   Image:', convertedProduct.image.substring(0, 50) + '...');
        console.log('   Description:', convertedProduct.description);

        console.log('\n✅ SUCCESS: Le produit devrait maintenant s\'afficher correctement !');

    } catch (error) {
        console.error('❌ ERREUR lors du test:', error);
    }
}

testProductById()
    .then(() => {
        console.log('\n🏁 Test terminé');
        process.exit(0);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
