import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import fs from 'fs';

// Configuration Firebase
const firebaseConfig = JSON.parse(fs.readFileSync('./firebase-service-account.json', 'utf8'));

const app = initializeApp({
    apiKey: firebaseConfig.apiKey,
    authDomain: firebaseConfig.authDomain,
    projectId: firebaseConfig.projectId,
    storageBucket: firebaseConfig.storageBucket,
    messagingSenderId: firebaseConfig.messagingSenderId,
    appId: firebaseConfig.appId
});

const db = getFirestore(app);

async function listAllProducts() {
    try {
        console.log('📋 Liste de TOUS les produits Firebase:');

        const productsCollection = collection(db, 'products');
        const querySnapshot = await getDocs(productsCollection);

        let productCount = 0;
        const smartphoneProducts = [];

        querySnapshot.forEach((doc) => {
            productCount++;
            const data = doc.data();
            let name = '';

            // Extraire le nom du produit
            if (typeof data.name === 'string') {
                name = data.name;
            } else if (typeof data.name === 'object' && data.name) {
                name = data.name.fr || data.name.en || data.name.es || 'Nom en format objet';
            }

            console.log(`${productCount}. ID: ${doc.id}`);
            console.log(`   Nom: ${name}`);
            console.log(`   Prix: ${data.price}`);
            console.log('   ---');

            // Rechercher les smartphones (terme plus large)
            if (name && name.toLowerCase().includes('smart')) {
                smartphoneProducts.push({
                    id: doc.id,
                    name: name
                });
            }
        });

        console.log(`\n🔍 Produits contenant "smart": ${smartphoneProducts.length}`);
        smartphoneProducts.forEach(product => {
            console.log(`- ${product.name} (ID: ${product.id})`);
        });

    } catch (error) {
        console.error('❌ Erreur:', error);
    }
}

await listAllProducts();
