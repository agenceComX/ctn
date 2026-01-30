// Script de test pour vérifier la cohérence des prix
import { formatProductPrice, getStandardizedPrice } from './src/utils/priceUtils.js';

// Tests avec différentes structures de prix
const testPrices = [
    // Nouveaux produits (EUR direct)
    { name: 'Smartphone Android', price: 8.95, expected: '8.95€' },
    { name: 'Montre Connectée', price: 6.75, expected: '6.75€' },

    // Anciens produits (structure complexe - simulé)
    { name: 'Produit CNY', price: { cny: 72, eur: 10 }, expected: '10.00€' },
    { name: 'Produit CNY seul', price: { cny: 36 }, expected: '5.00€' },
    { name: 'Produit unitCny', price: { unitCny: 50.4 }, expected: '7.00€' },

    // Cas d'erreur
    { name: 'Prix invalide', price: null, expected: 'Prix N/A' },
    { name: 'Prix undefined', price: undefined, expected: 'Prix N/A' },
];

console.log('🔍 TEST DE COHÉRENCE DES PRIX');
console.log('='.repeat(50));

testPrices.forEach((test, index) => {
    console.log(`${index + 1}. ${test.name}`);
    console.log(`   Input: ${JSON.stringify(test.price)}`);

    const formatted = formatProductPrice(test.price);
    const standardized = getStandardizedPrice(test.price);

    console.log(`   Formaté: ${formatted}`);
    console.log(`   Standardisé: ${standardized}`);
    console.log(`   Attendu: ${test.expected}`);
    console.log(`   ✅ ${formatted === test.expected ? 'PASS' : 'FAIL'}`);
    console.log('');
});

console.log('✨ Tests terminés !');

export { testPrices };
