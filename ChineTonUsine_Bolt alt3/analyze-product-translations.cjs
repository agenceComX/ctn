const fs = require('fs');
const path = require('path');

// Script pour analyser et améliorer les traductions de produits
function analyzeAndImproveProductTranslations() {
    console.log('🛍️ ANALYSE ET AMÉLIORATION DES TRADUCTIONS DE PRODUITS');
    console.log('='.repeat(60));

    const arPath = path.join(__dirname, 'src', 'locales', 'ar.json');
    const frPath = path.join(__dirname, 'src', 'locales', 'fr.json');

    try {
        const arContent = JSON.parse(fs.readFileSync(arPath, 'utf8'));
        const frContent = JSON.parse(fs.readFileSync(frPath, 'utf8'));

        console.log('🔍 PRODUITS EXISTANTS DANS LES TRADUCTIONS:');

        // Produits actuels identifiés
        const currentProducts = {
            'ecouteurs.bluetooth': {
                fr: frContent.translation['ecouteurs.bluetooth'] || 'Non trouvé',
                ar: arContent.translation['ecouteurs.bluetooth'] || 'Non trouvé'
            },
            'perceuse.electrique': {
                fr: frContent.translation['perceuse.electrique'] || 'Non trouvé',
                ar: arContent.translation['perceuse.electrique'] || 'Non trouvé'
            },
            'creme.hydratante': {
                fr: frContent.translation['creme.hydratante'] || 'Non trouvé',
                ar: arContent.translation['creme.hydratante'] || 'Non trouvé'
            },
            'serum.vitamine': {
                fr: frContent.translation['serum.vitamine'] || 'Non trouvé',
                ar: arContent.translation['serum.vitamine'] || 'Non trouvé'
            }
        };

        Object.entries(currentProducts).forEach(([key, translations]) => {
            console.log(`\n📦 ${key}:`);
            console.log(`   🇫🇷 FR: "${translations.fr}"`);
            console.log(`   🇸🇦 AR: "${translations.ar}"`);
        });

        // Proposer des produits supplémentaires courants
        console.log('\n🆕 PROPOSITION DE NOUVEAUX PRODUITS À TRADUIRE:');

        const newProducts = {
            'smartphone.android': {
                fr: 'Smartphone Android',
                ar: 'هاتف ذكي أندرويد'
            },
            'ordinateur.portable': {
                fr: 'Ordinateur portable',
                ar: 'حاسوب محمول'
            },
            'montre.connectee': {
                fr: 'Montre connectée',
                ar: 'ساعة ذكية'
            },
            'chaussures.sport': {
                fr: 'Chaussures de sport',
                ar: 'أحذية رياضية'
            },
            'sac.dos': {
                fr: 'Sac à dos',
                ar: 'حقيبة ظهر'
            },
            'camera.action': {
                fr: 'Caméra d\'action',
                ar: 'كاميرا الأكشن'
            },
            'tablette.tactile': {
                fr: 'Tablette tactile',
                ar: 'جهاز لوحي'
            },
            'enceinte.bluetooth': {
                fr: 'Enceinte Bluetooth',
                ar: 'مكبر صوت بلوتوث'
            },
            'casque.gaming': {
                fr: 'Casque gaming',
                ar: 'سماعة ألعاب'
            },
            'powerbank.portable': {
                fr: 'Batterie externe portable',
                ar: 'بطارية محمولة خارجية'
            },
            'cable.usb.c': {
                fr: 'Câble USB-C',
                ar: 'كابل يو إس بي سي'
            },
            'chargeur.sans.fil': {
                fr: 'Chargeur sans fil',
                ar: 'شاحن لاسلكي'
            },
            'support.telephone': {
                fr: 'Support téléphone',
                ar: 'حامل هاتف'
            },
            'coque.protection': {
                fr: 'Coque de protection',
                ar: 'غطاء واقي'
            },
            'verre.trempe': {
                fr: 'Verre trempé',
                ar: 'زجاج مقسى'
            }
        };

        Object.entries(newProducts).forEach(([key, translations]) => {
            console.log(`\n📱 ${key}:`);
            console.log(`   🇫🇷 FR: "${translations.fr}"`);
            console.log(`   🇸🇦 AR: "${translations.ar}"`);
        });

        console.log('\n🔧 AMÉLIORATION DES TRADUCTIONS EXISTANTES:');

        // Suggestions d'amélioration pour les traductions actuelles
        const improvements = {
            'perceuse.electrique': {
                current: arContent.translation['perceuse.electrique'],
                improved: 'مثقاب كهربائي 18 فولت'
            }
        };

        Object.entries(improvements).forEach(([key, improvement]) => {
            console.log(`\n🔧 ${key}:`);
            console.log(`   Actuel: "${improvement.current}"`);
            console.log(`   Amélioré: "${improvement.improved}"`);
        });

        console.log('\n📊 STATISTIQUES:');
        console.log(`- Produits existants: ${Object.keys(currentProducts).length}`);
        console.log(`- Nouveaux produits proposés: ${Object.keys(newProducts).length}`);
        console.log(`- Améliorations suggérées: ${Object.keys(improvements).length}`);

        console.log('\n🎯 RECOMMANDATIONS:');
        console.log('1. Ajouter les nouveaux produits populaires');
        console.log('2. Harmoniser la terminologie technique');
        console.log('3. Utiliser des termes arabes authentiques');
        console.log('4. Maintenir la cohérence dans les spécifications techniques');

        return {
            currentProducts,
            newProducts,
            improvements
        };

    } catch (error) {
        console.error('❌ Erreur lors de l\'analyse:', error.message);
    }
}

// Exécuter l'analyse
analyzeAndImproveProductTranslations();
