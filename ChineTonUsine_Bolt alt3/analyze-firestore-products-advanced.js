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

async function analyzeProductsAdvanced() {
    try {
        console.log('🔍 Récupération et analyse des produits Firestore...\n');

        const querySnapshot = await getDocs(collection(db, 'products'));
        const products = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            products.push({
                id: doc.id,
                data: data,
                // Essayer d'extraire les valeurs réelles
                name: extractValue(data.name),
                sku: extractValue(data.sku),
                price: extractValue(data.price),
                category: extractValue(data.category),
                supplierId: extractValue(data.supplierId),
                description: extractValue(data.description)
            });
        });

        console.log(`📦 Total de produits trouvés: ${products.length}\n`);

        // Analyser la structure des données
        console.log('🔬 ANALYSE DE LA STRUCTURE DES DONNÉES:\n');

        if (products.length > 0) {
            const firstProduct = products[0];
            console.log('Premier produit (structure):');
            console.log('ID:', firstProduct.id);
            console.log('Data brute:', JSON.stringify(firstProduct.data, null, 2));
            console.log('Nom extrait:', firstProduct.name);
            console.log('SKU extrait:', firstProduct.sku);
            console.log('Prix extrait:', firstProduct.price);
            console.log('---\n');
        }

        // Compter les types de données
        const dataTypes = {
            nameTypes: {},
            skuTypes: {},
            priceTypes: {},
            categoryTypes: {}
        };

        products.slice(0, 10).forEach(product => {
            const nameType = typeof product.data.name;
            const skuType = typeof product.data.sku;
            const priceType = typeof product.data.price;
            const categoryType = typeof product.data.category;

            dataTypes.nameTypes[nameType] = (dataTypes.nameTypes[nameType] || 0) + 1;
            dataTypes.skuTypes[skuType] = (dataTypes.skuTypes[skuType] || 0) + 1;
            dataTypes.priceTypes[priceType] = (dataTypes.priceTypes[priceType] || 0) + 1;
            dataTypes.categoryTypes[categoryType] = (dataTypes.categoryTypes[categoryType] || 0) + 1;
        });

        console.log('Types de données détectés (sur 10 premiers produits):');
        console.log('- name:', Object.keys(dataTypes.nameTypes));
        console.log('- sku:', Object.keys(dataTypes.skuTypes));
        console.log('- price:', Object.keys(dataTypes.priceTypes));
        console.log('- category:', Object.keys(dataTypes.categoryTypes));
        console.log('---\n');

        // Analyser les doublons par catégorie
        console.log('📊 ANALYSE PAR CATÉGORIE:\n');
        const categoryCounts = {};
        const supplierCounts = {};

        products.forEach(product => {
            const category = product.category || 'Inconnue';
            const supplier = product.supplierId || 'Inconnu';

            categoryCounts[category] = (categoryCounts[category] || 0) + 1;
            supplierCounts[supplier] = (supplierCounts[supplier] || 0) + 1;
        });

        console.log('Répartition par catégorie:');
        Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]).forEach(([cat, count]) => {
            console.log(`  ${cat}: ${count} produits`);
        });

        console.log('\nRépartition par fournisseur:');
        Object.entries(supplierCounts).sort((a, b) => b[1] - a[1]).forEach(([sup, count]) => {
            console.log(`  ${sup}: ${count} produits`);
        });

        // Détecter les doublons potentiels basés sur les patterns
        console.log('\n🚨 DÉTECTION DE DOUBLONS POTENTIELS:\n');

        // Grouper par combinaison catégorie + fournisseur
        const categorySupplierGroups = {};
        products.forEach(product => {
            const key = `${product.category || 'Inconnue'}_${product.supplierId || 'Inconnu'}`;
            if (!categorySupplierGroups[key]) {
                categorySupplierGroups[key] = [];
            }
            categorySupplierGroups[key].push(product);
        });

        console.log('Produits par combinaison catégorie + fournisseur:');
        Object.entries(categorySupplierGroups).sort((a, b) => b[1].length - a[1].length).forEach(([key, products]) => {
            if (products.length > 50) { // Seulement les groupes avec beaucoup de produits
                console.log(`  ${key}: ${products.length} produits`);
                if (products.length > 100) {
                    console.log(`    ⚠️  SUSPICION DE DOUBLONS - Trop de produits similaires!`);
                }
            }
        });

        // Analyser les produits avec des noms valides
        const validNameProducts = products.filter(p =>
            p.name &&
            typeof p.name === 'string' &&
            p.name.length > 0 &&
            p.name !== '[object Object]'
        );

        console.log(`\n✅ Produits avec noms valides: ${validNameProducts.length}/${products.length}`);

        if (validNameProducts.length > 0) {
            console.log('\nExemples de produits avec noms valides:');
            validNameProducts.slice(0, 5).forEach((product, index) => {
                console.log(`${index + 1}. ${product.name} (${product.category}) - ${product.price}`);
            });

            // Détecter doublons parmi les produits valides
            const nameGroups = {};
            validNameProducts.forEach(product => {
                const normalizedName = product.name.toLowerCase().trim();
                if (!nameGroups[normalizedName]) {
                    nameGroups[normalizedName] = [];
                }
                nameGroups[normalizedName].push(product);
            });

            const duplicateNames = Object.entries(nameGroups).filter(([_, products]) => products.length > 1);

            if (duplicateNames.length > 0) {
                console.log('\n🚨 DOUBLONS DE NOMS DÉTECTÉS:');
                duplicateNames.slice(0, 10).forEach(([name, products]) => {
                    console.log(`\n"${name}" (${products.length} occurrences):`);
                    products.forEach(p => {
                        console.log(`  - ID: ${p.id} | Prix: ${p.price} | Fournisseur: ${p.supplierId}`);
                    });
                });
            }
        }

        // RÉSUMÉ FINAL
        console.log('\n🎯 RÉSUMÉ ET RECOMMANDATIONS:\n');
        console.log(`• Total produits: ${products.length}`);
        console.log(`• Produits avec noms valides: ${validNameProducts.length}`);
        console.log(`• Produits avec données corrompues: ${products.length - validNameProducts.length}`);

        if (products.length > 3000) {
            console.log('⚠️  ALERTE: Nombre anormalement élevé de produits!');
            console.log('📋 ACTIONS RECOMMANDÉES:');
            console.log('1. Vérifier s\'il y a eu une importation massive de données de test');
            console.log('2. Nettoyer les produits avec des données corrompues ([object Object])');
            console.log('3. Supprimer les doublons évidents');
            console.log('4. Vérifier la logique d\'ajout de produits dans l\'application');
        }

        const problematicProducts = products.filter(p =>
            !p.name ||
            p.name === '[object Object]' ||
            typeof p.name === 'object'
        );

        if (problematicProducts.length > 0) {
            console.log(`\n🔧 ${problematicProducts.length} produits avec données problématiques détectés`);
            console.log('Premiers exemples:');
            problematicProducts.slice(0, 3).forEach(p => {
                console.log(`- ID: ${p.id}`);
                console.log(`  Données: ${JSON.stringify(p.data).substring(0, 100)}...`);
            });
        }

    } catch (error) {
        console.error('❌ Erreur lors de l\'analyse:', error);
    }
}

// Fonction pour extraire les valeurs des objets Firestore
function extractValue(value) {
    if (value === null || value === undefined) {
        return null;
    }

    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        return value;
    }

    // Si c'est un objet avec une propriété spécifique (format Firestore)
    if (typeof value === 'object') {
        // Essayer différentes propriétés communes
        if (value.stringValue !== undefined) return value.stringValue;
        if (value.integerValue !== undefined) return parseInt(value.integerValue);
        if (value.doubleValue !== undefined) return parseFloat(value.doubleValue);
        if (value.booleanValue !== undefined) return value.booleanValue;

        // Si c'est un objet avec des traductions
        if (value.fr) return value.fr;
        if (value.en) return value.en;

        // Sinon retourner la représentation string
        return JSON.stringify(value);
    }

    return value;
}

// Exécuter l'analyse
analyzeProductsAdvanced();
