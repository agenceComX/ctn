const fs = require('fs');
const path = require('path');

// Clés supplier requises
const requiredSupplierKeys = [
    'supplier.dashboard.title',
    'supplier.dashboard.overview',
    'supplier.dashboard.totalProducts',
    'supplier.dashboard.monthlyRevenue',
    'supplier.dashboard.customerRating',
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
    'supplier.dashboard.year',
    'supplier.sidebar.dashboard',
    'supplier.sidebar.products',
    'supplier.sidebar.customers',
    'supplier.sidebar.messages',
    'supplier.sidebar.documents',
    'supplier.sidebar.reviews',
    'supplier.sidebar.analytics',
    'supplier.sidebar.settings'
];

// Langues supportées
const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];

console.log('🔍 Validation des traductions supplier...\n');

let allValid = true;

languages.forEach(lang => {
    const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const translations = JSON.parse(content);

        console.log(`📋 Vérification ${lang.toUpperCase()}:`);

        const missingKeys = [];
        const foundKeys = [];

        requiredSupplierKeys.forEach(key => {
            const value = translations.translation[key]; // Recherche directe des clés à plat
            if (value) {
                foundKeys.push(key);
            } else {
                missingKeys.push(key);
                allValid = false;
            }
        });

        console.log(`   ✅ Clés trouvées: ${foundKeys.length}/${requiredSupplierKeys.length}`);

        if (missingKeys.length > 0) {
            console.log(`   ❌ Clés manquantes: ${missingKeys.length}`);
            missingKeys.forEach(key => {
                console.log(`      - ${key}`);
            });
        } else {
            console.log(`   ✅ Toutes les clés supplier sont présentes!`);
        }

        console.log('');

    } catch (error) {
        console.error(`❌ Erreur lors de la lecture de ${lang}.json:`, error.message);
        allValid = false;
    }
});

function getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => {
        return current && current[key] !== undefined ? current[key] : undefined;
    }, obj);
}

if (allValid) {
    console.log('🎉 ✅ Toutes les traductions supplier sont complètes!');
    process.exit(0);
} else {
    console.log('⚠️  ❌ Certaines traductions supplier sont manquantes.');
    process.exit(1);
}
