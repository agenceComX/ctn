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

async function findAndDeleteSmartphones() {
    try {
        console.log('🔍 Recherche des produits Smartphone Android...');

        const productsCollection = collection(db, 'products');
        const querySnapshot = await getDocs(productsCollection);

        const smartphonesToDelete = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            let name = '';

            // Extraire le nom du produit
            if (typeof data.name === 'string') {
                name = data.name;
            } else if (typeof data.name === 'object' && data.name) {
                // Essayer différentes langues
                name = data.name.fr || data.name.en || data.name.es || JSON.stringify(data.name);
            }

            // Vérifier si c'est un smartphone Android
            if (name && name.toLowerCase().includes('smartphone') && name.toLowerCase().includes('android')) {
                smartphonesToDelete.push({
                    id: doc.id,
                    name: name,
                    fullData: data
                });
            }
        });

        console.log(`📱 ${smartphonesToDelete.length} smartphones Android trouvés:`);

        if (smartphonesToDelete.length === 0) {
            console.log('ℹ️ Aucun smartphone Android trouvé');
            return;
        }

        // Afficher les smartphones trouvés
        smartphonesToDelete.forEach((phone, index) => {
            console.log(`${index + 1}. ID: ${phone.id}`);
            console.log(`   Nom: ${phone.name}`);
            console.log('   ---');
        });

        // Supprimer les smartphones
        console.log('🗑️ Suppression des smartphones Android...');

        for (const phone of smartphonesToDelete) {
            try {
                await deleteDoc(doc(db, 'products', phone.id));
                console.log(`✅ Supprimé: ${phone.name} (ID: ${phone.id})`);
            } catch (error) {
                console.error(`❌ Erreur lors de la suppression de ${phone.name}:`, error);
            }
        }

        console.log('🎉 Suppression terminée!');

    } catch (error) {
        console.error('❌ Erreur générale:', error);
    }
}

await findAndDeleteSmartphones();
