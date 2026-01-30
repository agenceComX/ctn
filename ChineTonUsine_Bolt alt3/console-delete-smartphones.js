// Script à exécuter dans la console F12 de votre navigateur sur localhost:5181
// Appuyez sur F12, puis copiez-collez ce code dans la console et appuyez sur Entrée

async function deleteSmartphoneAndroid() {
    try {
        console.log('🔍 Suppression des smartphones Android...');

        // Importer les modules Firebase
        const { db } = await import('/src/lib/firebaseClient.js');
        const { collection, getDocs, deleteDoc, doc } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js');

        const productsCollection = collection(db, 'products');
        const querySnapshot = await getDocs(productsCollection);

        const smartphonesToDelete = [];

        querySnapshot.forEach((docSnap) => {
            const data = docSnap.data();
            let name = '';

            // Extraire le nom
            if (typeof data.name === 'string') {
                name = data.name;
            } else if (typeof data.name === 'object' && data.name) {
                name = data.name.fr || data.name.en || data.name.es || Object.values(data.name)[0] || '';
            }

            // Chercher "Smartphone Android" (prix 364€)
            if (name && name.toLowerCase().includes('smartphone') && name.toLowerCase().includes('android')) {
                smartphonesToDelete.push({
                    id: docSnap.id,
                    name: name,
                    price: data.price
                });
            }
        });

        console.log(`📱 ${smartphonesToDelete.length} smartphones Android trouvés:`, smartphonesToDelete);

        if (smartphonesToDelete.length === 0) {
            console.log('ℹ️ Aucun smartphone Android trouvé');
            return;
        }

        // Supprimer tous les smartphones Android
        let deletedCount = 0;
        for (const phone of smartphonesToDelete) {
            try {
                await deleteDoc(doc(db, 'products', phone.id));
                console.log(`✅ Supprimé: ${phone.name} (ID: ${phone.id})`);
                deletedCount++;
            } catch (error) {
                console.error(`❌ Erreur lors de la suppression de ${phone.name}:`, error);
            }
        }

        console.log(`🎉 ${deletedCount} smartphones supprimés avec succès!`);

        // Recharger la page pour voir les changements
        setTimeout(() => {
            window.location.reload();
        }, 1000);

    } catch (error) {
        console.error('❌ Erreur:', error);
        console.log('Essayons une méthode alternative...');

        // Méthode alternative si l'import ne fonctionne pas
        if (window.firebase && window.firebase.firestore) {
            console.log('Utilisation de Firebase global...');
            const db = window.firebase.firestore();

            const snapshot = await db.collection('products').get();
            const toDelete = [];

            snapshot.forEach(doc => {
                const data = doc.data();
                const name = typeof data.name === 'string' ? data.name :
                    (data.name && data.name.fr) ? data.name.fr :
                        JSON.stringify(data.name);

                if (name && name.toLowerCase().includes('smartphone') && name.toLowerCase().includes('android')) {
                    toDelete.push({ id: doc.id, name });
                }
            });

            for (const item of toDelete) {
                await db.collection('products').doc(item.id).delete();
                console.log(`✅ Supprimé: ${item.name}`);
            }

            window.location.reload();
        }
    }
}

// Exécuter la fonction
deleteSmartphoneAndroid();
