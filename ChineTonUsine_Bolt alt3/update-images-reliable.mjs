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

// Nouvelles sources d'images plus fiables
const RELIABLE_IMAGES = {
    'powerbank': [
        'https://cdn.pixabay.com/photo/2019/06/28/13/13/power-bank-4305684_960_720.jpg',
        'https://images.pexels.com/photos/4039921/pexels-photo-4039921.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop'
    ],
    'chargeur': [
        'https://cdn.pixabay.com/photo/2017/08/29/11/22/charger-2692440_960_720.jpg',
        'https://images.pexels.com/photos/4039452/pexels-photo-4039452.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop'
    ],
    'écouteurs': [
        'https://cdn.pixabay.com/photo/2017/08/10/08/47/headphones-2619212_960_720.jpg',
        'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop'
    ],
    'smartphone': [
        'https://cdn.pixabay.com/photo/2016/12/09/11/33/smartphone-1894723_960_720.jpg',
        'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop'
    ],
    'montre': [
        'https://cdn.pixabay.com/photo/2015/09/09/19/48/smartwatch-933209_960_720.jpg',
        'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop'
    ],
    'lunettes': [
        'https://cdn.pixabay.com/photo/2017/07/31/11/22/glasses-2557958_960_720.jpg',
        'https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop'
    ],
    'housse': [
        'https://cdn.pixabay.com/photo/2017/01/13/01/22/mobile-phone-1976104_960_720.jpg',
        'https://images.pexels.com/photos/4158/apple-iphone-smartphone-desk.jpg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop'
    ]
};

function getNewImageUrl(productName) {
    const name = productName.toLowerCase();

    for (const [key, urls] of Object.entries(RELIABLE_IMAGES)) {
        if (name.includes(key)) {
            return urls[0]; // Prendre la première URL de chaque catégorie
        }
    }

    // Image par défaut pour produits non reconnus
    return 'https://via.placeholder.com/800x800/e2e8f0/64748b?text=Produit';
}

async function updateProductImages() {
    try {
        console.log('🔄 MISE À JOUR AVEC NOUVELLES SOURCES D\'IMAGES\n');

        const querySnapshot = await getDocs(collection(db, 'products'));
        let updateCount = 0;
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
            const newImageUrl = getNewImageUrl(name);

            // Mettre à jour l'image principale et la première image de la liste
            const updatedImages = [newImageUrl];

            try {
                await updateDoc(doc(db, 'products', productId), {
                    images: updatedImages
                });
                console.log(`✅ Mis à jour: "${name}" avec ${newImageUrl.substring(0, 50)}...`);
                updateCount++;
            } catch (error) {
                console.log(`❌ Erreur pour "${name}":`, error.message);
                errorCount++;
            }
        }

        console.log('\n📊 RÉSUMÉ:');
        console.log(`✅ Produits mis à jour: ${updateCount}`);
        console.log(`❌ Erreurs: ${errorCount}`);
        console.log('🏁 Mise à jour terminée');

    } catch (error) {
        console.error('Erreur lors de la mise à jour:', error);
    }
}

updateProductImages();
