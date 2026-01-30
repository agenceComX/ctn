const fs = require('fs');
const path = require('path');

// Clés critiques vues dans les captures d'écran
const screenshotKeys = [
    // Page produits
    'supplier.products.title',
    'supplier.products.manage',
    'supplier.products.search',
    'supplier.products.add',
    'supplier.products.resetDefault',
    'total.produits',
    'vues.ce.mois',
    'note.moyenne',
    'en.stock',
    'search.filter.allCategories',

    // Dashboard
    'supplier.dashboard.title',
    'supplier.dashboard.overview',
    'supplier.dashboard.totalProducts',
    'supplier.dashboard.monthlyRevenue',
    'supplier.dashboard.customerSatisfaction',
    'supplier.dashboard.viewAllProducts',
    'supplier.dashboard.viewAnalytics',
    'supplier.dashboard.viewReviews',
    'supplier.dashboard.importantAlerts',
    'supplier.dashboard.addProduct',
    'supplier.dashboard.addProductDesc',
    'supplier.dashboard.messages',
    'supplier.dashboard.threeNewMessages',
    'supplier.dashboard.documents',
    'supplier.dashboard.manageDocuments',
    'supplier.dashboard.salesPerformance',
    'supplier.dashboard.revenue',
    'supplier.dashboard.last30Days',
    'supplier.dashboard.month',
    'supplier.dashboard.year'
];

const checkScreenshotKeys = () => {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];

    console.log('🔍 Vérification des clés vues dans les captures d\'écran...\n');

    let allLanguagesComplete = true;

    languages.forEach(lang => {
        console.log(`📁 ${lang.toUpperCase()}:`);

        try {
            const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
            const content = fs.readFileSync(filePath, 'utf8');
            const translations = JSON.parse(content);

            const missingKeys = [];
            const presentKeys = [];

            screenshotKeys.forEach(key => {
                if (translations.translation[key]) {
                    presentKeys.push(key);
                } else {
                    missingKeys.push(key);
                    allLanguagesComplete = false;
                }
            });

            console.log(`  ✅ Clés présentes: ${presentKeys.length}/${screenshotKeys.length}`);

            if (missingKeys.length > 0) {
                console.log(`  ⚠️  Clés manquantes (${missingKeys.length}):`);
                missingKeys.forEach(key => console.log(`    - ${key}`));
            } else {
                console.log(`  🎉 Toutes les clés des captures sont présentes !`);
            }

        } catch (error) {
            console.log(`  ❌ Erreur: ${error.message}`);
            allLanguagesComplete = false;
        }

        console.log('');
    });

    if (allLanguagesComplete) {
        console.log('🎊 SUCCÈS: Toutes les clés des captures d\'écran sont maintenant disponibles dans toutes les langues !');
    } else {
        console.log('⚠️  Des clés manquent encore dans certaines langues.');
    }
};

checkScreenshotKeys();
