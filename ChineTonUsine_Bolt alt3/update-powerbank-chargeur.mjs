import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyC6jP5H4bN8N6X9X9X9X9X9X9X9X9X9X9X",
    authDomain: "chine-ton-usine-1.firebaseapp.com",
    projectId: "chine-ton-usine-1",
    storageBucket: "chine-ton-usine-1.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Nouvelles images spécifiques
const specificImages = {
    powerbank: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    chargeur: 'https://images.unsplash.com/photo-1553556135-009e5858adce?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
};

function findProductType(productName) {
    const name = productName.toLowerCase().trim();

    // Powerbank
    if (name.includes('powerbank') || name.includes('power bank') || name.includes('batterie externe')) {
        return 'powerbank';
    }

    // Chargeur sans fil
    if (name.includes('chargeur sans fil') ||
        (name.includes('chargeur') && name.includes('sans fil')) ||
        name.includes('wireless charger')) {
        return 'chargeur';
    }

    // Chargeur général
    if (name.includes('chargeur') || name.includes('charger')) {
        return 'chargeur';
    }

    return null;
}

async function updateSpecificImages() {
    console.log('🔍 Recherche des produits powerbank et chargeur...\n');

    try {
        const productsRef = collection(db, 'products');
        const snapshot = await getDocs(productsRef);

        let updatedCount = 0;

        for (const docSnapshot of snapshot.docs) {
            const data = docSnapshot.data();
            const productName = data.name || 'Produit sans nom';

            const productType = findProductType(productName);

            if (productType && specificImages[productType]) {
                try {
                    const productRef = doc(db, 'products', docSnapshot.id);
                    await updateDoc(productRef, {
                        image: specificImages[productType]
                    });

                    console.log(`✅ ${productName}`);
                    console.log(`   → Type: ${productType}`);
                    console.log(`   → Nouvelle image appliquée`);
                    console.log(`   → URL: ${specificImages[productType].substring(0, 60)}...`);
                    console.log('');
                    updatedCount++;
                } catch (error) {
                    console.error(`❌ Erreur pour ${productName}:`, error.message);
                }
            }
        }

        console.log(`\n🎉 ${updatedCount} produit(s) mis à jour avec succès !`);

        if (updatedCount === 0) {
            console.log('\n📋 Aucun produit powerbank ou chargeur trouvé.');
            console.log('Vérifiez les noms des produits dans Firebase.');
        }

    } catch (error) {
        console.error('❌ Erreur lors de la mise à jour:', error.message);
    }
}

updateSpecificImages();
