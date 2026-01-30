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

async function analyzeProducts() {
    try {
        console.log('🔍 Récupération de tous les produits depuis Firestore...\n');

        // Récupérer tous les documents de la collection 'products'
        const querySnapshot = await getDocs(collection(db, 'products'));

        const products = [];
        querySnapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        console.log(`📦 Total de produits trouvés: ${products.length}\n`);

        if (products.length === 0) {
            console.log('❌ Aucun produit trouvé dans la collection "products"');
            return;
        }

        // Afficher tous les produits
        console.log('📋 Liste de tous les produits:\n');
        products.forEach((product, index) => {
            console.log(`${index + 1}. ID: ${product.id}`);
            console.log(`   Nom: ${product.name || 'N/A'}`);
            console.log(`   SKU: ${product.sku || 'N/A'}`);
            console.log(`   Prix: ${product.price || 'N/A'}`);
            console.log(`   Catégorie: ${product.category || 'N/A'}`);
            console.log(`   Fournisseur: ${product.supplierId || 'N/A'}`);
            console.log(`   Créé le: ${product.createdAt ? new Date(product.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}`);
            console.log('   ---');
        });

        // Analyser les doublons par différents critères
        console.log('\n🔄 ANALYSE DES DOUBLONS:\n');

        // 1. Doublons par nom exact
        const duplicatesByName = findDuplicates(products, 'name');
        if (duplicatesByName.length > 0) {
            console.log('🚨 DOUBLONS PAR NOM:');
            duplicatesByName.forEach(group => {
                console.log(`   Nom: "${group.value}"`);
                group.items.forEach(item => {
                    console.log(`     - ID: ${item.id} (SKU: ${item.sku})`);
                });
                console.log('');
            });
        } else {
            console.log('✅ Aucun doublon par nom détecté');
        }

        // 2. Doublons par SKU
        const duplicatesBySku = findDuplicates(products, 'sku');
        if (duplicatesBySku.length > 0) {
            console.log('🚨 DOUBLONS PAR SKU:');
            duplicatesBySku.forEach(group => {
                console.log(`   SKU: "${group.value}"`);
                group.items.forEach(item => {
                    console.log(`     - ID: ${item.id} (Nom: ${item.name})`);
                });
                console.log('');
            });
        } else {
            console.log('✅ Aucun doublon par SKU détecté');
        }

        // 3. Doublons par nom similaire (en ignorant la casse et les espaces)
        const duplicatesBySimilarName = findSimilarNameDuplicates(products);
        if (duplicatesBySimilarName.length > 0) {
            console.log('🚨 DOUBLONS PAR NOM SIMILAIRE:');
            duplicatesBySimilarName.forEach(group => {
                console.log(`   Noms similaires:`);
                group.items.forEach(item => {
                    console.log(`     - ID: ${item.id}, Nom: "${item.name}", SKU: ${item.sku}`);
                });
                console.log('');
            });
        } else {
            console.log('✅ Aucun doublon par nom similaire détecté');
        }

        // 4. Doublons par combinaison nom + prix
        const duplicatesByNamePrice = findDuplicatesByMultipleFields(products, ['name', 'price']);
        if (duplicatesByNamePrice.length > 0) {
            console.log('🚨 DOUBLONS PAR NOM + PRIX:');
            duplicatesByNamePrice.forEach(group => {
                console.log(`   Nom: "${group.value.name}", Prix: ${group.value.price}`);
                group.items.forEach(item => {
                    console.log(`     - ID: ${item.id} (SKU: ${item.sku})`);
                });
                console.log('');
            });
        } else {
            console.log('✅ Aucun doublon par nom + prix détecté');
        }

        // Résumé final
        console.log('\n📊 RÉSUMÉ DE L\'ANALYSE:');
        console.log(`- Total produits: ${products.length}`);
        console.log(`- Doublons par nom exact: ${duplicatesByName.length} groupes`);
        console.log(`- Doublons par SKU: ${duplicatesBySku.length} groupes`);
        console.log(`- Doublons par nom similaire: ${duplicatesBySimilarName.length} groupes`);
        console.log(`- Doublons par nom + prix: ${duplicatesByNamePrice.length} groupes`);

    } catch (error) {
        console.error('❌ Erreur lors de l\'analyse:', error);
    }
}

// Fonction pour trouver les doublons par un champ spécifique
function findDuplicates(items, field) {
    const groups = {};

    items.forEach(item => {
        const value = item[field];
        if (value && value.trim() !== '') {
            if (!groups[value]) {
                groups[value] = [];
            }
            groups[value].push(item);
        }
    });

    return Object.entries(groups)
        .filter(([_, items]) => items.length > 1)
        .map(([value, items]) => ({ value, items }));
}

// Fonction pour trouver les doublons par nom similaire
function findSimilarNameDuplicates(items) {
    const normalizedGroups = {};

    items.forEach(item => {
        if (item.name) {
            const normalized = item.name.toLowerCase().replace(/\s+/g, '').trim();
            if (normalized !== '') {
                if (!normalizedGroups[normalized]) {
                    normalizedGroups[normalized] = [];
                }
                normalizedGroups[normalized].push(item);
            }
        }
    });

    return Object.entries(normalizedGroups)
        .filter(([_, items]) => items.length > 1)
        .map(([_, items]) => ({ items }));
}

// Fonction pour trouver les doublons par plusieurs champs
function findDuplicatesByMultipleFields(items, fields) {
    const groups = {};

    items.forEach(item => {
        const key = {};
        let hasAllFields = true;

        fields.forEach(field => {
            if (item[field] !== undefined && item[field] !== null && item[field] !== '') {
                key[field] = item[field];
            } else {
                hasAllFields = false;
            }
        });

        if (hasAllFields) {
            const keyString = JSON.stringify(key);
            if (!groups[keyString]) {
                groups[keyString] = { value: key, items: [] };
            }
            groups[keyString].items.push(item);
        }
    });

    return Object.values(groups)
        .filter(group => group.items.length > 1);
}

// Exécuter l'analyse
analyzeProducts();
