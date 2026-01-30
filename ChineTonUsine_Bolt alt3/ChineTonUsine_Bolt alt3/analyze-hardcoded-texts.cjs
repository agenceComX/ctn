const fs = require('fs');
const path = require('path');

console.log('🔍 ANALYSE DES COMPOSANTS POUR TEXTES NON TRADUITS...\n');

// Fonction pour chercher des textes hardcodés en anglais dans les composants
function findHardcodedEnglishTexts(dir) {
  const hardcodedTexts = new Set();
  
  function scanDirectory(directory) {
    try {
      const files = fs.readdirSync(directory);
      
      files.forEach(file => {
        const filePath = path.join(directory, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
          scanDirectory(filePath);
        } else if (file.endsWith('.tsx') || file.endsWith('.jsx') || file.endsWith('.ts') || file.endsWith('.js')) {
          try {
            const content = fs.readFileSync(filePath, 'utf8');
            
            // Chercher les patterns de texte hardcodé en anglais
            const patterns = [
              /["']Electronics["']/g,
              /["']Fashion & Textiles["']/g,
              /["']Home & Garden["']/g,
              /["']Beauty & Health["']/g,
              /["']Sports & Leisure["']/g,
              /["']Automotive["']/g,
              /["']Discover products["']/g,
              /["']Why choose us["']/g,
              /["']The advantages that make the difference["']/g,
              /["']Guaranteed Quality["']/g,
              /["']Worldwide Delivery["']/g,
              /["']24\/7 Support["']/g,
              /["']Competitive Prices["']/g
            ];
            
            patterns.forEach(pattern => {
              const matches = content.match(pattern);
              if (matches) {
                matches.forEach(match => {
                  const text = match.replace(/["']/g, '');
                  hardcodedTexts.add(text);
                  console.log(`📄 Trouvé dans ${filePath}: "${text}"`);
                });
              }
            });
          } catch (error) {
            // Ignorer les erreurs de lecture de fichier
          }
        }
      });
    } catch (error) {
      // Ignorer les erreurs de répertoire
    }
  }
  
  scanDirectory(dir);
  return Array.from(hardcodedTexts);
}

// Analyser le répertoire src
console.log('🔍 Analyse du répertoire src...');
const srcPath = 'src';
const hardcodedTexts = findHardcodedEnglishTexts(srcPath);

if (hardcodedTexts.length > 0) {
  console.log('\n❌ TEXTES HARDCODÉS TROUVÉS:');
  hardcodedTexts.forEach(text => {
    console.log(`   - "${text}"`);
  });
  
  console.log('\n💡 SOLUTION: Ces textes doivent être remplacés par t("clé") dans les composants.');
  console.log('Exemple: "Electronics" → {t("Electronics")}');
} else {
  console.log('\n✅ Aucun texte hardcodé trouvé dans les patterns recherchés.');
}

// Vérifier si les traductions sont bien dans le fichier
console.log('\n🔍 Vérification du fichier de traductions...');
const frContent = fs.readFileSync('src/locales/fr.json', 'utf8');
const frData = JSON.parse(frContent);

const criticalKeys = [
  'Electronics',
  'Fashion & Textiles', 
  'Home & Garden',
  'Beauty & Health',
  'Sports & Leisure',
  'Automotive',
  'Discover products',
  'Why choose us',
  'The advantages that make the difference',
  'Guaranteed Quality',
  'Worldwide Delivery',
  '24/7 Support',
  'Competitive Prices'
];

console.log('\n📝 État des traductions critiques:');
criticalKeys.forEach(key => {
  if (frData.translation[key]) {
    console.log(`✅ ${key}: "${frData.translation[key]}"`);
  } else {
    console.log(`❌ MANQUANT: ${key}`);
  }
});

console.log('\n🚀 SOLUTIONS RECOMMANDÉES:');
console.log('1. ✅ Traductions ajoutées au fichier fr.json');
console.log('2. 🔄 Redémarrer le serveur de développement');
console.log('3. 🗑️  Vider le cache du navigateur (Ctrl+F5)');
console.log('4. 🌐 Tester en navigation privée');
console.log('5. 📸 Si problème persiste, envoyer nouvelle capture');

console.log('\n💡 Note: Si les textes restent en anglais, ils sont probablement');
console.log('   hardcodés dans les composants et doivent être remplacés par t("clé")');
