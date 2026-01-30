const fs = require('fs');
const path = require('path');

console.log('🧪 TEST DE TRADUCTION - Premium UV400 Sunglasses');
console.log('='.repeat(50));

// Lire le fichier de traduction français
const frPath = path.join(__dirname, 'src/locales/fr.json');
let frTranslation = null;

if (fs.existsSync(frPath)) {
    try {
        const frContent = JSON.parse(fs.readFileSync(frPath, 'utf8'));
        frTranslation = frContent.translation?.['lunettes.soleil.premium.uv400'];
        console.log(`✅ Traduction FR trouvée: "${frTranslation}"`);
    } catch (e) {
        console.log(`❌ Erreur lecture fr.json: ${e.message}`);
    }
} else {
    console.log('❌ Fichier fr.json non trouvé');
}

// Vérifier le mapping dans useProductTranslation
const hookPath = path.join(__dirname, 'src/hooks/useProductTranslation.ts');
if (fs.existsSync(hookPath)) {
    const hookContent = fs.readFileSync(hookPath, 'utf8');
    const hasMapping = hookContent.includes("'Premium UV400 Sunglasses': 'lunettes.soleil.premium.uv400'");
    console.log(`${hasMapping ? '✅' : '❌'} Mapping dans useProductTranslation: ${hasMapping ? 'OK' : 'Manquant'}`);

    if (hasMapping) {
        console.log('📍 Mapping trouvé: Premium UV400 Sunglasses → lunettes.soleil.premium.uv400');
    }
} else {
    console.log('❌ Fichier useProductTranslation.ts non trouvé');
}

// Simuler le processus de traduction
console.log('\n🔄 SIMULATION DU PROCESSUS:');
const productName = 'Premium UV400 Sunglasses';
console.log(`1. Nom du produit: "${productName}"`);
console.log(`2. Clé de traduction: "lunettes.soleil.premium.uv400"`);
console.log(`3. Traduction français: "${frTranslation || 'NON TROUVÉE'}"`);

if (frTranslation) {
    console.log('\n🎉 RÉSULTAT: La traduction devrait maintenant fonctionner !');
    console.log(`   "${productName}" → "${frTranslation}"`);
} else {
    console.log('\n⚠️ PROBLÈME: La clé de traduction n\'existe pas dans fr.json');
    console.log('   Ajout nécessaire de la traduction dans le fichier français');
}

console.log('\n💡 Pour tester:');
console.log('   1. Redémarrer l\'application React');
console.log('   2. Visiter la page avec les lunettes de soleil');
console.log('   3. Changer la langue vers le français');
console.log('   4. Vérifier que le titre s\'affiche en français');
