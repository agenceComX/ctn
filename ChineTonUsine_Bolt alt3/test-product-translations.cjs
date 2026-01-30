const fs = require('fs');
const path = require('path');

console.log('🧪 TEST DES TRADUCTIONS DE PRODUITS');
console.log('='.repeat(50));

// Noms de produits de test (visibles dans la capture)
const testProductNames = [
    'Lunettes de Soleil Premium UV400',
    'Montre Connecte Smartwatch Pro X1',
    'Powerbank 20000mAh Ultra-Compact',
    'Chargeur Sans Fil Rapide 15W',
    'Écouteurs Bluetooth Pro 5.0',
    'Housse Téléphone Protection 360°'
];

// Simulation de la fonction de traduction
const simulateTranslation = (productName, lang) => {
    try {
        const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        // Mapping des noms vers les clés
        const mappings = {
            'Lunettes de Soleil Premium UV400': 'lunettes.soleil.premium.uv400',
            'Montre Connecte Smartwatch Pro X1': 'montre.connectee.smartwatch.pro.x1',
            'Powerbank 20000mAh Ultra-Compact': 'powerbank.20000mah.ultra.compact',
            'Chargeur Sans Fil Rapide 15W': 'chargeur.sans.fil.rapide.15w',
            'Écouteurs Bluetooth Pro 5.0': 'ecouteurs.bluetooth.pro.5.0',
            'Housse Téléphone Protection 360°': 'housse.telephone.protection.360'
        };

        const key = mappings[productName];
        if (key && data.translation[key]) {
            return data.translation[key];
        }

        return productName; // Fallback
    } catch (error) {
        return `ERROR: ${error.message}`;
    }
};

const languages = [
    { code: 'fr', name: 'Français' },
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'ar', name: 'العربية' },
    { code: 'zh', name: '中文' },
    { code: 'pt', name: 'Português' },
    { code: 'nl', name: 'Nederlands' }
];

console.log('📋 RÉSULTATS DES TESTS:\n');

for (const productName of testProductNames) {
    console.log(`🔸 ${productName}:`);

    for (const { code, name } of languages) {
        const translated = simulateTranslation(productName, code);
        const status = translated === productName ? '❌' : '✅';
        console.log(`   ${status} ${name} (${code}): "${translated}"`);
    }
    console.log('');
}

// Test des éléments d'interface
console.log('🔧 TEST DES ÉLÉMENTS D\'INTERFACE:\n');

const interfaceElements = ['quantit', 'total', 'ajouter.au.devis', 'contacter'];

for (const element of interfaceElements) {
    console.log(`🔸 ${element}:`);

    for (const { code, name } of languages) {
        try {
            const filePath = path.join(__dirname, 'src', 'locales', `${code}.json`);
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const translated = data.translation[element];
            const status = translated ? '✅' : '❌';
            console.log(`   ${status} ${name} (${code}): "${translated || 'MANQUANT'}"`);
        } catch (error) {
            console.log(`   ❌ ${name} (${code}): ERROR`);
        }
    }
    console.log('');
}

console.log('🎯 RÉSUMÉ:');
console.log('- Si vous voyez ✅, la traduction fonctionne correctement');
console.log('- Si vous voyez ❌, il y a un problème à résoudre');
console.log('\n✨ Test terminé!');
