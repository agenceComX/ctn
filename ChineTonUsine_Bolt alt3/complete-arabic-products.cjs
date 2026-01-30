const fs = require('fs');
const path = require('path');

console.log('🔍 ANALYSE ET AJOUT DES PRODUITS MANQUANTS EN ARABE');
console.log('='.repeat(60));

// Lire le fichier français de référence
const frPath = path.join(__dirname, 'src', 'locales', 'fr.json');
const arPath = path.join(__dirname, 'src', 'locales', 'ar.json');

try {
    const frData = JSON.parse(fs.readFileSync(frPath, 'utf8'));
    const arData = JSON.parse(fs.readFileSync(arPath, 'utf8'));

    // Produits à vérifier et traduire (en se basant sur le fichier français)
    const productKeys = [
        'ecouteurs.bluetooth',
        'perceuse.electrique',
        'creme.hydratante',
        'serum.vitamine',
        'livraison.urgente'
    ];

    console.log('📋 PRODUITS À VÉRIFIER:');
    productKeys.forEach(key => {
        const frValue = frData.translation[key];
        const arValue = arData.translation[key];

        console.log(`- ${key}:`);
        console.log(`  FR: "${frValue}"`);
        console.log(`  AR: "${arValue || 'MANQUANT'}"`);
        console.log('');
    });

    // Traductions arabes des produits manquants
    const missingProductsAr = {
        'ecouteurs.bluetooth': 'سماعات بلوتوث',
        'perceuse.electrique': 'مثقاب كهربائي 18 فولت',
        'creme.hydratante': 'كريم مرطب مضاد للشيخوخة',
        'serum.vitamine': 'مصل فيتامين سي',
        'livraison.urgente': 'طلب توصيل عاجل'
    };

    let addedCount = 0;

    console.log('✅ AJOUT DES TRADUCTIONS ARABES:');
    for (const [key, translation] of Object.entries(missingProductsAr)) {
        if (!arData.translation[key]) {
            arData.translation[key] = translation;
            console.log(`✓ Ajouté: "${key}": "${translation}"`);
            addedCount++;
        } else {
            console.log(`- Déjà présent: "${key}": "${arData.translation[key]}"`);
        }
    }

    if (addedCount > 0) {
        // Sauvegarder le fichier arabe mis à jour
        fs.writeFileSync(arPath, JSON.stringify(arData, null, 2), 'utf8');
        console.log(`\n🎉 ${addedCount} nouvelle(s) traduction(s) ajoutée(s) au fichier arabe!`);
    } else {
        console.log('\n✨ Toutes les traductions sont déjà présentes!');
    }

    // Vérification finale
    console.log('\n📊 VÉRIFICATION FINALE:');
    console.log(`Total des clés dans ar.json: ${Object.keys(arData.translation).length}`);

    // Compter les produits
    const productKeysInAr = Object.keys(arData.translation).filter(key =>
        key.includes('smartphone') || key.includes('ordinateur') || key.includes('montre') ||
        key.includes('camera') || key.includes('tablette') || key.includes('casque') ||
        key.includes('powerbank') || key.includes('cable') || key.includes('chargeur') ||
        key.includes('souris') || key.includes('clavier') || key.includes('disque') ||
        key.includes('adaptateur') || key.includes('ecouteurs') || key.includes('perceuse') ||
        key.includes('creme') || key.includes('serum') || key.includes('livraison') ||
        key.includes('chaussures') || key.includes('sac') || key.includes('enceinte') ||
        key.includes('support') || key.includes('coque') || key.includes('verre') ||
        key.includes('micro.usb')
    );

    console.log(`Produits traduits en arabe: ${productKeysInAr.length}`);
    console.log('\n🏆 PRODUITS EN ARABE:');
    productKeysInAr.forEach(key => {
        console.log(`- ${key}: "${arData.translation[key]}"`);
    });

} catch (error) {
    console.error('❌ Erreur:', error.message);
}
