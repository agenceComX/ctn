import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import fs from 'fs';

// Configuration Firebase
const serviceAccount = JSON.parse(fs.readFileSync('./firebase-service-account.json', 'utf8'));

const app = initializeApp({
    projectId: serviceAccount.project_id,
    apiKey: serviceAccount.private_key_id,
    authDomain: `${serviceAccount.project_id}.firebaseapp.com`,
    storageBucket: `${serviceAccount.project_id}.appspot.com`,
});

const db = getFirestore(app);

async function deleteSmartphones() {
    try {
        console.log('🔍 Recherche et suppression des smartphones Android...');

        const productsRef = collection(db, 'products');
        const snapshot = await getDocs(productsRef);

        const smartphonesToDelete = [];

        snapshot.forEach((doc) => {
            const data = doc.data();

            // Vérifier le nom
            let name = '';
            if (typeof data.name === 'string') {
                name = data.name;
            } else if (data.name && typeof data.name === 'object') {
                name = data.name.fr || data.name.en || data.name.es || '';
            }

            // Vérifier le prix aussi pour être sûr (364€ = 2800 CNY)
            const price = data.price;
            const isExpensivePhone = (typeof price === 'number' && price > 300) ||
                (typeof price === 'object' && price.cny && price.cny > 2000);

            if (name.toLowerCase().includes('smartphone') && name.toLowerCase().includes('android')) {
                smartphonesToDelete.push({
                    id: doc.id,
                    name: name,
                    price: price
                });
            }
        });

        console.log(`📱 ${smartphonesToDelete.length} smartphones Android trouvés:`);
        smartphonesToDelete.forEach((phone, index) => {
            console.log(`${index + 1}. ID: ${phone.id} - ${phone.name} - Prix: ${JSON.stringify(phone.price)}`);
        });

        if (smartphonesToDelete.length === 0) {
            console.log('ℹ️ Aucun smartphone Android trouvé.');
            return;
        }

        // Supprimer les smartphones
        console.log('\n🗑️ Suppression en cours...');
        let deleteCount = 0;

        for (const phone of smartphonesToDelete) {
            try {
                await deleteDoc(doc(db, 'products', phone.id));
                console.log(`✅ Supprimé: ${phone.name} (ID: ${phone.id})`);
                deleteCount++;
            } catch (error) {
                console.error(`❌ Erreur suppression ${phone.name}:`, error.message);
            }
        }

        console.log(`\n🎉 ${deleteCount} smartphones supprimés avec succès!`);
        console.log('📝 Rafraîchissez votre navigateur pour voir les changements.');

    } catch (error) {
        console.error('❌ Erreur générale:', error.message);
    }
}

deleteSmartphones();
