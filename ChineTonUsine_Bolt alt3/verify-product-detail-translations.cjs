const fs = require('fs');
const path = require('path');

console.log('\n🔍 Vérification de l\'intégration des traductions dans ProductDetailPage.tsx...');

const filePath = path.join(__dirname, 'src/pages/ProductDetailPage.tsx');
const content = fs.readFileSync(filePath, 'utf8');

// Vérifications
const checks = [
    { name: 'Import useProductTranslation', regex: /import.*useProductTranslation.*from/ },
    { name: 'Utilisation translateProductNameSmart', regex: /translateProductNameSmart\(product\.name\)/ },
    { name: 'Hook dans le composant', regex: /const \{ translateProductNameSmart \} = useProductTranslation\(\)/ },
    { name: 'Fonction t disponible', regex: /const \{ t \} = useLanguage\(\)/ }
];

console.log('\n📋 Résultats des vérifications:');
checks.forEach(check => {
    const found = check.regex.test(content);
    console.log(`${found ? '✅' : '❌'} ${check.name}: ${found ? 'OK' : 'Manquant'}`);
});

// Compter les usages de translateProductNameSmart
const matches = content.match(/translateProductNameSmart\(/g);
const usageCount = matches ? matches.length : 0;

console.log(`\n📊 Nombre d'usages de translateProductNameSmart: ${usageCount}`);

if (usageCount > 0) {
    console.log('✅ Les noms de produits seront maintenant traduits dans la page de détail !');
} else {
    console.log('⚠️ Aucun usage trouvé - vérification nécessaire');
}

console.log('\n✨ Vérification terminée !');
