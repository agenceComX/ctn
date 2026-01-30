const fs = require('fs');

console.log('🇫🇷 VÉRIFICATION FINALE DE LA LANGUE FRANÇAISE...\n');

// Lire le fichier français
const frContent = fs.readFileSync('src/locales/fr.json', 'utf8');
const frData = JSON.parse(frContent);

console.log('📊 STATISTIQUES DU FICHIER FRANÇAIS:');
console.log(`   - Nombre total de clés: ${Object.keys(frData.translation).length}`);

// Vérifier les clés critiques de la page d'accueil
const criticalKeys = {
  'Electronics': 'Électronique',
  'Fashion & Textiles': 'Mode & Textile',  
  'Home & Garden': 'Maison & Jardin',
  'Beauty & Health': 'Beauté & Santé',
  'Sports & Leisure': 'Sport & Loisirs',
  'Automotive': 'Automobile',
  'Discover products': 'Découvrir les produits',
  'Why choose us': 'Pourquoi nous choisir',
  'The advantages that make the difference': 'Les avantages qui font la différence',
  'Guaranteed Quality': 'Qualité Garantie',
  'Worldwide Delivery': 'Livraison Mondiale',
  '24/7 Support': 'Support 24/7',
  'Competitive Prices': 'Prix Compétitifs'
};

console.log('\n✅ VÉRIFICATION DES TRADUCTIONS CRITIQUES:');
let allGood = true;
Object.keys(criticalKeys).forEach(key => {
  const expected = criticalKeys[key];
  const actual = frData.translation[key];
  
  if (actual === expected) {
    console.log(`✅ ${key}: "${actual}"`);
  } else if (actual) {
    console.log(`⚠️  ${key}: "${actual}" (attendu: "${expected}")`);
  } else {
    console.log(`❌ MANQUANT: ${key}`);
    allGood = false;
  }
});

// Vérifier les autres clés importantes
const otherImportantKeys = [
  'home', 'search', 'dashboard', 'login', 'logout', 'discover',
  'containers', 'containers.title', 'supplier', 'mySupplierProfile'
];

console.log('\n✅ VÉRIFICATION DES CLÉS DE BASE:');
otherImportantKeys.forEach(key => {
  const value = frData.translation[key];
  if (value && value !== key) {
    console.log(`✅ ${key}: "${value}"`);
  } else {
    console.log(`❌ ${key}: ${value || 'MANQUANT'}`);
  }
});

// Créer un fichier de test pour vérifier que tout fonctionne
const testHTML = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Test Traductions Françaises</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .key { color: #666; }
        .value { color: #2563eb; font-weight: bold; }
        .category { margin: 20px 0; padding: 10px; background: #f8fafc; border-left: 4px solid #2563eb; }
    </style>
</head>
<body>
    <h1>🇫🇷 Test des Traductions Françaises</h1>
    
    <div class="category">
        <h2>Catégories Principales</h2>
        <p><span class="key">Electronics:</span> <span class="value">${frData.translation.Electronics || 'NON TROUVÉ'}</span></p>
        <p><span class="key">Fashion & Textiles:</span> <span class="value">${frData.translation['Fashion & Textiles'] || 'NON TROUVÉ'}</span></p>
        <p><span class="key">Home & Garden:</span> <span class="value">${frData.translation['Home & Garden'] || 'NON TROUVÉ'}</span></p>
        <p><span class="key">Beauty & Health:</span> <span class="value">${frData.translation['Beauty & Health'] || 'NON TROUVÉ'}</span></p>
        <p><span class="key">Sports & Leisure:</span> <span class="value">${frData.translation['Sports & Leisure'] || 'NON TROUVÉ'}</span></p>
        <p><span class="key">Automotive:</span> <span class="value">${frData.translation.Automotive || 'NON TROUVÉ'}</span></p>
    </div>
    
    <div class="category">
        <h2>Messages et Actions</h2>
        <p><span class="key">Discover products:</span> <span class="value">${frData.translation['Discover products'] || 'NON TROUVÉ'}</span></p>
        <p><span class="key">Why choose us:</span> <span class="value">${frData.translation['Why choose us'] || 'NON TROUVÉ'}</span></p>
    </div>
    
    <div class="category">
        <h2>Avantages</h2>
        <p><span class="key">Guaranteed Quality:</span> <span class="value">${frData.translation['Guaranteed Quality'] || 'NON TROUVÉ'}</span></p>
        <p><span class="key">Worldwide Delivery:</span> <span class="value">${frData.translation['Worldwide Delivery'] || 'NON TROUVÉ'}</span></p>
        <p><span class="key">24/7 Support:</span> <span class="value">${frData.translation['24/7 Support'] || 'NON TROUVÉ'}</span></p>
        <p><span class="key">Competitive Prices:</span> <span class="value">${frData.translation['Competitive Prices'] || 'NON TROUVÉ'}</span></p>
    </div>
    
    <div class="category">
        <h2>Navigation</h2>
        <p><span class="key">home:</span> <span class="value">${frData.translation.home || 'NON TROUVÉ'}</span></p>
        <p><span class="key">search:</span> <span class="value">${frData.translation.search || 'NON TROUVÉ'}</span></p>
        <p><span class="key">dashboard:</span> <span class="value">${frData.translation.dashboard || 'NON TROUVÉ'}</span></p>
        <p><span class="key">login:</span> <span class="value">${frData.translation.login || 'NON TROUVÉ'}</span></p>
    </div>
    
    <div style="margin-top: 40px; padding: 20px; background: #dcfce7; border-radius: 8px;">
        <h3>✅ Statut: ${allGood ? 'TOUTES LES TRADUCTIONS SONT PRÉSENTES' : 'CERTAINES TRADUCTIONS MANQUENT'}</h3>
        <p><strong>Total des clés:</strong> ${Object.keys(frData.translation).length}</p>
        <p><strong>Serveur:</strong> <a href="http://localhost:5173" target="_blank">http://localhost:5173</a></p>
    </div>
</body>
</html>
`;

fs.writeFileSync('test-traductions.html', testHTML, 'utf8');

console.log('\n🎉 RAPPORT FINAL:');
if (allGood) {
  console.log('✅ TOUTES LES TRADUCTIONS CRITIQUES SONT PRÉSENTES !');
} else {
  console.log('⚠️  CERTAINES TRADUCTIONS MANQUENT - VOIR DÉTAILS CI-DESSUS');
}

console.log('\n🚀 ACTIONS RECOMMANDÉES:');
console.log('1. ✅ Serveur redémarré avec nouvelles traductions');
console.log('2. 🌐 Tester sur: http://localhost:5173');
console.log('3. 🔄 Vider le cache (Ctrl+F5) si nécessaire');
console.log('4. 📄 Fichier test créé: test-traductions.html');
console.log('5. 🔍 Navigation privée pour test propre');

console.log('\n💡 SI LE PROBLÈME PERSISTE:');
console.log('   - Les textes sont peut-être hardcodés dans les composants React');
console.log('   - Envoyer une nouvelle capture d\'écran pour diagnostic précis');
console.log('   - Vérifier que le bon contexte de langue est utilisé');
