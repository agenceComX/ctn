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

async function analyzeImageIssues() {
    try {
        console.log('🔍 ANALYSE DES IMAGES MANQUANTES\n');

        const querySnapshot = await getDocs(collection(db, 'products'));
        const products = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            products.push({
                id: doc.id,
                ...data
            });
        });

        console.log(`📦 Total produits analysés: ${products.length}\n`);

        let validImages = 0;
        let invalidImages = 0;
        let productsWithIssues = [];

        products.forEach((product, index) => {
            const extractValue = (value) => {
                if (typeof value === 'string') return value;
                if (typeof value === 'object' && value && value.fr) return value.fr;
                if (typeof value === 'object' && value && value.en) return value.en;
                if (typeof value === 'object' && value) return Object.values(value)[0];
                return value;
            };

            const name = extractValue(product.name) || 'Produit sans nom';

            // Analyser les images
            let imageStatus = 'INVALIDE';
            let finalImage = '';
            let imageSource = '';

            if (product.images && Array.isArray(product.images) && product.images.length > 0) {
                finalImage = product.images[0];
                imageSource = 'images[0]';
                if (typeof finalImage === 'string' && finalImage.startsWith('http')) {
                    imageStatus = 'VALIDE';
                    validImages++;
                } else {
                    invalidImages++;
                    productsWithIssues.push({
                        id: product.id,
                        name: name,
                        issue: 'images[0] n\'est pas une string valide',
                        rawImage: finalImage,
                        type: typeof finalImage
                    });
                }
            } else if (product.image) {
                finalImage = product.image;
                imageSource = 'image';
                if (typeof finalImage === 'string' && finalImage.startsWith('http')) {
                    imageStatus = 'VALIDE';
                    validImages++;
                } else {
                    invalidImages++;
                    productsWithIssues.push({
                        id: product.id,
                        name: name,
                        issue: 'image n\'est pas une string valide',
                        rawImage: finalImage,
                        type: typeof finalImage
                    });
                }
            } else {
                finalImage = 'Aucune image';
                imageSource = 'fallback nécessaire';
                invalidImages++;
                productsWithIssues.push({
                    id: product.id,
                    name: name,
                    issue: 'Aucune image définie',
                    rawImage: null,
                    type: 'undefined'
                });
            }

            console.log(`${index + 1}. ${name}`);
            console.log(`   📦 ID: ${product.id}`);
            console.log(`   🖼️  Image: ${imageStatus}`);
            console.log(`   📂 Source: ${imageSource}`);

            if (imageStatus === 'VALIDE') {
                console.log(`   ✅ URL: ${finalImage.substring(0, 60)}...`);
            } else {
                console.log(`   ❌ Problème: ${finalImage}`);
                console.log(`   🔧 Type: ${typeof finalImage}`);
            }
            console.log('   ---');
        });

        console.log('\n📊 RÉSUMÉ DES IMAGES:');
        console.log('─'.repeat(50));
        console.log(`✅ Images valides: ${validImages}`);
        console.log(`❌ Images invalides: ${invalidImages}`);
        console.log(`📐 Pourcentage valide: ${Math.round((validImages / products.length) * 100)}%\n`);

        if (productsWithIssues.length > 0) {
            console.log('🔧 PRODUITS À CORRIGER:');
            console.log('─'.repeat(50));

            productsWithIssues.forEach((product, index) => {
                console.log(`${index + 1}. ${product.name}`);
                console.log(`   📦 ID: ${product.id}`);
                console.log(`   ❌ Problème: ${product.issue}`);
                console.log(`   📊 Type: ${product.type}`);
                if (product.rawImage) {
                    console.log(`   📋 Valeur brute: ${JSON.stringify(product.rawImage)}`);
                }
                console.log('');
            });

            console.log('💡 SOLUTIONS RECOMMANDÉES:');
            console.log('─'.repeat(50));
            console.log('1. 🔄 Corriger la fonction convertFirestoreProductToListItem');
            console.log('2. 🖼️  Ajouter une meilleure gestion des images fallback');
            console.log('3. 🛠️  Mettre à jour les données Firestore si nécessaire');
            console.log('4. ✅ Valider que toutes les URLs d\'images sont accessibles');
        }

        return {
            total: products.length,
            valid: validImages,
            invalid: invalidImages,
            issues: productsWithIssues
        };

    } catch (error) {
        console.error('❌ ERREUR lors de l\'analyse:', error);
        return null;
    }
}

analyzeImageIssues()
    .then(result => {
        if (result) {
            console.log(`\n🏁 Analyse terminée:`);
            console.log(`📊 ${result.valid}/${result.total} images valides`);
            console.log(`🔧 ${result.invalid} corrections nécessaires`);
        }
        process.exit(0);
    })
    .catch(error => {
        console.error('❌ Erreur fatale:', error);
        process.exit(1);
    });
