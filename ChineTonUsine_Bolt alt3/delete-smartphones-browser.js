// Script pour supprimer les smartphones depuis la console du navigateur
// À exécuter dans la console F12 du navigateur sur localhost:5181

async function deleteSmartphonesFromBrowser() {
    try {
        console.log('🔍 Recherche des smartphones dans les produits affichés...');

        // Importer Firebase depuis le module de l'app
        const { db } = await import('./src/lib/firebaseClient.js');
        const { collection, getDocs, deleteDoc, doc } = await import('firebase/firestore');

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

            // Chercher "Smartphone Android"
            if (name && name.toLowerCase().includes('smartphone') && name.toLowerCase().includes('android')) {
                smartphonesToDelete.push({
                    id: docSnap.id,
                    name: name
                });
            }
        });

        console.log(`📱 ${smartphonesToDelete.length} smartphones trouvés:`, smartphonesToDelete);

        if (smartphonesToDelete.length === 0) {
            console.log('ℹ️ Aucun smartphone Android trouvé');
            return;
        }

        // Supprimer
        for (const phone of smartphonesToDelete) {
            await deleteDoc(doc(db, 'products', phone.id));
            console.log(`✅ Supprimé: ${phone.name}`);
        }

        console.log('🎉 Suppression terminée!');

        // Recharger la page
        window.location.reload();

    } catch (error) {
        console.error('❌ Erreur:', error);
    }
}

// Exécuter
deleteSmartphonesFromBrowser();
