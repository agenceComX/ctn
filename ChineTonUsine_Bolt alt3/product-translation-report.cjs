const fs = require('fs');
const path = require('path');

// Rapport final des traductions de produits ajoutées
function generateProductTranslationReport() {
    console.log('📊 RAPPORT FINAL - TRADUCTIONS DE PRODUITS');
    console.log('='.repeat(60));

    const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
    const languageNames = {
        fr: '🇫🇷 Français',
        en: '🇬🇧 Anglais',
        es: '🇪🇸 Espagnol',
        ar: '🇸🇦 Arabe',
        zh: '🇨🇳 Chinois',
        pt: '🇵🇹 Portugais',
        nl: '🇳🇱 Néerlandais'
    };

    // Vérifier les nouveaux produits ajoutés
    const newProductKeys = [
        'smartphone.android',
        'ordinateur.portable',
        'montre.connectee',
        'chaussures.sport',
        'sac.dos',
        'camera.action',
        'tablette.tactile',
        'enceinte.bluetooth',
        'casque.gaming',
        'powerbank.portable',
        'cable.usb.c',
        'chargeur.sans.fil',
        'support.telephone',
        'coque.protection',
        'verre.trempe',
        'souris.sans.fil',
        'clavier.mecanique',
        'micro.usb',
        'adaptateur.secteur',
        'disque.dur.externe'
    ];

    console.log('🛍️ NOUVEAUX PRODUITS AJOUTÉS:');
    console.log(`   Total: ${newProductKeys.length} nouveaux produits`);
    console.log(`   Langues: ${languages.length} langues supportées`);

    console.log('\n📱 CATÉGORIES DE PRODUITS:');

    const categories = {
        '📱 Électronique Mobile': [
            'smartphone.android', 'tablette.tactile', 'montre.connectee'
        ],
        '💻 Informatique': [
            'ordinateur.portable', 'souris.sans.fil', 'clavier.mecanique',
            'disque.dur.externe'
        ],
        '🎮 Gaming & Audio': [
            'casque.gaming', 'enceinte.bluetooth'
        ],
        '🔌 Connectique & Énergie': [
            'cable.usb.c', 'micro.usb', 'chargeur.sans.fil',
            'powerbank.portable', 'adaptateur.secteur'
        ],
        '📷 Multimédia': [
            'camera.action'
        ],
        '🛡️ Protection & Accessoires': [
            'coque.protection', 'verre.trempe', 'support.telephone'
        ],
        '👟 Mode & Lifestyle': [
            'chaussures.sport', 'sac.dos'
        ]
    };

    Object.entries(categories).forEach(([category, products]) => {
        console.log(`\n   ${category}:`);
        products.forEach(product => {
            console.log(`     • ${product.replace(/\./g, ' ')}`);
        });
    });

    console.log('\n🌍 VÉRIFICATION DE COHÉRENCE MULTILINGUE:');

    // Vérifier la présence des produits dans chaque langue
    const verificationResults = {};

    languages.forEach(lang => {
        try {
            const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
            const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));

            const foundProducts = newProductKeys.filter(key =>
                content.translation && content.translation[key]
            );

            verificationResults[lang] = {
                found: foundProducts.length,
                missing: newProductKeys.length - foundProducts.length,
                percentage: Math.round((foundProducts.length / newProductKeys.length) * 100)
            };

        } catch (error) {
            verificationResults[lang] = {
                found: 0,
                missing: newProductKeys.length,
                percentage: 0,
                error: true
            };
        }
    });

    languages.forEach(lang => {
        const result = verificationResults[lang];
        const status = result.percentage === 100 ? '✅' : (result.percentage > 0 ? '⚠️' : '❌');

        console.log(`   ${status} ${languageNames[lang]}: ${result.found}/${newProductKeys.length} (${result.percentage}%)`);

        if (result.error) {
            console.log(`      ❌ Erreur de lecture du fichier`);
        }
    });

    console.log('\n📊 STATISTIQUES FINALES:');

    const totalTranslations = languages.length * newProductKeys.length;
    const successfulTranslations = Object.values(verificationResults)
        .reduce((sum, result) => sum + result.found, 0);
    const globalSuccessRate = Math.round((successfulTranslations / totalTranslations) * 100);

    console.log(`   • Total de traductions ajoutées: ${successfulTranslations}/${totalTranslations}`);
    console.log(`   • Taux de réussite global: ${globalSuccessRate}%`);
    console.log(`   • Nouveaux produits par langue: ${newProductKeys.length}`);
    console.log(`   • Langues supportées: ${languages.length}`);

    console.log('\n🎯 EXEMPLE DE TRADUCTIONS:');
    console.log('   📱 smartphone.android:');
    console.log('     🇫🇷 Smartphone Android');
    console.log('     🇸🇦 هاتف ذكي أندرويد');
    console.log('     🇨🇳 安卓智能手机');
    console.log('     🇬🇧 Android Smartphone');

    console.log('\n🎉 MISSION ACCOMPLIE!');

    if (globalSuccessRate === 100) {
        console.log('✨ Toutes les traductions de produits ont été ajoutées avec succès');
        console.log('🌟 Votre catalogue est maintenant riche et multilingue');
    } else if (globalSuccessRate > 90) {
        console.log('✅ Excellent taux de réussite, quelques ajustements mineurs possibles');
    } else {
        console.log('⚠️ Certaines traductions peuvent nécessiter une vérification');
    }

    console.log('\n🔄 RECOMMANDATIONS FUTURES:');
    console.log('1. Maintenir la cohérence lors d\'ajouts futurs');
    console.log('2. Vérifier périodiquement la complétude des traductions');
    console.log('3. Adapter les noms selon les marchés locaux si nécessaire');
    console.log('4. Considérer l\'ajout de descriptions détaillées des produits');

    return {
        totalProducts: newProductKeys.length,
        totalTranslations: successfulTranslations,
        globalSuccessRate,
        languagesSupported: languages.length
    };
}

// Générer le rapport
generateProductTranslationReport();
