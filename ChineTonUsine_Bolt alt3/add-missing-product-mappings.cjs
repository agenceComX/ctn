const fs = require('fs');
const path = require('path');

console.log('🔧 AJOUT DE TRADUCTIONS MANQUANTES COURANTES');
console.log('='.repeat(55));

// Nouveaux mappings à ajouter
const additionalMappings = [
    // Variations anglaises courantes
    { en: 'Wireless Bluetooth Headphones', key: 'casque.bluetooth.sans.fil' },
    { en: 'Smart Fitness Watch', key: 'montre.fitness.intelligente' },
    { en: '4K Action Camera', key: 'camera.action.4k' },
    { en: 'Portable Power Bank', key: 'batterie.externe.portable' },
    { en: 'Gaming Mechanical Keyboard', key: 'clavier.mecanique.gaming' },
    { en: 'USB-C Fast Charger', key: 'chargeur.rapide.usb.c' },
    { en: 'Noise Cancelling Headphones', key: 'casque.reduction.bruit' },
    { en: 'Waterproof Phone Case', key: 'coque.etanche.telephone' },
    { en: 'LED Desk Lamp', key: 'lampe.bureau.led' },
    { en: 'Bluetooth Speaker', key: 'enceinte.bluetooth' },
    { en: 'Wireless Mouse', key: 'souris.sans.fil' },
    { en: 'Phone Stand Holder', key: 'support.telephone' },
    { en: 'Car Phone Mount', key: 'support.voiture.telephone' }
];

// Traductions françaises correspondantes
const frTranslations = {
    'casque.bluetooth.sans.fil': 'Casque Bluetooth Sans Fil',
    'montre.fitness.intelligente': 'Montre Fitness Intelligente',
    'camera.action.4k': 'Caméra d\'Action 4K',
    'batterie.externe.portable': 'Batterie Externe Portable',
    'clavier.mecanique.gaming': 'Clavier Mécanique Gaming',
    'chargeur.rapide.usb.c': 'Chargeur Rapide USB-C',
    'casque.reduction.bruit': 'Casque à Réduction de Bruit',
    'coque.etanche.telephone': 'Coque Étanche Téléphone',
    'lampe.bureau.led': 'Lampe de Bureau LED',
    'enceinte.bluetooth': 'Enceinte Bluetooth',
    'souris.sans.fil': 'Souris Sans Fil',
    'support.telephone': 'Support Téléphone',
    'support.voiture.telephone': 'Support Voiture Téléphone'
};

// Lire le fichier useProductTranslation actuel
const hookPath = path.join(__dirname, 'src/hooks/useProductTranslation.ts');
let hookContent = fs.readFileSync(hookPath, 'utf8');

console.log('📝 Ajout des nouveaux mappings...');

// Trouver l'endroit où ajouter les mappings (après les produits existants)
const insertPoint = hookContent.indexOf('    // Nouveaux produits');
if (insertPoint === -1) {
    console.log('❌ Point d\'insertion non trouvé dans le hook');
    return;
}

// Générer les nouveaux mappings
let newMappings = '\n    // Produits anglais manquants\n';
additionalMappings.forEach(item => {
    newMappings += `    '${item.en}': '${item.key}',\n`;
});

// Insérer les nouveaux mappings
hookContent = hookContent.slice(0, insertPoint) + newMappings + hookContent.slice(insertPoint);

// Sauvegarder le fichier modifié
fs.writeFileSync(hookPath, hookContent);
console.log('✅ Mappings ajoutés dans useProductTranslation.ts');

// Ajouter les traductions dans fr.json
const frPath = path.join(__dirname, 'src/locales/fr.json');
if (fs.existsSync(frPath)) {
    try {
        const frData = JSON.parse(fs.readFileSync(frPath, 'utf8'));

        let added = 0;
        Object.entries(frTranslations).forEach(([key, value]) => {
            if (!frData.translation[key]) {
                frData.translation[key] = value;
                added++;
                console.log(`  ✅ Ajouté: ${key} → ${value}`);
            } else {
                console.log(`  ⏭️ Existe déjà: ${key}`);
            }
        });

        if (added > 0) {
            // Sauvegarder le fichier JSON avec une indentation propre
            fs.writeFileSync(frPath, JSON.stringify(frData, null, 2));
            console.log(`✅ ${added} traductions ajoutées dans fr.json`);
        } else {
            console.log('ℹ️ Aucune nouvelle traduction à ajouter dans fr.json');
        }

    } catch (e) {
        console.log(`❌ Erreur modification fr.json: ${e.message}`);
    }
} else {
    console.log('❌ Fichier fr.json non trouvé');
}

console.log('\n🎯 RÉSUMÉ:');
console.log(`✅ ${additionalMappings.length} nouveaux mappings ajoutés`);
console.log('✅ Traductions françaises correspondantes ajoutées');
console.log('✅ Support étendu pour les noms de produits en anglais');

console.log('\n💡 PROCHAINES ÉTAPES:');
console.log('1. Redémarrer l\'application pour charger les nouveaux mappings');
console.log('2. Tester avec des produits ayant des noms anglais');
console.log('3. Ajouter des traductions pour d\'autres langues si nécessaire');

console.log('\n🚀 Les traductions de produits sont maintenant plus complètes !');
