const fs = require('fs');
const path = require('path');

console.log('🔍 DÉTECTION DES TRADUCTIONS MANQUANTES DE PRODUITS');
console.log('='.repeat(60));

// Lire le hook de traduction pour récupérer les mappings existants
const hookPath = path.join(__dirname, 'src/hooks/useProductTranslation.ts');
const hookContent = fs.readFileSync(hookPath, 'utf8');

// Extraire les noms de produits déjà mappés
const existingMappings = new Set();
const mappingMatches = hookContent.matchAll(/'([^']+)':\s*'[^']+'/g);
for (const match of mappingMatches) {
    existingMappings.add(match[1]);
}

console.log(`📊 Produits déjà mappés: ${existingMappings.size}`);
existingMappings.forEach(name => console.log(`  ✅ ${name}`));

// Rechercher dans les fichiers de locales pour les clés de produits disponibles
const localesPath = path.join(__dirname, 'src/locales');
const translationKeys = new Set();

if (fs.existsSync(localesPath)) {
    const frPath = path.join(localesPath, 'fr.json');
    if (fs.existsSync(frPath)) {
        try {
            const frContent = JSON.parse(fs.readFileSync(frPath, 'utf8'));
            const keys = JSON.stringify(frContent).match(/"([^"]*(?:lunettes|montre|smartphone|casque|powerbank|ecouteurs|camera|tablet)[^"]*)"/gi);
            if (keys) {
                keys.forEach(key => {
                    const cleanKey = key.replace(/"/g, '');
                    if (cleanKey.includes('.')) {
                        translationKeys.add(cleanKey);
                    }
                });
            }
        } catch (e) {
            console.log(`❌ Erreur lecture ${frPath}: ${e.message}`);
        }
    }
}

console.log(`\n📚 Clés de traduction disponibles: ${translationKeys.size}`);
translationKeys.forEach(key => console.log(`  📖 ${key}`));

// Suggestions de noms de produits populaires manquants
const commonProductNames = [
    'Premium UV400 Sunglasses',
    'Wireless Bluetooth Headphones',
    'Smart Fitness Watch',
    '4K Action Camera',
    'Portable Power Bank',
    'Gaming Mechanical Keyboard',
    'USB-C Fast Charger',
    'Noise Cancelling Headphones',
    'Waterproof Phone Case',
    'LED Desk Lamp',
    'Smart Home Camera',
    'Bluetooth Speaker',
    'Wireless Mouse',
    'Phone Stand Holder',
    'Car Phone Mount'
];

console.log('\n💡 SUGGESTIONS DE PRODUITS À AJOUTER:');
const missingProducts = commonProductNames.filter(name => !existingMappings.has(name));
missingProducts.forEach(name => {
    const suggestedKey = name
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '.')
        .replace(/premium/g, 'premium')
        .replace(/uv400/g, 'uv400')
        .replace(/bluetooth/g, 'bluetooth')
        .replace(/wireless/g, 'sans.fil')
        .replace(/smart/g, 'intelligent')
        .replace(/gaming/g, 'gaming')
        .replace(/portable/g, 'portable')
        .replace(/waterproof/g, 'etanche');

    console.log(`  ❌ "${name}" → clé suggérée: "${suggestedKey}"`);
});

console.log('\n🎯 ACTIONS RECOMMANDÉES:');
console.log('1. Ajouter les mappings manquants dans useProductTranslation.ts');
console.log('2. Ajouter les traductions correspondantes dans tous les fichiers de langue');
console.log('3. Tester avec le nom exact du produit visible dans l\'interface');
console.log('\n💡 Note: Le nom "Premium UV400 Sunglasses" a été ajouté au mapping.');
console.log('   Redémarrez l\'application pour voir les changements.');
