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

// Images spécifiques par produit avec correspondance exacte
const SPECIFIC_PRODUCT_IMAGES = {
    'Écouteurs Bluetooth Premium': [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop&q=80', // Écouteurs Bluetooth noirs premium
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop&q=80', // Écouteurs sans fil
        'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&h=800&fit=crop&q=80'  // Écouteurs Bluetooth blancs
    ],

    'Écouteurs Bluetooth Pro 5.0': [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop&q=80', // Écouteurs Bluetooth professionnels
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&h=800&fit=crop&q=80'  // Écouteurs Pro
    ],

    'Smartphone Android 12"': [
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop&q=80', // Smartphone moderne
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop&q=80', // Téléphone Android
        'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=800&fit=crop&q=80'     // Smartphone noir
    ],

    'Powerbank 20000mAh Ultra-Compact': [
        'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Votre nouvelle image powerbank
        'https://images.unsplash.com/photo-1585979542925-f4c7c52b1c1c?w=800&h=800&fit=crop&q=80', // Powerbank compact
        'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&h=800&fit=crop&q=80', // Batterie externe
        'https://images.unsplash.com/photo-1605811748877-9a78b0b9c2b5?w=800&h=800&fit=crop&q=80'  // Powerbank moderne
    ],

    'Chargeur Sans Fil Rapide 15W': [
        'https://images.unsplash.com/photo-1553556135-009e5858adce?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Votre nouvelle image chargeur sans fil
        'https://images.unsplash.com/photo-1609592806003-c8b24c4e16db?w=800&h=800&fit=crop&q=80', // Chargeur sans fil rond
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop&q=80', // Station de charge
        'https://images.unsplash.com/photo-1621570180008-3be2e4bbf56b?w=800&h=800&fit=crop&q=80'  // Chargeur rapide
    ],

    'Montre Connectée Smartwatch Pro X1': [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop&q=80', // Smartwatch moderne
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&h=800&fit=crop&q=80', // Montre connectée
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&h=800&fit=crop&q=80'  // Montre sport
    ],

    'Lunettes de Soleil Premium UV400': [
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop&q=80', // Lunettes de soleil élégantes
        'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&h=800&fit=crop&q=80', // Lunettes premium
        'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&h=800&fit=crop&q=80'  // Lunettes UV400
    ],

    'Housse Téléphone Protection 360°': [
        'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=800&fit=crop&q=80', // Coque téléphone transparente
        'https://images.unsplash.com/photo-1571490165200-7e34adba4590?w=800&h=800&fit=crop&q=80', // Housse protection
        'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&h=800&fit=crop&q=80'  // Coque antichoc
    ]
};

async function updateWithSpecificImages() {
    try {
        console.log('🎯 MISE À JOUR AVEC IMAGES SPÉCIFIQUES PAR PRODUIT\n');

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

            // Chercher l'image spécifique pour ce produit
            const specificImages = SPECIFIC_PRODUCT_IMAGES[name];

            if (specificImages) {
                try {
                    await updateDoc(doc(db, 'products', productId), {
                        images: specificImages
                    });
                    console.log(`✅ "${name}" mis à jour avec image spécifique`);
                    console.log(`   📷 ${specificImages[0].substring(0, 60)}...`);
                    updateCount++;
                } catch (error) {
                    console.log(`❌ Erreur pour "${name}":`, error.message);
                    errorCount++;
                }
            } else {
                console.log(`⚠️  Pas d'image spécifique pour: "${name}"`);
            }
        }

        console.log('\n📊 RÉSUMÉ:');
        console.log(`✅ Produits mis à jour: ${updateCount}`);
        console.log(`❌ Erreurs: ${errorCount}`);
        console.log('🎯 Mise à jour avec images spécifiques terminée');

    } catch (error) {
        console.error('Erreur lors de la mise à jour:', error);
    }
}

updateWithSpecificImages();
