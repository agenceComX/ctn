import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc } from 'firebase/firestore';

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

async function fixImageUrls() {
    try {
        console.log('🔧 CORRECTION DES URLs D\'IMAGES\n');

        const querySnapshot = await getDocs(collection(db, 'products'));
        let correctionCount = 0;
        let errorCount = 0;

        for (const docSnap of querySnapshot.docs) {
            const data = docSnap.data();
            const productId = docSnap.id;

            // Extraire le nom pour l'affichage
            const extractValue = (value) => {
                if (typeof value === 'string') return value;
                if (typeof value === 'object' && value && value.fr) return value.fr;
                if (typeof value === 'object' && value && value.en) return value.en;
                if (typeof value === 'object' && value) return Object.values(value)[0];
                return 'Produit sans nom';
            };

            const name = extractValue(data.name);
            let needsUpdate = false;
            let updatedImages = [...(data.images || [])];

            // Vérifier et corriger chaque image
            if (data.images && Array.isArray(data.images)) {
                for (let i = 0; i < data.images.length; i++) {
                    const image = data.images[i];

                    // Si l'image est un objet avec une propriété url, la remplacer par l'URL directe
                    if (typeof image === 'object' && image && image.url) {
                        console.log(`🔄 Correction image pour "${name}":`, image.url);
                        updatedImages[i] = image.url;
                        needsUpdate = true;
                    }
                }

                // Mettre à jour le document si nécessaire
                if (needsUpdate) {
                    try {
                        await updateDoc(doc(db, 'products', productId), {
                            images: updatedImages
                        });
                        console.log(`✅ Corrigé: "${name}" (${productId})`);
                        correctionCount++;
                    } catch (error) {
                        console.log(`❌ Erreur pour "${name}":`, error.message);
                        errorCount++;
                    }
                } else {
                    console.log(`⏭️  Pas de correction nécessaire pour: "${name}"`);
                }
            }
        }

        console.log('\n📊 RÉSUMÉ:');
        console.log(`✅ Produits corrigés: ${correctionCount}`);
        console.log(`❌ Erreurs: ${errorCount}`);
        console.log('🏁 Correction terminée');

    } catch (error) {
        console.error('Erreur lors de la correction:', error);
    }
}

fixImageUrls();
