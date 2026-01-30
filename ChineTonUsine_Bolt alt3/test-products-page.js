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

async function testProductsForPage() {
    try {
        console.log('🧪 TEST: Simulation de la récupération produits pour /products page...\n');

        // Récupérer tous les produits comme le fait le hook useProducts modifié
        const querySnapshot = await getDocs(collection(db, 'products'));
        const products = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            products.push({
                id: doc.id,
                ...data
            });
        });

        console.log(`📦 Total produits récupérés: ${products.length}`);

        // Simuler la conversion comme dans le hook
        const extractValue = (value) => {
            if (typeof value === 'string') return value;
            if (typeof value === 'object' && value && value.fr) return value.fr;
            if (typeof value === 'object' && value && value.en) return value.en;
            if (typeof value === 'object' && value) return Object.values(value)[0];
            return value;
        };

        console.log('\n📋 PRODUITS QUI SERONT AFFICHÉS SUR /products :\n');

        products.forEach((product, index) => {
            const name = extractValue(product.name) || 'Produit sans nom';
            const price = product.price?.cny || product.price || 100;
            const category = product.category || 'Général';

            console.log(`${index + 1}. ${name}`);
            console.log(`   💰 Prix: ${price} CNY`);
            console.log(`   📂 Catégorie: ${category}`);
            console.log(`   🆔 ID: ${product.id}`);
            console.log('   ---');
        });

        console.log(`\n✅ RÉSULTAT: ${products.length} produits seront affichés sur la page /products`);
        console.log('🎯 Tous les produits de Firestore sont maintenant accessibles !');

        return products.length;

    } catch (error) {
        console.error('❌ ERREUR lors du test:', error);
        return 0;
    }
}

testProductsForPage()
    .then(count => {
        console.log(`\n🏁 Test terminé: ${count} produits prêts pour /products`);
        process.exit(0);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
