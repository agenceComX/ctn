const fs = require('fs');
const path = require('path');

function validateTranslations() {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
    const localeDir = path.join(__dirname, 'src', 'locales');

    // Clés essentielles à vérifier
    const essentialKeys = [
        'search', 'register', 'notifications', 'viewAll', 'profile', 'settings', 'language', 'logout',
        'electronique', 'mode.textile', 'maison.jardin', 'beaute.sante', 'sport.loisirs', 'automobile',
        'chine.ton.usine', 'commencer', 'sinscrire', 'produits', 'fournisseurs',
        'home', 'discover', 'dashboard', 'containers', 'search.placeholder',
        'ce', 'category', 'description', 'contactSupplier', 'supplier', 'fournisseur',
        'gestion.des.commandes', 'rapports.et.analyses', 'revenus.totaux',
        'emptyFields', 'loginError', 'welcomeBack', 'simplifiedAccess'
    ];

    console.log('🔍 Validation des traductions essentielles...\n');

    let totalMissing = 0;
    const results = {};

    for (const lang of languages) {
        const filePath = path.join(localeDir, `${lang}.json`);

        try {
            if (!fs.existsSync(filePath)) {
                console.log(`❌ ${lang}.json: Fichier manquant`);
                continue;
            }

            const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const translations = content.translation || {};

            const missingKeys = essentialKeys.filter(key => !translations[key]);

            results[lang] = {
                total: essentialKeys.length,
                present: essentialKeys.length - missingKeys.length,
                missing: missingKeys.length,
                missingKeys: missingKeys
            };

            const percentage = ((results[lang].present / results[lang].total) * 100).toFixed(1);

            if (missingKeys.length === 0) {
                console.log(`✅ ${lang}.json: ${results[lang].present}/${results[lang].total} (${percentage}%) - Complet !`);
            } else {
                console.log(`⚠️  ${lang}.json: ${results[lang].present}/${results[lang].total} (${percentage}%) - ${missingKeys.length} clés manquantes`);
                if (missingKeys.length <= 5) {
                    console.log(`   Manquantes: ${missingKeys.join(', ')}`);
                }
                totalMissing += missingKeys.length;
            }

        } catch (error) {
            console.log(`❌ ${lang}.json: Erreur de lecture - ${error.message}`);
        }
    }

    console.log('\n📊 Résumé de validation:');
    console.log(`   - Langues vérifiées: ${languages.length}`);
    console.log(`   - Clés essentielles: ${essentialKeys.length}`);
    console.log(`   - Total manquant: ${totalMissing}`);

    if (totalMissing === 0) {
        console.log('\n🎉 Toutes les traductions essentielles sont présentes !');
    } else {
        console.log(`\n⚠️  Il reste ${totalMissing} clés manquantes à ajouter.`);
    }

    return results;
}

// Fonction pour compter le total de clés dans chaque fichier
function countAllTranslations() {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
    const localeDir = path.join(__dirname, 'src', 'locales');

    console.log('\n📈 Statistiques complètes des traductions:\n');

    for (const lang of languages) {
        const filePath = path.join(localeDir, `${lang}.json`);

        try {
            if (fs.existsSync(filePath)) {
                const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                const translations = content.translation || {};
                const keyCount = Object.keys(translations).length;

                console.log(`📄 ${lang}.json: ${keyCount} clés de traduction`);
            } else {
                console.log(`❌ ${lang}.json: Fichier manquant`);
            }
        } catch (error) {
            console.log(`❌ ${lang}.json: Erreur - ${error.message}`);
        }
    }
}

// Exécuter les validations
validateTranslations();
countAllTranslations();
