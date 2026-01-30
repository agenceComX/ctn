// Script de diagnostic pour analyser les problèmes de prix
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, limit, query } = require('firebase/firestore');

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

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function diagnosePriceIssues() {
    try {
        console.log('🔍 DIAGNOSTIC DES PROBLÈMES DE PRIX');
        console.log('='.repeat(60));

        const productsRef = collection(db, 'products');
        const q = query(productsRef, limit(10));
        const snapshot = await getDocs(q);

        console.log(`📊 Analyse de ${snapshot.size} produits récents\n`);

        let issuesFound = 0;
        let differentStructures = new Set();

        snapshot.forEach((doc, index) => {
            const product = doc.data();

            console.log(`${index + 1}. ${product.name || 'Nom manquant'}`);
            console.log(`   📦 ID: ${doc.id}`);
            console.log(`   💰 Prix brut: ${JSON.stringify(product.price)}`);
            console.log(`   🏷️ Type: ${typeof product.price}`);

            // Analyser la structure du prix
            if (typeof product.price === 'number') {
                console.log(`   ✅ Prix simple en EUR: ${product.price}€`);
                differentStructures.add('number_EUR');
            } else if (typeof product.price === 'object' && product.price) {
                console.log(`   🔧 Structure complexe:`);
                Object.keys(product.price).forEach(key => {
                    console.log(`      - ${key}: ${product.price[key]}`);
                });
                differentStructures.add(`object_${Object.keys(product.price).join('_')}`);

                // Vérifier s'il y a des conversions incohérentes
                if (product.price.cny && product.price.eur) {
                    const calculatedEUR = product.price.cny / 7.2; // Taux approximatif
                    const storedEUR = product.price.eur;
                    const difference = Math.abs(calculatedEUR - storedEUR);

                    if (difference > 0.5) {
                        console.log(`   ⚠️  INCOHÉRENCE DÉTECTÉE:`);
                        console.log(`       CNY → EUR calculé: ${calculatedEUR.toFixed(2)}€`);
                        console.log(`       EUR stocké: ${storedEUR}€`);
                        console.log(`       Différence: ${difference.toFixed(2)}€`);
                        issuesFound++;
                    }
                }
            } else {
                console.log(`   ❌ Prix invalide ou manquant`);
                differentStructures.add('invalid');
                issuesFound++;
            }

            console.log('');
        });

        console.log('📈 RÉSUMÉ DU DIAGNOSTIC:');
        console.log('='.repeat(40));
        console.log(`🔢 Structures de prix différentes trouvées: ${differentStructures.size}`);
        differentStructures.forEach(structure => {
            console.log(`   • ${structure}`);
        });

        console.log(`\n⚠️  Problèmes détectés: ${issuesFound}`);

        if (issuesFound > 0) {
            console.log('\n🔧 SOLUTIONS RECOMMANDÉES:');
            console.log('1. Standardiser la structure des prix (EUR uniquement)');
            console.log('2. Mettre à jour le code d\'affichage pour gérer une seule structure');
            console.log('3. Créer une fonction utilitaire pour l\'affichage des prix');
        } else {
            console.log('\n✅ Aucun problème majeur de structure détecté');
        }

        console.log('\n📝 CODE D\'AFFICHAGE ANALYSÉ:');
        console.log('- ProductsPageB2B.tsx: utilise product.price.toFixed(2)');
        console.log('- ProductDetailPageB2B.tsx: utilise useCurrencyConversion(basePriceCNY)');
        console.log('');
        console.log('💡 PROBLÈME IDENTIFIÉ:');
        console.log('Les deux pages utilisent des logiques différentes pour afficher les prix !');

    } catch (error) {
        console.error('❌ Erreur lors du diagnostic:', error);
        console.error('Détails:', error.message);
    }
}

// Exécuter le diagnostic
diagnosePriceIssues();
