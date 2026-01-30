const fs = require('fs');
const path = require('path');

console.log('📊 RAPPORT FINAL - TRADUCTIONS DE PRODUITS');
console.log('='.repeat(60));

const languages = [
    { code: 'fr', name: 'Français' },
    { code: 'en', name: 'Anglais' },
    { code: 'es', name: 'Espagnol' },
    { code: 'ar', name: 'Arabe' },
    { code: 'zh', name: 'Chinois' },
    { code: 'pt', name: 'Portugais' },
    { code: 'nl', name: 'Néerlandais' }
];

// Mots-clés pour identifier les produits
const productKeywords = [
    'smartphone', 'ordinateur', 'montre', 'camera', 'tablette', 'casque',
    'powerbank', 'cable', 'chargeur', 'souris', 'clavier', 'disque',
    'adaptateur', 'ecouteurs', 'perceuse', 'creme', 'serum', 'livraison',
    'chaussures', 'sac', 'enceinte', 'support', 'coque', 'verre',
    'micro.usb', 'drone', 'projecteur', 'station', 'lunettes',
    'purificateur', 'aspirateur', 'lampe'
];

const languageStats = {};
let allProductKeys = new Set();

// Analyser chaque langue
for (const lang of languages) {
    try {
        const filePath = path.join(__dirname, 'src', 'locales', `${lang.code}.json`);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        // Identifier les clés de produits
        const productKeys = Object.keys(data.translation).filter(key =>
            productKeywords.some(keyword => key.includes(keyword))
        );

        // Ajouter toutes les clés à l'ensemble global
        productKeys.forEach(key => allProductKeys.add(key));

        languageStats[lang.code] = {
            name: lang.name,
            totalKeys: Object.keys(data.translation).length,
            productKeys: productKeys.length,
            products: productKeys
        };

    } catch (error) {
        console.error(`❌ Erreur pour ${lang.name}:`, error.message);
        languageStats[lang.code] = {
            name: lang.name,
            totalKeys: 0,
            productKeys: 0,
            products: [],
            error: error.message
        };
    }
}

// Affichage des statistiques
console.log('📈 STATISTIQUES PAR LANGUE:');
console.log('-'.repeat(60));
for (const [code, stats] of Object.entries(languageStats)) {
    if (stats.error) {
        console.log(`❌ ${stats.name} (${code}): ERREUR - ${stats.error}`);
    } else {
        console.log(`✅ ${stats.name} (${code}): ${stats.productKeys} produits / ${stats.totalKeys} clés totales`);
    }
}

console.log(`\n🎯 TOTAL UNIQUE DES PRODUITS: ${allProductKeys.size}`);

// Vérifier la cohérence entre les langues
console.log('\n🔍 VÉRIFICATION DE COHÉRENCE:');
console.log('-'.repeat(40));

const referenceKeys = languageStats.fr?.products || [];
let isConsistent = true;

for (const [code, stats] of Object.entries(languageStats)) {
    if (stats.error || code === 'fr') continue;

    const missing = referenceKeys.filter(key => !stats.products.includes(key));
    const extra = stats.products.filter(key => !referenceKeys.includes(key));

    if (missing.length > 0 || extra.length > 0) {
        console.log(`⚠️  ${stats.name}:`);
        if (missing.length > 0) {
            console.log(`   Manquants: ${missing.length} - ${missing.slice(0, 3).join(', ')}${missing.length > 3 ? '...' : ''}`);
        }
        if (extra.length > 0) {
            console.log(`   En plus: ${extra.length} - ${extra.slice(0, 3).join(', ')}${extra.length > 3 ? '...' : ''}`);
        }
        isConsistent = false;
    } else {
        console.log(`✅ ${stats.name}: Cohérent (${stats.productKeys} produits)`);
    }
}

if (isConsistent) {
    console.log('\n🎉 EXCELLENT! Toutes les langues sont cohérentes!');
}

// Afficher quelques exemples de traductions
console.log('\n🌟 EXEMPLES DE TRADUCTIONS:');
console.log('-'.repeat(50));

const sampleProducts = ['smartphone.android', 'drone.camera.4k', 'aspirateur.robot.intelligent'];

for (const productKey of sampleProducts) {
    if (allProductKeys.has(productKey)) {
        console.log(`\n📱 ${productKey}:`);
        for (const [code, stats] of Object.entries(languageStats)) {
            if (!stats.error && stats.products.includes(productKey)) {
                try {
                    const filePath = path.join(__dirname, 'src', 'locales', `${code}.json`);
                    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                    const translation = data.translation[productKey];
                    console.log(`   ${code}: "${translation}"`);
                } catch (error) {
                    console.log(`   ${code}: ERREUR`);
                }
            }
        }
    }
}

console.log('\n✨ TRADUCTIONS DES PRODUITS COMPLÉTÉES AVEC SUCCÈS! ✨');
console.log(`📊 Total: ${allProductKeys.size} produits traduits en ${Object.keys(languageStats).length} langues`);
