const fs = require('fs');

console.log('🔍 CORRECTION SPÉCIFIQUE POUR LES TEXTES ANGLAIS VISIBLES...\n');

// Lire le fichier français actuel
let frContent = fs.readFileSync('src/locales/fr.json', 'utf8');
let frData = JSON.parse(frContent);

console.log('📸 Traductions manquantes détectées dans la capture:');

// Ajouter TOUTES les traductions manquantes visibles dans la capture
const missingFrenchTranslations = {
  // Catégories principales (visibles dans la capture)
  "Electronics": "Électronique",
  "Fashion & Textiles": "Mode & Textile",
  "Home & Garden": "Maison & Jardin", 
  "Beauty & Health": "Beauté & Santé",
  "Sports & Leisure": "Sport & Loisirs",
  "Automotive": "Automobile",
  
  // Messages dans les cartes
  "Discover products": "Découvrir les produits",
  
  // Section "Why choose us"
  "Why choose us": "Pourquoi nous choisir",
  "The advantages that make the difference": "Les avantages qui font la différence",
  
  // Avantages spécifiques
  "Guaranteed Quality": "Qualité Garantie",
  "Worldwide Delivery": "Livraison Mondiale", 
  "24/7 Support": "Support 24/7",
  "Competitive Prices": "Prix Compétitifs",
  
  // Navigation du header (déjà bon mais au cas où)
  "Accueil": "Accueil",
  "Découvrir": "Découvrir",
  "Rechercher des produits...": "Rechercher des produits...",
  "Connexion": "Connexion",
  
  // Clés alternatives possibles
  "electronics": "Électronique",
  "fashion": "Mode",
  "textiles": "Textile", 
  "home": "Maison",
  "garden": "Jardin",
  "beauty": "Beauté",
  "health": "Santé",
  "sports": "Sport",
  "leisure": "Loisirs",
  "automotive": "Automobile",
  "discover.products": "Découvrir les produits",
  "why.choose.us": "Pourquoi nous choisir",
  "advantages.difference": "Les avantages qui font la différence",
  "guaranteed.quality": "Qualité Garantie",
  "worldwide.delivery": "Livraison Mondiale",
  "support.24.7": "Support 24/7",
  "competitive.prices": "Prix Compétitifs",
  
  // Clés avec underscores ou camelCase
  "guaranteed_quality": "Qualité Garantie",
  "worldwide_delivery": "Livraison Mondiale",
  "support_24_7": "Support 24/7",
  "competitive_prices": "Prix Compétitifs",
  "guaranteedQuality": "Qualité Garantie",
  "worldwideDelivery": "Livraison Mondiale", 
  "competitivePrices": "Prix Compétitifs",
  
  // Formats avec espaces remplacés par des points
  "fashion.textiles": "Mode & Textile",
  "home.garden": "Maison & Jardin",
  "beauty.health": "Beauté & Santé", 
  "sports.leisure": "Sport & Loisirs",
  
  // Autres variantes possibles
  "categories.electronics": "Électronique",
  "categories.fashion": "Mode & Textile",
  "categories.home": "Maison & Jardin",
  "categories.beauty": "Beauté & Santé",
  "categories.sports": "Sport & Loisirs",
  "categories.automotive": "Automobile"
};

// Appliquer toutes les nouvelles traductions
let addedCount = 0;
Object.keys(missingFrenchTranslations).forEach(key => {
  if (!frData.translation[key] || frData.translation[key] === key) {
    frData.translation[key] = missingFrenchTranslations[key];
    console.log(`✅ Ajouté: "${key}" → "${missingFrenchTranslations[key]}"`);
    addedCount++;
  } else {
    console.log(`ℹ️  Déjà présent: "${key}" → "${frData.translation[key]}"`);
  }
});

// Sauvegarder le fichier corrigé
fs.writeFileSync('src/locales/fr.json', JSON.stringify(frData, null, 2), 'utf8');

console.log(`\n🎉 CORRECTION TERMINÉE ! ${addedCount} nouvelles traductions ajoutées.`);
console.log('\n📝 Vérification des traductions critiques:');
console.log(`   - Electronics: "${frData.translation.Electronics || 'NON TROUVÉ'}"`);
console.log(`   - Fashion & Textiles: "${frData.translation['Fashion & Textiles'] || 'NON TROUVÉ'}"`);
console.log(`   - Why choose us: "${frData.translation['Why choose us'] || 'NON TROUVÉ'}"`);
console.log(`   - Discover products: "${frData.translation['Discover products'] || 'NON TROUVÉ'}"`);

console.log('\n🔄 Actions suivantes:');
console.log('1. Redémarrer le serveur: npm run dev');
console.log('2. Vider le cache navigateur (Ctrl+F5)');
console.log('3. Tester en navigation privée');
console.log('4. Vérifier la page: http://localhost:5173');

console.log('\n💡 Si certains textes restent en anglais, envoyez une nouvelle capture !');
