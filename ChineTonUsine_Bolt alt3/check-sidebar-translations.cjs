const fs = require('fs');
const path = require('path');

// Clés importantes pour les sidebars
const sidebarKeys = [
    'supplier.sidebar.title',
    'supplier.sidebar.dashboard',
    'supplier.sidebar.products',
    'supplier.sidebar.customers',
    'supplier.sidebar.messages',
    'supplier.sidebar.documents',
    'supplier.sidebar.reviews',
    'supplier.sidebar.analytics',
    'supplier.sidebar.settings',
    'dashboard.influenceur',
    'admin.panel',
    'version',
    'tableau.de.bord',
    'utilisateurs',
    'fournisseurs',
    'commandes',
    'conteneurs',
    'rapports',
    'moderation',
    'documents',
    'alertes',
    'base.de.donnees',
    'parametres'
];

const checkSidebarTranslations = () => {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];

    console.log('🔍 Vérification des traductions des sidebars...\n');

    languages.forEach(lang => {
        console.log(`📁 Vérification de ${lang.toUpperCase()}:`);

        try {
            const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
            const content = fs.readFileSync(filePath, 'utf8');
            const translations = JSON.parse(content);

            const missingKeys = [];
            const presentKeys = [];

            sidebarKeys.forEach(key => {
                if (translations.translation[key]) {
                    presentKeys.push(key);
                } else {
                    missingKeys.push(key);
                }
            });

            console.log(`  ✅ Clés présentes: ${presentKeys.length}/${sidebarKeys.length}`);

            if (missingKeys.length > 0) {
                console.log(`  ⚠️  Clés manquantes (${missingKeys.length}):`);
                missingKeys.forEach(key => console.log(`    - ${key}`));
            } else {
                console.log(`  🎉 Toutes les clés sidebar sont présentes !`);
            }

        } catch (error) {
            console.log(`  ❌ Erreur lors de la lecture: ${error.message}`);
        }

        console.log('');
    });
};

checkSidebarTranslations();
